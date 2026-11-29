---
id: TASK-16
title: R-16 고객별 횟수권
status: Done
assignee: []
created_date: '2026-09-29 14:45'
updated_date: '2026-11-29 13:48'
labels:
  - R-16
  - formal-feature
  - historical-evidence
  - implementation-complete
dependencies:
  - TASK-2
  - TASK-7
  - TASK-8
  - TASK-15
references:
  - backlog/decisions/decision-12 - R-16-pass-scope-and-atomic-ledger.md
documentation:
  - backlog/docs/features/doc-20 - R-16-customer-session-pass.md
priority: p1
ordinal: 16000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
원래 기능 ID: `R-16`. 이 native task는 기록된 구현·배포 완료 범위를 추적합니다.

이관일: 2026-09-29 KST. 구현·검증 날짜는 연결 문서의 원래 날짜를 따릅니다. 과거 검증을 이번 실행으로 표시하지 않습니다.

승인: 작업 등록·우선순위·의존관계·담당 지정은 실행 승인이 아닙니다. 이번 승인은 관리 체계 이관에 한정되며 이 기능을 구현하거나 운영 검증하지 않습니다. 담당은 미지정입니다.

기능 의도와 계약:

### 사용자 요구
- 고객이 10회권 같은 횟수형 상품을 미리 등록해 둘 수 있어야 합니다.
- 예약할 때 횟수권을 선택하면 1회가 차감되어야 합니다.
- 예약 후 남은 횟수를 즉시 알 수 있어야 합니다.
- 고객 상세에서 보유 횟수권, 남은 횟수와 사용 이력을 확인할 수 있어야 합니다.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Pencil에서 고객 상세 정상·없음·소진·만료·오류, 새 예약 선택·잔여 부족, 예약 취소 복구 상태를 코드보다 먼저 설계합니다.
- [x] #2 owner는 고객에게 전체 시술형 또는 단일 서비스형 횟수권을 등록·관리할 수 있습니다.
- [x] #3 owner/staff는 예약에서 사용 가능한 횟수권을 선택하고 차감 후 잔여를 즉시 확인할 수 있습니다.
- [x] #4 confirmed 예약은 1회를 reserved하고 completed는 consumed, cancelled는 released로 원자 전이합니다.
- [x] #5 동일 마지막 1회를 두 동시 예약이 사용할 수 없습니다.
- [x] #6 날짜·시간 변경은 중복 차감하지 않고 서비스·횟수권 변경은 원자적으로 반환·재차감합니다.
- [x] #7 고객 상세에서 보유 상태와 예약별 사용·복구 이력을 확인할 수 있습니다.
- [x] #8 보관·병합·익명 처리 고객의 횟수권 lifecycle 경계를 검증합니다.
- [x] #9 owner/staff/profileless/anon RLS·RPC·grant 경계를 통과합니다.
- [x] #10 기존 고객·예약을 추정해 횟수권에 연결하지 않습니다.
- [x] #11 390×844·360×800과 production-mode PWA에서 loading/error/empty/offline/recovery와 cache 0건을 검증합니다.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
과거 계획과 구현 순서는 연결한 원문 설계·release 문서에 보존한다. 이관 이후 신규 구현 계획은 승인된 재개 시 최신 코드·환경 조사 후 이 task 또는 독립 후속 task에 기록한다.

2026-11-29 KST 예약 날짜 선택 달력의 키보드 닫힘·포커스 복귀 오류를 수정한다. 시각 설계와 날짜 선택 동작을 유지하는 접근성 micro-fix로 .pen 갱신을 생략한다. 합성 Chromium production 모드 두 viewport에서 Escape 닫힘·날짜 값 보존·포커스 복귀와 기존 딥링크의 횟수권 오류·재시도를 검증한다.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
이관일: 2026-09-29 KST; 검증 실행일과 구분.

2026-09-28 원문 상태 스냅샷: Done
완료·진행 근거: 2026-09-11 PR #37·Production DB/배포·로그인 조회 완료 기록
당시 다음 행동 / 남은 범위: Production 쓰기·staff 별도 로그인은 미검증; 실기기 IME/PWA는 보류

최신 직접 근거: 로컬 HEAD `b095a7546a16169b6706ab8b520b1e38c7776f14`; PR #44 merge `df950f6`가 이 HEAD의 조상임을 확인. PR #45는 2026-09-28 배포 증거를 문서화한 후속이다. 원격 서비스를 이번 이관에서 재조회하지 않았다.

