# Hair CRM Vibes

미용실에서 고객, 예약, 영업시간, 휴무일, 시술 가격과 직원 권한을 관리하는 모바일 우선 Next.js 웹 서비스입니다.

## 기술 구성

- Next.js 15 App Router, React 19
- Tailwind CSS 4와 CSS Modules
- Supabase 데이터베이스·인증·RLS
- `@ducanh2912/next-pwa` 기반 PWA
- Outfit 글꼴과 Lucide 아이콘

## 시작하기

Node.js와 npm을 준비한 뒤 의존성을 설치합니다.

```bash
npm ci
```

루트에 `.env.local`을 만들고 Supabase 브라우저 환경변수를 설정합니다. 실제 값은 문서나 저장소에 기록하지 않습니다.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

개발 서버를 실행합니다.

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 사용 가능한 명령

```bash
npm run dev        # 개발 서버
npm run build      # 프로덕션 빌드와 PWA 산출물 생성
npm run start      # 빌드된 앱 실행
npm test           # test:node → test:r10 → test:race
npm run test:node  # 날짜·예약 규칙·CSV·표시 유틸 테스트
npm run test:r10   # 합성 의존성으로 직원 초대·역할 관리 검사
npm run test:race  # 예약·고객 금액 입력·직원 초대·로그인·권한 회귀 검사
```

현재 `lint`와 `typecheck` 전용 명령은 없습니다.

## 작업·문서 관리 시작하기

`npm ci`로 설치한 로컬 Backlog CLI에서 작업과 운영 문서를 찾습니다.

```bash
npm run backlog -- task list --exclude-status Done --plain
npm run backlog -- search R-10 --plain
npm run backlog -- task view TASK-10 --plain
npm run backlog -- draft list --plain
```

- [AGENTS.md](./AGENTS.md)의 승인·개발·검증 규칙을 따릅니다.
- [Backlog 작업 절차](backlog/docs/operations/doc-41%20-%20backlog-workflow.md)에서 task 작성과 상태 관리 방법을 확인합니다.
- [Backlog 인덱스](backlog/docs/doc-42%20-%20backlog-catalog.md)에서 기능별 task, 설계 근거, 운영 절차를 찾습니다.

## 개인정보와 배포 주의사항

- 실제 고객 전화번호, 메모, 예약 이력, 인증 토큰과 비밀키를 코드·로그·스크린샷에 남기지 않습니다.
- 데이터베이스 변경은 migration-first로 진행하고 RLS와 역할별 접근 경계를 함께 검증합니다.
- PWA 빌드가 생성한 `public/sw.js`와 `public/workbox-*.js`는 직접 수정하지 않습니다.
- 커밋, 푸시, PR, 배포와 원격 서비스 변경은 승인된 계획에 포함된 경우에만 실행합니다.
