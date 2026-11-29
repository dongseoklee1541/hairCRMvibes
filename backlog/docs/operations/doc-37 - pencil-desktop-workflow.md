---
id: doc-37
title: pencil-desktop-workflow
type: guide
created_date: '2026-09-29 14:45'
updated_date: '2026-11-29 15:20'
tags:
  - migrated
  - operations
---
# 이관 안내 — doc-37

반복 실행·검증·복구 절차의 새 관리 위치다. 원래 실행·적용 날짜는 본문을 따른다. 아래 원문의 옛 상태 관리 지시와 당시 결과는 날짜가 있는 이관 기록이며 새 기록 방식은 [doc-41](doc-41%20-%20backlog-workflow.md)를 따른다. 검증된 절차 개선은 이 native doc를 CLI로 갱신한다.

- 원래 경로: `docs/operations/pencil-desktop-workflow.md` (역사적 식별자)
- 이관일: 2026-09-29 KST; 실제 구현·검증은 원래 날짜 유지, 이번 이관에서 재실행하지 않음
- 원문 기준 commit: `b095a7546a16169b6706ab8b520b1e38c7776f14`
- 원문 SHA-256: `b3e3155b234fcd518bbbd72ad99789aa11b381a437e632e13866f95a0990187e`
- 작업: [TASK-26](../../tasks/task-26%20-%20%EC%9E%91%EC%97%85%C2%B7%EC%84%A4%EA%B3%84%C2%B7%EA%B2%80%EC%A6%9D%C2%B7%EC%9A%B4%EC%98%81-%EB%AC%B8%EC%84%9C%EB%A5%BC-Backlog.md%EB%A1%9C-%EC%A0%84%EB%A9%B4-%EC%A0%84%ED%99%98.md), [TASK-14](../../tasks/task-14%20-%20R-14-%EC%89%AC%EC%9A%B4-%EC%82%AC%EC%9A%A9%EC%84%B1-%EA%B8%B0%EB%B0%98-%EA%B5%AC%ED%98%84%EA%B3%BC-%EB%B0%B0%ED%8F%AC.md)
- 관리 절차: [doc-41](doc-41%20-%20backlog-workflow.md)

문서/이미지/SQL/증거 Markdown 링크는 이 문서 위치 기준으로 수정했다. 코드 블록과 backtick의 역사적/저장소 루트 경로는 그대로 유지하며 과거 명령을 현재 승인으로 해석하지 않는다.


## 정식 설계 기준과 작업 절차

2026-11-30 KST, 사용자 승인으로 저장소 루트의 [hairshopcrm.fig](../../../hairshopcrm.fig)를 정식 설계 기준으로 채택했다. material UI 변경은 코드 작업 전에 이 파일에 반영하고, 설계 의도를 유지하는 micro-fix의 예외는 AGENTS.md §5를 따른다. Pen.dev와 [원본 pencil-hairshopcrm.pen](../../../pencil-hairshopcrm.pen)은 복구용으로 보존한다. [전환 결정](../../decisions/decision-14%20-%20OpenPencil-design-source.md)

