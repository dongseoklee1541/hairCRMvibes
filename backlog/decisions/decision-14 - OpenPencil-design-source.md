---
id: decision-14
title: OpenPencil-design-source
date: '2026-11-29 15:19'
status: accepted
---

# OpenPencil 설계 기준 채택

## 배경

2026-11-30 KST 사용자 승인으로 검증을 마친 OpenPencil `.fig` 복구본을 정식 설계 기준으로 채택했다. 헤드리스 변환에서 발견한 기간 선택 Bottom Sheet의 컴포넌트 연결과 설정 오류 아이콘의 색상 토큰 바인딩을 복구했으며, 디스크 저장 후 재열어 두 동작을 확인했다. [검증 근거와 작업 절차](../docs/operations/doc-37%20-%20pencil-desktop-workflow.md)

## 결정과 대안

저장소 루트의 [hairshopcrm.fig](../../hairshopcrm.fig)를 material UI 변경의 기준으로 사용한다. `.pen`을 계속 정식 기준으로 두고 OpenPencil을 복사본 시험에 한정하는 대안도 검토했다. OpenPencil에서 검증된 `.fig`를 채택하면 Pen 앱을 열지 않고 편집·저장·재열기를 진행할 수 있다.

## 제약과 복구

Outfit은 별도로 로드한다. macOS 비교에서는 Apple SD Gothic Neo를 한글 대체 글꼴로 사용했다. Pen.dev와 [원본 .pen](../../pencil-hairshopcrm.pen)은 복구용으로 보존한다. 문서 편집은 작업 전 `.fig` 또는 Git의 정상 버전으로 되돌릴 수 있다. 원본 `.pen`에서 재변환하는 경우는 doc-37의 구조 검증과 연결 복구 절차를 적용한다. Node 설정은 기존 값을 유지한다.
