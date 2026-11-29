import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { closeSync, openSync } from 'node:fs';
import { cp, mkdir, mkdtemp, readFile, symlink, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const production = process.argv.includes('--production');
const passOnly = process.argv.includes('--pass-only');
const root = fileURLToPath(new URL('../', import.meta.url));
const run = await mkdtemp(join(tmpdir(), 'haircrm-appointment-pass-'));
const project = join(run, 'project');
const evidence = join(run, 'evidence');
await mkdir(evidence, { recursive: true });
console.log(`Evidence: ${evidence}`);

const appPaths = ['app', 'components', 'lib', 'public', 'context', 'next.config.mjs',
  'jsconfig.json', 'postcss.config.mjs', 'package.json', '.gitignore'];
const tracked = execFileSync('git', ['ls-files', '-z', '--', ...appPaths], {
  cwd: root, encoding: 'utf8',
}).split('\0').filter(Boolean);
for (const path of tracked) {
  const destination = join(project, path);
  await mkdir(dirname(destination), { recursive: true });
  await cp(join(root, path), destination);
}
await symlink(join(root, 'node_modules'), join(project, 'node_modules'), 'dir');

const nextCli = join(root, 'node_modules/next/dist/bin/next');
const nextLogPath = join(evidence, 'next.log');
let server;

async function waitForOrigin() {
  const deadline = Date.now() + 30_000;
  while (server.exitCode === null && Date.now() < deadline) {
    const output = await readFile(nextLogPath, 'utf8');
    const origin = output.match(/Local:\s+(http:\/\/127\.0\.0\.1:\d+)/)?.[1];
    if (origin && output.includes('Ready in')) return origin;
    await delay(100);
  }
  throw new Error(`Next did not report a ready loopback URL. See ${nextLogPath}`);
}

const ownerId = '11111111-1111-4111-8111-111111111111';
const customerId = '22222222-2222-4222-8222-222222222222';
const serviceId = '33333333-3333-4333-8333-333333333333';
const customerName = '합성 고객 A';
const user = { id: ownerId, email: 'synthetic@example.invalid', aud: 'authenticated', role: 'authenticated' };
const expiresAt = Math.floor(Date.now() / 1000) + 3600;
const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
const token = [encode({ alg: 'HS256', typ: 'JWT' }),
  encode({ sub: ownerId, role: 'authenticated', exp: expiresAt }), 'synthetic'].join('.');
const session = { access_token: token, refresh_token: 'synthetic-only', token_type: 'bearer',
  expires_in: 3600, expires_at: expiresAt, user };
const passPath = '/rest/v1/rpc/list_appointment_session_pass_options';
const expectedPassPayload = { p_customer_id: customerId, p_service_id: serviceId };

const requests = [];
const writes = [];
let passStatus = 500;
const backend = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  const headers = {
    'access-control-allow-origin': '*',
    'access-control-allow-headers': '*',
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'content-type': 'application/json',
  };
  if (request.method === 'OPTIONS') {
    response.writeHead(204, headers).end();
    return;
  }

  let status = 200;
  let body = [];
  if (path.startsWith('/auth/v1/')) body = user;
  if (path === '/rest/v1/profiles') body = { role: 'owner' };
  if (path === '/rest/v1/customers') body = [{ id: customerId, name: customerName }];
  if (path === '/rest/v1/salon_operation_settings') {
    body = { default_service_id: serviceId, default_duration_minutes: 60, appointment_slot_minutes: 30 };
  }
  if (path === '/rest/v1/salon_service_defaults') {
    body = [{ id: serviceId, name: '합성 커트', price_krw: 30000, default_duration_minutes: 60 }];
  }
  if (path === passPath && request.method === 'POST') {
    let payload = '';
    for await (const chunk of request) payload += chunk;
    status = passStatus;
    requests.push({ status, payload: JSON.parse(payload) });
    if (status === 500) body = { code: 'TEST', message: 'Synthetic read failure' };
  } else if (request.method !== 'GET') {
    writes.push({ method: request.method, path });
    status = 405;
    body = { message: 'Synthetic fixture only accepts reads' };
  }

  response.writeHead(status, headers).end(JSON.stringify(body));
});