1. 현재 checkout의 `hairshopcrm.fig` 절대 경로와 변경 범위를 확인한다. 같은 파일의 단독 편집을 확보하고 작업 전 복사본 또는 Git 기준 commit과 파일 해시를 확보한다.
2. OpenPencil에서 해당 `.fig`를 연다. 헤드리스 CLI에는 절대 경로를 명시해 파일 모드로 실행한다. 편집·렌더링 전에 Outfit Regular·Medium·SemiBold·Bold를 별도로 로드한다. `.fig`에는 Outfit이 내장되지 않는다. 이 Mac에서 검증한 한글 대체 글꼴은 Apple SD Gothic Neo다. 실제 편집 환경에서 글꼴 대체 경고와 한글 표시를 확인한다. [OpenPencil CLI](https://openpencil.dev/reference/cli) · [글꼴 재현 절차](#글꼴과-레이아웃-재현)
3. 관련 노드·레이아웃·컴포넌트 연결·토큰 바인딩을 수정하고 `.fig`로 저장한다. 헤드리스 작업은 먼저 임시 출력에서 편집한 뒤 재열기해 확인하고 해당 checkout의 정식 파일에 반영한다. 정식 경로의 파일을 새로 열어 변경 범위와 글꼴을 확인한다. 설계 근거와 앱 UI 검증 기록은 AGENTS.md §6·§8을 따른다.
4. `.fig` 저장 또는 재열기에서 문제가 생기면 작업 전 `.fig`나 Git에 기록된 정상본의 해시와 동작을 확인해 복구한다. `.fig`로 복구할 수 없을 때는 사용자와 범위를 확인한 뒤 보존된 `.pen`의 복사본과 아래 Pen 복구 절차를 사용한다. Pen 앱을 자동으로 열거나 전면에 띄우지 않는다. 재변환이 필요하면 아래 구조 검증과 두 연결 복구 절차를 재현한다.

### 전환 검증 — 2026-11-30

로컬 `main` `d5d783e`에서 검증된 복구본을 `hairshopcrm.fig`로 복사했다. 두 파일은 바이트가 같고 SHA-256은 `46b1babf9402c9d90df383a6b78b2ca67ea3ff15e3d30d57373d450e084a4385`다. 저장소 경로의 `.fig`를 기존 Homebrew Node 26.5.0과 OpenPencil SDK 0.17.0으로 직접 다시 읽었다. 기간 선택 시트의 메인 컴포넌트 연결·변경 전파·문구 5곳·적용 버튼 보존, 메인 및 기존 인스턴스 3개의 PNG 일치, 오류 아이콘의 `status-danger` 바인딩 7개와 색상 변경 시 134픽셀의 갱신을 확인했다. 검증용 변경은 메모리에서 실행했고 정식 `.fig`의 해시는 그대로였다.

Pen 앱은 열지 않았다. 복구용 `.pen`의 SHA-256은 `aa6c294a1ef5f6872f63f828d0421a7382c4010d453826dafc9f02323ce1041f`이고 기본 셸 Node 22.17.0과 저장소 Node 설정은 그대로다. 임시 재검증 증거는 `/private/tmp/haircrm-openpencil-ssot.8mzpkx/verification.json`에 있다. 2026-11-29의 변환·이관·연결 복구 결과는 아래에 보존한다.

## 현재 운영 결과 기록 규칙 — 2026-09-29

이 절차의 실행 계획·승인 범위·상태·진행/검증·다음 행동은 해당 native task에 기록합니다. 날짜·commit·환경·명령·결과·증거와 미검증/보류/차단은 task notes와 연결한 evidence/release doc에 남깁니다. 실제 적용 상태는 task를 조회하고 연결 doc는 당시 근거로 읽습니다. 운영 방법 개선은 효과를 검증한 뒤 이 doc의 절차를 갱신합니다. 원문에 남은 future-todo/roadmap 동기화 문구는 2026-09-29 종료된 역사적 규칙이며 실행하지 않습니다.

## 복구 시 사용자 포커스와 저장 확인

복구용 Pen Desktop MCP는 이미 열린 Pen에 연결할 수 있고 사용자의 포커스에 영향 없이 작업할 수 있을 때 사용한다. Pen을 자동으로 열거나 전면에 띄우지 않는다. 네이티브 메뉴나 전면 전환이 필요해지면 해당 절차를 멈춘다.

편집 결과는 현재 활성 문서의 절대 경로와 디스크 저장을 각각 확인한다. 웹판을 탐색할 때는 Ego Lite 백그라운드 작업 공간을 사용하고, 웹판의 브라우저 내 자동 저장과 저장소 `.pen` 파일의 디스크 저장을 각각 확인한다.

## OpenPencil 헤드리스 비교 — 2026-11-29

검증은 macOS arm64, 로컬 `main`의 `bb600ee`, OpenPencil CLI/SDK 0.17.0에서 진행했다. `/opt/homebrew/bin/node`의 기존 26.5.0으로 해당 프로세스만 실행했다. 기본 셸 Node는 22.17.0이었다. 입력은 `pencil-hairshopcrm.pen`의 임시 복사본이다. 원본 SHA-256 `aa6c294a1ef5f6872f63f828d0421a7382c4010d453826dafc9f02323ce1041f`가 검증 전후 일치했다. Pen 앱을 열지 않았다.

Outfit을 로드하기 전에 생성한 `.fig`와, Outfit을 로드해 원본 `.pen`의 레이아웃을 다시 계산한 `.fig`를 비교했다. 시각 비교에서는 원본과 두 변환본 모두 동일한 OpenPencil 렌더러, Outfit, Apple SD Gothic Neo를 사용했다. 두 변환본 모두 원본과 대응하는 노드 3,996개와 텍스트 1,708개의 내용을 보존했다. `.fig`에는 내부 캔버스 하나가 더 생겼고 자간·줄 높이·일부 간격의 소수점 정밀도와 `Inter SemiBold`의 스타일명 표기에 차이가 있었다.

| 비교 항목 | 글꼴 로드 전 변환본 | 글꼴 로드 후 재변환본 |
| --- | ---: | ---: |
| 대응 노드의 위치·크기 중 하나가 1px 넘게 다른 경우 | 2,449개 | 0개 |
| 새 예약 페이지의 픽셀 차이 | 2.61% | 0% |
| 고객 리스트 페이지의 픽셀 차이 | 1.22% | 0% |
| 로그인 페이지의 픽셀 차이 | 2.18% | 0% |

재변환한 세 화면의 PNG는 원본 `.pen`을 OpenPencil에서 읽어 만든 PNG와 바이트 단위로 일치했다. Pen 자체 렌더, 전체 화면의 픽셀 일치, 외부 파일 참조와 Pen 전용 레이어의 이관은 미검증이다. 당시 이 Mac의 임시 증거 경로는 `/private/tmp/haircrm-pen-headless.AsuZIq/typography-review`이며 `typography-comparison.json`, `openpencil-font-corrected.fig`, `*-source.png`, `*-prior.png`, `*-fresh.png`를 남겼다.

### 글꼴과 레이아웃 재현

1. 저장소 루트에서 원본의 SHA-256을 기록하고 작업 파일을 임시 디렉터리로 복사한다. 기존 Node 설정을 유지하고 필요한 실행 파일만 절대 경로로 지정한다. 아래 명령은 검증에 사용한 버전으로 임시 CLI를 준비하고 지정 글꼴을 진단한다. 의존성 설치를 마친 뒤 `fonts`를 포함한 문서 처리 명령은 네트워크가 제한된 환경에서 실행한다.

   ```bash
   review_dir=$(mktemp -d /private/tmp/haircrm-pencil-compare.XXXXXX)
   shasum -a 256 pencil-hairshopcrm.pen > "$review_dir/original.sha256"
   cp pencil-hairshopcrm.pen "$review_dir/source.pen"
   node26=/opt/homebrew/bin/node
   PATH="/opt/homebrew/bin:$PATH" /opt/homebrew/bin/npm install \
     --prefix "$review_dir" --cache "$review_dir/npm-cache" --ignore-scripts \
     --no-save --package-lock=false --no-audit --no-fund '@open-pencil/cli@0.17.0'
   openpencil_cli="$review_dir/node_modules/@open-pencil/cli/bin/openpencil.js"
   "$node26" "$openpencil_cli" fonts "$review_dir/source.pen" --json
   ```

2. Outfit의 Normal 400·500·600·700을 별도로 준비한다. Inter Regular·SemiBold는 검증 환경에서 이미 사용 가능했다. Google Fonts가 필요한 경우 문서 처리와 내려받기를 분리한다. 당시 승인으로 `https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700`에 글꼴명과 굵기만 GET으로 조회했고, 응답에 나온 `https://fonts.gstatic.com/s/outfit/`의 네 폰트 파일만 받았다. 문서·텍스트·글리프 목록을 전송하지 않았다. 원본과 변환본 처리 시에는 온라인 폰트 제공자를 끄고 로컬 파일을 사용한다. [Google Fonts CSS API](https://developers.google.com/fonts/docs/css2)
3. OpenPencil SDK에서 입력을 읽기 전에 `fontManager.markLoaded`로 Outfit의 `Regular`, `Medium`, `SemiBold`, `Bold`를 등록한다. macOS의 `/System/Library/Fonts/AppleSDGothicNeo.ttc`에서 검증한 동일 네 스타일을 메모리에서 등록하고 `fontManager.setCJKFallbackFamily('Apple SD Gothic Neo')`로 한글 대체 글꼴을 설정한다. 글꼴 준비는 변환과 렌더링 양쪽에 먼저 적용한다. Outfit은 `.fig`에 내장되지 않는다. 임시 등록 정보 없이 새 CLI에서 재열기하면 Outfit 네 스타일이 `substituted`로 돌아가므로, 실제 사용하는 편집·렌더 환경에서 별도로 로드하고 재확인한다. [글꼴 진단](https://openpencil.dev/developers/cli/inspecting#font-diagnostics)
4. 같은 SDK의 `IORegistry.readDocument`로 원본 복사본을 읽고 `prepareGraphFonts`로 글꼴 상태를 확인한다. `layoutAuthoredNodes`로 글꼴이 적용된 위치와 크기를 계산한 뒤 `IORegistry.writeDocument('fig', ...)`로 별도 파일에 저장한다. 저장한 `.fig`를 다시 읽어 위치·크기와 지정 글꼴·텍스트를 비교한다. CLI로 변환할 때도 필요한 글꼴을 먼저 준비하고 `convert --font-policy strict`로 대체 여부를 확인한다. `--font-policy allow` 결과는 대조용으로만 사용한다. [OpenPencil 변환·글꼴 정책](https://openpencil.dev/developers/cli/exporting#font-substitution-policy)
5. 원본과 재변환본 각각에서 새 예약·고객 리스트·로그인 상위 프레임을 `headlessRenderNodes`로 PNG 렌더링한다. 같은 크기·글꼴의 PNG를 `cmp`로 먼저 대조하고 필요하면 `comparePNGs`로 차이를 찾는다. 기존 글꼴 없는 변환본이 있으면 동일 조건으로 추가로 렌더한다. 저장소 루트에서 `shasum -a 256 -c "$review_dir/original.sha256"`로 원본 보존을 확인한다. 당시 비교 스크립트는 `/private/tmp/haircrm-pen-headless.AsuZIq/openpencil-tools/typography-audit.mjs`에 있다. 비교 입력 폴더에는 `source.pen`, `prior-converted.fig`, `google-outfit/manifest.json`과 네 폰트 파일을 둔다. manifest에는 `family`, `weight`, `file`을 담은 객체 네 개를 배열로 기록한다. 대조용 `.fig`가 없으면 글꼴을 등록하지 않은 별도 제한 프로세스에서 `convert --font-policy allow`로 만든다. 기존 스크립트가 남아 있다면 아래처럼 의존성을 설치한 임시 경로에 복사해 네트워크 제한 상태로 실행한다.

   ```bash
   cp /private/tmp/haircrm-pen-headless.AsuZIq/openpencil-tools/typography-audit.mjs "$review_dir/"
   "$node26" "$review_dir/typography-audit.mjs" "$review_dir"
   ```

### 전환 검토 — 2026-11-29

최초 변환에서 발견한 연결 손실 두 건은 아래 복구본에서 보완했고 저장·재열기로 확인했다. 채택 결정 및 정식 파일의 재검증 결과는 위 정식 설계 절차에 기록했다. [OpenPencil 이관 제한](https://openpencil.dev/user-guide/coming-from-pen-dev)

## OpenPencil 이관 구조 검증 — 2026-11-29

로컬 `main` `d5d783e`, macOS arm64, OpenPencil CLI/SDK 0.17.0에서 원본 `.pen`의 임시 복사본과 앞서 글꼴을 적용해 만든 `.fig`의 복사본을 비교했다. OpenPencil의 Pen 파서로 원본에 선언된 요소를 먼저 세고, 두 형식을 읽은 그래프에서 레이어 이름 경로·동명 순서와 실제 컴포넌트 대상·변수 값을 대조했다. 비교와 저장·재열기는 네트워크 제한 상태에서 실행했다. Pen 앱을 열지 않았으며, 원본 SHA-256과 기본 Node 22.17.0을 보존했다. 검증 프로세스에는 기존 Homebrew Node 26.5.0을 절대 경로로 사용했다.

### 프로젝트 복사본의 결과

| 항목 | 실측 결과 |
| --- | --- |
| 공통 컴포넌트 | 원본에 선언된 재사용 컴포넌트 15개 모두 `.fig`에서 편집 가능한 `COMPONENT`로 확인했다. |
| 선언된 인스턴스 | 80개 중 79개가 같은 메인 컴포넌트에 연결됐다. `기간 선택 Bottom Sheet` 1개는 자식 전체를 교체하는 override가 있어 Pen을 읽는 단계에서 `FRAME`으로 풀렸다. 내용은 남고 메인 컴포넌트의 후속 변경을 받는 연결이 사라졌다. |
| 인스턴스 편집 | `Button / Primary`의 메인 라벨을 임시 `.fig`에서 바꿨다. 연결된 7개 중 기본 라벨 인스턴스 1개는 새 값을 받았고, 텍스트 override 6개는 각 값을 유지했다. 저장 후 재열기에서도 동일했다. |
| 변수와 연결 | 원본 변수 37개의 이름·타입·기본값이 일치했다. 대응 레이어의 바인딩 필드 3,343개 중 3,342개가 일치했다. `품질 개선 / 설정 불러오기 실패`의 `설정 조회 실패 안내 / State Panel Icon`에서 `fills/0/color` → `status-danger` 연결 한 건이 빠졌다. 화면 색 변화까지는 입증하지 못했다. `accent-primary` 값을 편집한 별도 `.fig`에서 이를 쓰는 채우기 연결 143개와 새 값이 저장 후 유지됐다. |
| 원본에 없는 항목 | 원본에는 명시적 테마나 모드 지정이 없고 변수는 `Default`로 이관됐다. 외부 `.pen` import, 참조 이미지·글꼴 파일, note·script·browser·shader·context는 발견되지 않았다. 아래 합성 시험은 해당 기능의 변환 동작을 확인한 것이다. |

확장된 그래프에서 인스턴스 241개를 비교했다. 이 중 131개는 중간 참조가 제거됐으며, 아이콘 124개와 Bottom Sheet 내부 버튼 7개 모두 최종 메인 컴포넌트 이름이 일치했다. 대응 텍스트 1,708개의 내용과 레이어 표시 여부도 일치했다. 기준 `.fig`를 변경 없이 재저장한 파일은 바이트 단위로 동일했다. 재열기에서도 인스턴스 241개의 연결, 기록된 override 필드와 바인딩 3,342개가 유지됐다. 실제 편집 전파 시험의 범위는 위 버튼과 변수로 한정한다.

### 합성 파일의 결과

- `appearance`와 `density` 두 테마 축은 네 가지 `.fig` 모드로 변환됐다. 모드를 순회하며 너비 24·16·20·12px와 밝은색·어두운색이 적용되는 것을 확인했다. 어두운색·컴팩트에서 밝은색·일반으로 전환해 저장했고, 재열기 후 24px와 밝은색 설정을 확인했다.
- 상대경로 외부 `.pen` 라이브러리에서 사용 중인 컴포넌트는 `.fig` 내부에 복사됐고 인스턴스가 그 복사본에 연결됐다. 원래 라이브러리 연결 정보와 사용하지 않은 외부 프레임은 보존되지 않았다. 상대 로컬 PNG는 내장됐다. 합성 원격 이미지 주소는 호출 없이 처리했고 이 시험의 `.fig`에는 해당 이미지가 들어가지 않았다.
- note 내용, script 파일 참조, browser 주소, shader 채우기, context 정보는 `.fig`에서 기능과 내용이 보존되지 않았다. 시험에서는 해당 이름의 일반 프레임만 남았다. [공식 이관 제한](https://openpencil.dev/user-guide/coming-from-pen-dev) · [Pen 파일 형식](https://docs.pen.dev/for-developers/the-pen-format)

### 재실행과 증거

이 Mac의 임시 검증 디렉터리는 `/private/tmp/haircrm-openpencil-migration.OkvSr9`이다. 위 글꼴 재현 절차를 적용한 입력 복사본(`source.pen`, `candidate.fig`)을 쓰고, `inventory.mjs` → `structure-audit.mjs` → `behavior-audit.mjs` → `fixture-audit.mjs` → `loss-audit.mjs` 순서로 기존 `node26`을 지정해 실행한다. 결과는 `inventory.json`, `structure-audit.json`, `behavior-audit.json`, `fixture-audit.json`, `loss-audit.json`이다. `candidate-roundtrip.fig`는 무편집 재저장본이며 `candidate-behavior.fig`와 `fixture-*.fig`는 동작 검증용이다. 원본과 설계 기준 파일의 교체는 이 검증 범위에 포함되지 않는다.

## OpenPencil 복사본 연결 복구 — 2026-11-29

로컬 `main` `d5d783e`, macOS arm64, OpenPencil SDK 0.17.0으로 기존 `candidate.fig`를 복사해 `openpencil-repaired.fig`로 별도 저장했다. 이전 비교에서 검증한 Outfit 네 스타일과 Apple SD Gothic Neo 한글 대체 글꼴을 메모리에 로드했다. Pen 앱을 띄우지 않고 기존 Homebrew Node 26.5.0의 절대 경로로만 실행했다. 원본 `.pen`과 변환 입력 `.fig`는 바이트가 기존 파일과 일치했고 기본 셸 Node 22.17.0 및 저장소 Node 설정을 유지했다.

| 복구 대상 | 적용과 저장 후 확인 |
| --- | --- |
| `기간 선택 Bottom Sheet` | 일반 프레임에서 `Bottom Sheet / Confirm`의 인스턴스로 다시 연결했다. 기존 초록색 `기간 적용 버튼`을 내부 로컬 컴포넌트로 두고 중첩 확인 버튼만 교체했다. 기존 적용 버튼과 안내 아이콘 선택, 문구 5곳을 보존했다. 저장 파일을 새 프로세스에서 열어 시트의 전후 PNG가 바이트 단위로 같고 메인과 기존 인스턴스 3개의 PNG도 같은 것을 확인했다. 메인 `Bottom Sheet Grabber`의 불투명도를 검증용으로 `1 → 0.43`으로 바꾸자 복구 시트가 새 값을 받았고 중첩 버튼과 문구를 유지했다. |
| `설정 조회 실패 안내 / State Panel Icon` | 변환본의 `wifi-off` 컴포넌트가 비어 있어 기존 저장소의 Lucide 아이콘에서 원본이 지정한 `wifi-off` 벡터를 복원했다. 아이콘을 사용하는 대상은 한 곳이었다. 채우기 없는 컨테이너 대신 표시되는 벡터의 `strokes/0/color` 7개를 `status-danger`에 연결했다. 새 프로세스에서 재열기해 기본 붉은색 `#B24444`와 바인딩을 확인했다. 검증용으로 토큰을 파란색으로 바꾸자 선 7개가 모두 갱신되고 아이콘 PNG의 134픽셀이 달라졌다. |

검증 중 바꾼 불투명도와 색상은 메모리에서만 사용했다. 재열기와 동작 검증 후에도 전달 `.fig`의 SHA-256이 `46b1babf9402c9d90df383a6b78b2ca67ea3ff15e3d30d57373d450e084a4385`와 일치했다. 저장 파일의 설계 기준 채택 상태는 위 전환 판단을 따른다. [OpenPencil 변수 바인딩과 인스턴스 API](https://openpencil.dev/developers/cli/scripting)

이 Mac의 임시 증거는 `/private/tmp/haircrm-openpencil-repair.ToR3MB`에 있다. 같은 폴더에서 `candidate.fig`를 입력으로 `repair.mjs`를 기존 `/opt/homebrew/bin/node`로 실행하고, 새 프로세스에서 `verify-reopen.mjs`를 실행한다. 결과 파일은 `openpencil-repaired.fig`, 검증 수치는 `verification.json`, 렌더 근거는 `bottom-sheet-before.png`, `bottom-sheet-after.png`, `settings-before.png`, `settings-after.png`, `icon-reopened.png`, `icon-probe-color.png`에 있다. 문서 처리와 SVG 복원에는 로컬 폰트와 로컬 Lucide 패키지를 사용한다.

<!-- migrated-source:start -->
# Pencil / Pen Desktop 작업 절차

설계 SSOT와 micro-fix 예외 기준은 [AGENTS.md](../../../AGENTS.md)의 §5를 따릅니다. 연결 상태와 도구 목록은 세션마다 확인하며 과거 오류를 현재 차단으로 단정하지 않습니다.

## MCP 우선 경로

1. 현재 제공된 MCP 도구 목록과 설치된 앱을 확인합니다. 앱 이름은 Pen.app일 수 있습니다. 예전 `get_editor_state`·`batch_design` 이름을 현재 도구로 가정하지 않습니다.
2. 현재 `get_app_state` 도구에는 대상 `.pen` 절대 경로를 `filePath`로 명시하고 반환된 활성 파일을 확인합니다. 파일이 없는 오류를 앱 미설치·연결 실패와 구분합니다. 다른 세션 문서를 바꾸지 않습니다.
3. `read_skill()`과 그 문서의 `execute.md`·`pen-schema.md`를 한 번 읽습니다. 현재 계약에 맞는 `execute({filePath,input})`의 `Get`·`Update`·`Copy` 등을 사용합니다. `.pen` 직렬화 내용은 직접 읽거나 편집하지 않습니다.
4. 필요한 화면·부품만 읽고 작은 변경 단위로 진행합니다. 기존 디자인을 우선 재사용하며 전체 문서 덤프·모든 하위 노드 일괄 변경을 피합니다. 오류가 나면 같은 실패를 반복하지 말고 대상 한 개와 현재 bounds부터 확인합니다.
5. 구조 검사는 `Get` visitor의 bounds/problems로, 시각 검사는 완성된 화면/영역의 `TakeScreenshot`으로 구분합니다. 모든 호출에 스크린샷을 붙이지 않습니다. 수정 중인 root의 placeholder 상태는 완료 전에 해제하지 않습니다.
6. MCP의 변경 성공은 디스크 저장 성공이 아닙니다. Desktop File → Save 후 파일 hash·diff와 필요 시 재열기 확인까지 수행합니다. 저장 API가 없을 때만 native UI를 사용합니다. 메뉴가 열려 단축키가 전달되지 않으면 해당 메뉴를 닫고 File → Save를 선택합니다.

## 오류·업데이트 진단

- `transport not connected`는 앱 실행·파일 열림·MCP 설정을 확인하고, 실제 실행 환경의 제한과 앱 오류를 구분합니다. 추측으로 토큰/설정/프로필을 바꾸지 않습니다.
- 배경만 나오는 스크린샷, 클리핑, 예상과 다른 좌표는 기존 정상 노드와 새 최소 사례를 비교합니다. 이미지가 비어 있으면 검증 증거로 쓰지 않습니다. 전체 좌표를 일괄 보정하지 않습니다.
- 버전 문제 가능성이 있으면 설치 앱 버전과 MCP 실행 경로, 앱의 업데이트 메뉴를 확인합니다. 앱 내장 MCP인지 별도 설치인지 먼저 구분하며, 앱 업데이트가 항상 문제를 해결한다고 단정하지 않습니다.
- 재시작·업데이트 전에 원본과 작업 중 파일을 백업·명시 저장합니다. 업데이트 후 같은 최소 사례로 재검증하고 필요하면 MCP 클라이언트를 재연결합니다. 버전별 변경 내역이 없으면 해결 여부는 미확인으로 남깁니다.
- 자동 승인 검토가 조작을 거절하면 실행하지 않고 이유를 알립니다. 읽기 검사나 대상 한 개의 안전한 수정으로 범위를 줄일 수 있는지 판단하며, 거절된 조작을 다른 경로로 우회하지 않습니다.
- 설계 연결·저장·레이아웃 검증이 끝나지 않으면 material UI 작업을 완료 처리하지 않습니다. 승인된 독립 서버·테스트 작업은 계속하며, SSOT 예외가 필요하면 실제 차단 원인과 정확한 범위를 제시합니다.

공식 근거: [MCP 연결](https://docs.pencil.dev/getting-started/ai-integration), [버전·업데이트](https://docs.pencil.dev/getting-started/installation), [저장·문제 해결](https://docs.pencil.dev/troubleshooting). 2026-09-27 확인. 앱/MCP 갱신 뒤에는 현재 도구 계약을 다시 확인합니다.

<!-- migrated-source:end -->