원문에서 유지한 검증 공백·위험·재개 조건:

완료 기준은 원문의 구현 완료 범위에서 이관했다. 체크는 원문 날짜의 기존 증거에 따른 역사적 완료 표시이며 2026-09-29 새 동작 검증을 뜻하지 않는다. 독립 검증/실기기 보류 항목은 후속 작업에 유지한다.

2026-11-29 KST, 로컬 main 09a12eebd8cdaaaa9ddfb1a0ef20299988fd4608 기준 합성 예약 E2E. 기존 실행은 Next 개발 서버 프로젝트 아래 로그/증거를 썼다. A/B에서 기존 배치로 Fast Refresh 재컴파일, Chromium Invalid or unexpected token, 인증 로딩 고착과 횟수권 RPC 0건을 재현했다. 프로젝트와 증거를 형제 디렉터리로 분리한 전체 예약 회귀 실행 2회는 390×844·360×800 두 화면의 원래 customerId 딥링크를 통과했다. 새 scripts/verify-appointment-pass-browser.mjs도 두 화면에서 합성 고객/기본 시술, 동일 요청의 RPC 500 오류/저장 비활성 및 재시도 200/오류 해제/저장 활성, pageErrors 0을 확인했다. 앱·DB 동작 변경 없이 회귀 실행 경로를 수정했다. 실제 계정·운영·실기기 검증은 이 실행에 포함하지 않았다.

2026-11-29 KST, 로컬 main 09a12eebd8cdaaaa9ddfb1a0ef20299988fd4608. `node scripts/verify-appointment-pass-browser.mjs --production`을 Playwright 모듈 경로 지정 후 실행했다. 격리 `npm run build` 및 `next start`에서 /sw.js 제어를 확인했다. 390×844·360×800 모두 /appointments/new?customerId=…의 합성 고객과 기본 시술 선택, 동일 호출 인자의 횟수권 조회 RPC 정확히 2건(500 → 200), 오류 표시 및 저장 비활성 → 재시도 후 오류 해제 및 저장 활성, 브라우저 예외 0건과 쓰기 요청 0건을 확인했다. 결과는 haircrm-appointment-pass-ywoi8l/evidence의 results.json·build.log·next.log·상태별 PNG 4장. 이전 생산 실행은 달력 Escape 후 닫힘 대기에서 30초 초과해 딥링크 이전에 종료됐다. 이번 실행도 Escape 후 달력이 열린 상태를 두 화면에서 재현하고, 선택된 날짜를 눌러 닫은 뒤 딥링크를 검증했다. 앱 변경과 실제 계정·운영·실기기 검증 없이 로컬 회귀 범위만 확인했다.

2026-11-29 KST, 로컬 main 09a12ee 기준 변경. 예약 날짜 달력 Escape 닫힘과 원래 날짜 버튼으로 포커스 복귀를 구현했다. 시각 설계와 날짜 선택 동작을 유지하는 접근성 micro-fix로 .pen 갱신을 생략했다. 합성 Chromium production 모드에서 390×844와 360×800 모두 변경 전 Escape 미닫힘을 재현했다. 변경 후 두 화면에서 날짜 버튼 및 달력 내부 다음 달 버튼 포커스에서 Escape 닫힘·포커스 복귀·날짜 보존을 확인했다. 동일 실행에서 격리 npm run build, next start와 서비스 워커 제어, 횟수권 딥링크 RPC 500→200·저장 비활성→활성, 쓰기·페이지 예외 0건을 확인했다. npm test 통과(35 Node·22 R-10·54 Jest). 전후 PNG는 각각 haircrm-appointment-pass-IZ9LMX/evidence와 haircrm-appointment-pass-Mi9j0z/evidence의 [뷰포트]-calendar-escape-[before/after].png에 보존했다. 실제 계정·운영·실기기 검증은 이번 범위 밖이다.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
기존 완료 범위 이관: 2026-09-11 PR #37·Production DB/배포·로그인 조회 완료 기록

2026-09-29 KST에는 문서와 현재 로컬 Git 근거를 대조했으며 앱·DB·역할·실기기 검증을 재실행하지 않았다. 독립 후속과 미검증은 연결 작업 및 Implementation Notes를 따른다.
<!-- SECTION:FINAL_SUMMARY:END -->