async function verifyViewport(browser, origin, width, height) {
  const context = await browser.newContext({
    viewport: { width, height },
    serviceWorkers: production ? 'allow' : 'block',
  });
  requests.length = 0;
  writes.length = 0;
  passStatus = 500;
  const pageErrors = [];
  try {
    await context.addInitScript(value => localStorage.setItem('sb-127-auth-token', JSON.stringify(value)), session);
    const page = await context.newPage();
    page.on('pageerror', error => pageErrors.push(error.message));
    const customer = page.locator('#appointment-customer-search');
    const service = page.locator('#appointment-service');
    const submit = page.getByRole('button', { name: '예약 등록', exact: true });
    const passError = page.getByText(/횟수권을 불러오지 못했습니다/);
    const newAppointmentUrl = `${origin}/appointments/new`;
    const screenshot = state => page.screenshot({
      path: join(evidence, `${width}x${height}-${state}.png`), fullPage: true, animations: 'disabled',
    });

    try {
      await page.goto(newAppointmentUrl);
      await service.waitFor();
      assert.equal(await customer.inputValue(), '');
      if (!passOnly) {
        const dateTrigger = page.locator('#appointment-date');
        const initialDate = await dateTrigger.innerText();
        const calendar = page.getByRole('dialog', { name: '예약 날짜 선택' });
        await dateTrigger.focus();
        await page.keyboard.press('Enter');
        await calendar.waitFor();
        await page.keyboard.press('Escape');
        await calendar.waitFor({ state: 'hidden', timeout: 5000 });
        await dateTrigger.and(page.locator(':focus')).waitFor({ timeout: 5000 });
        assert.equal(await dateTrigger.getAttribute('aria-expanded'), 'false');
        await page.keyboard.press('Enter');
        await calendar.waitFor();
        await calendar.getByRole('button', { name: '다음 달' }).click();
        assert.equal(await calendar.getByRole('button', { name: '다음 달' }).evaluate(
          button => button === document.activeElement), true);
        await page.keyboard.press('Escape');
        await calendar.waitFor({ state: 'hidden', timeout: 5000 });
        await dateTrigger.and(page.locator(':focus')).waitFor({ timeout: 5000 });
        assert.equal(await dateTrigger.getAttribute('aria-expanded'), 'false');
        assert.equal(await dateTrigger.innerText(), initialDate);
        await screenshot('calendar-escape-after');
      }
      if (production) {
        await page.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/sw.js'));
      }
      await page.goto(`${newAppointmentUrl}?customerId=${customerId}`);
      await customer.waitFor();
      await service.waitFor();
      await passError.waitFor();
      assert.equal(await customer.inputValue(), customerName);
      assert.equal(await service.inputValue(), serviceId);
      assert.deepEqual(requests.at(-1), { status: 500, payload: expectedPassPayload });
      assert.equal(await submit.isDisabled(), true);
      await screenshot('pass-error');

      passStatus = 200;
      const retry = page.waitForResponse(response =>
        new URL(response.url()).pathname === passPath && response.request().method() === 'POST' && response.ok());
      await page.getByRole('button', { name: '다시 시도', exact: true }).click();
      await retry;
      await passError.waitFor({ state: 'hidden' });
      await submit.and(page.locator(':enabled')).waitFor();
      assert.deepEqual(requests, [
        { status: 500, payload: expectedPassPayload },
        { status: 200, payload: expectedPassPayload },
      ]);
      assert.deepEqual(writes, []);
      assert.deepEqual(pageErrors, []);
      if (production) {
        await page.waitForFunction(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/sw.js'));
      }
      await screenshot('pass-recovered');
      return {
        width, height, production, calendarEscapeRestoredFocus: passOnly ? null : true,
        requests: [...requests], pageErrors,
      };
    } catch (error) {
      await screenshot('unexpected').catch(() => {});
      const body = await page.locator('body').innerText({ timeout: 2000 }).catch(() => '');
      console.error(JSON.stringify({ width, height, url: page.url(), body, requests, pageErrors }));
      throw error;
    }
  } finally {
    await context.close();
  }
}

try {
  await new Promise((resolve, reject) => {
    backend.once('error', reject);
    backend.listen(0, '127.0.0.1', resolve);
  });
  const env = {
    ...process.env,
    NEXT_TELEMETRY_DISABLED: '1',
    NEXT_PUBLIC_SUPABASE_URL: `http://127.0.0.1:${backend.address().port}`,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: 'synthetic-only',
  };
  if (production) {
    const buildLogPath = join(evidence, 'build.log');
    const buildLog = openSync(buildLogPath, 'w');
    try {
      execFileSync('npm', ['run', 'build'], { cwd: project, env, stdio: ['ignore', buildLog, buildLog] });
    } catch (cause) {
      throw new Error(`Production build failed. See ${buildLogPath}`, { cause });
    } finally {
      closeSync(buildLog);
    }
  }

  const nextLog = openSync(nextLogPath, 'w');
  try {
    server = spawn(process.execPath, [nextCli, production ? 'start' : 'dev', '-H', '127.0.0.1', '-p', '0'], {
      cwd: project, env, detached: true, stdio: ['ignore', nextLog, nextLog],
    });
  } finally {
    closeSync(nextLog);
  }
  const origin = await waitForOrigin();
  const { chromium } = await import(process.env.HAIRCRM_PLAYWRIGHT_MODULE || 'playwright');
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const results = [];
    for (const [width, height] of [[390, 844], [360, 800]]) {
      results.push(await verifyViewport(browser, origin, width, height));
    }
    const summary = JSON.stringify(results, null, 2);
    await writeFile(join(evidence, 'results.json'), summary + '\n');
    console.log(summary);
  } finally {
    await browser.close();
  }
} finally {
  if (server?.pid && server.exitCode === null) process.kill(-server.pid, 'SIGTERM');
  backend.close();
}
