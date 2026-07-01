# Spec — 가맹점 위험도 분석 (merchant-risk-analysis)

## Problem Statement

PG사 심사 담당자는 신규로 가입하려는 가맹점을 승인할지 말지 판단해야 한다. 이 판단은 사업 실체, 업종, 재무/거래 리스크, 온라인 평판, 제재 대상 여부 등 여러 관점을 모두 검토해야 신뢰할 수 있는데, 담당자가 매번 이 모든 관점을 수작업으로 조사하려면 시간이 오래 걸리고, 관점을 빠뜨리거나 판단 기준이 사람마다/시점마다 달라질 위험이 있다.

## Solution

담당자가 가맹점 정보와 제출 내용을 입력해서 심사를 요청하면, 시스템이 즉시 접수를 확인해주고, 백그라운드에서 활성화된 모든 관점에 대해 AI가 동시에(병렬로) 분석을 수행한다. 담당자는 화면에서 진행 상태를 확인하다가 완료되면, 관점별 위험도와 근거, AI가 종합한 의견, 그리고 규칙에 따라 자동 산출된 최종 판정(승인/보류/거절)이 담긴 리포트를 확인할 수 있다.

## User Stories

1. As a 심사 담당자, I want to 가맹점의 상호명·사업자등록번호·업종·웹사이트·예상 월 거래액을 입력하고 싶다, so that 심사에 필요한 기본 정보를 시스템에 전달할 수 있다.
2. As a 심사 담당자, I want to 가맹점에 대한 자유 텍스트 설명(제출 내용)을 붙여넣고 싶다, so that 구조화된 필드로 담기지 않는 사업 설명이나 특이사항을 함께 분석에 반영할 수 있다.
3. As a 심사 담당자, I want to 필수 항목을 채우지 않으면 제출이 막히길 원한다, so that 불완전한 정보로 분석이 낭비되는 것을 막을 수 있다.
4. As a 심사 담당자, I want to 사업자등록번호를 형식에 맞지 않게 입력하면 즉시 안내받고 싶다, so that 제출 전에 실수를 바로잡을 수 있다.
5. As a 심사 담당자, I want to 제출 즉시 "접수됨" 상태로 반응이 오길 원한다, so that 분석이 끝날 때까지 무작정 기다리지 않아도 된다는 것을 알 수 있다.
6. As a 심사 담당자, I want to 분석이 진행되는 동안 진행 상태(분석중)를 화면에서 확인하고 싶다, so that 결과가 언제쯤 나올지 감을 잡을 수 있다.
7. As a 심사 담당자, I want to 활성화된 모든 관점(사업 실체 검증, 업종 위험도, 재무/거래 리스크, 웹사이트·온라인 평판, 제재·블랙리스트 대상 여부)이 동시에 분석되길 원한다, so that 순차적으로 기다리지 않고 빠르게 결과를 받을 수 있다.
8. As a 심사 담당자, I want to 각 관점별로 위험도 등급(낮음/중간/높음)과 판단 근거를 보고 싶다, so that AI가 왜 그렇게 판단했는지 이해할 수 있다.
9. As a 심사 담당자, I want to 각 관점의 구체적인 발견 사항(findings) 목록도 함께 보고 싶다, so that 근거가 되는 세부 사실을 확인할 수 있다.
10. As a 심사 담당자, I want to 모든 관점 분석이 끝난 후 AI가 작성한 종합 의견을 보고 싶다, so that 개별 관점을 일일이 읽지 않아도 전체 그림을 빠르게 파악할 수 있다.
11. As a 심사 담당자, I want to 최종 판정(승인/보류/거절)이 정해진 규칙에 따라 자동으로 산출되길 원한다, so that 같은 조건이면 항상 같은 결론이 나온다는 예측 가능성과 감사 대응력을 확보할 수 있다.
12. As a 심사 담당자, I want to 관점 하나라도 "높음" 위험이면 최종 판정이 "거절"이 되길 원한다, so that 명백한 고위험 요소가 있는 가맹점을 자동으로 걸러낼 수 있다.
13. As a 심사 담당자, I want to 관점 분석이 실패했을 때 그 사실이 리포트에 명확히 표시되길 원한다, so that 불완전한 근거로 내려진 판정을 맹신하지 않을 수 있다.
14. As a 심사 담당자, I want to 관점 분석이 실패하면 자동으로 "보류" 판정이 내려지길 원한다, so that 근거 부족 상태에서 잘못 승인되거나 거절되는 것을 막을 수 있다.
15. As a 심사 담당자, I want to 관점 분석 호출이 실패해도 시스템이 한 번은 자동으로 재시도해주길 원한다, so that 일시적인 오류 때문에 불필요하게 보류 판정을 받는 것을 줄일 수 있다.
16. As a 심사 담당자, I want to 관점 대부분(과반)이 실패하면 분석 자체가 "실패"로 표시되길 원한다, so that 신뢰할 수 없는 리포트를 승인/보류/거절인 것처럼 착각하지 않을 수 있다.
17. As a 심사 담당자, I want to 완료된 리포트에서 최초에 입력했던 가맹점 정보와 제출 내용을 다시 볼 수 있길 원한다, so that 분석 결과와 원본 입력을 함께 비교할 수 있다.
18. As a 심사 담당자, I want to 리포트에 분석 당시 적용됐던 관점별 지침 내용이 스냅샷으로 남아있길 원한다, so that 나중에 지침이 바뀌어도 "그때 어떤 기준으로 판단했는지" 확인할 수 있다.
19. As a 심사 담당자, I want to 최종 판정과 관점별 위험도가 색이 있는 배지로 한눈에 구분되길 원한다, so that 리포트를 빠르게 훑어볼 수 있다.
20. As a 심사 담당자, I want to 종합 의견 생성이 실패해도 나머지 리포트(관점별 결과, 최종 판정)는 정상적으로 보이길 원한다, so that 부가 기능의 실패가 핵심 결과까지 가리지 않는다.

## Implementation Decisions

- **입력 필드**:
  - 필수: 상호명, 사업자등록번호(숫자 10자리, 하이픈은 입력 시 무시), 업종, 예상 월 거래액(숫자), 제출 내용(자유 텍스트)
  - 선택: 웹사이트 URL
  - 파일 업로드는 지원하지 않는다 (PRD Out of Scope)
  - 클라이언트 사이드 검증만 수행: required 체크 + 사업자등록번호/거래액 숫자 포맷 체크. 국세청 진위확인 연동 없음.
- **스키마 — `analyses` 테이블** (가맹점 정보는 비정규화하여 이 테이블에 직접 저장, 별도 가맹점 마스터 테이블 없음):
  - `id INTEGER PRIMARY KEY AUTOINCREMENT`
  - `merchant_name TEXT NOT NULL`
  - `business_registration_number TEXT NOT NULL`
  - `business_category TEXT NOT NULL`
  - `website_url TEXT`
  - `expected_monthly_volume INTEGER NOT NULL`
  - `submission_text TEXT NOT NULL`
  - `status TEXT NOT NULL` — `processing` | `completed` | `failed`
  - `final_verdict TEXT` — `승인` | `보류` | `거절` (완료 전에는 NULL)
  - `overall_summary TEXT` — AI가 생성한 종합 의견 (실패 시 NULL 또는 실패 안내 문구)
  - `created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))`
  - `completed_at TEXT` — 완료/실패 시각
- **스키마 — `analysis_results` 테이블** (관점별 결과, 지침 스냅샷 포함):
  - `id INTEGER PRIMARY KEY AUTOINCREMENT`
  - `analysis_id INTEGER NOT NULL` — FK `analyses.id`
  - `perspective_id INTEGER` — FK `perspectives.id` (관점이 나중에 비활성화되어도 값 유지, 하드 삭제가 없으므로 항상 유효)
  - `perspective_name_snapshot TEXT NOT NULL` — 분석 당시 관점 이름
  - `guideline_snapshot TEXT NOT NULL` — 분석 당시 지침 텍스트
  - `risk_level TEXT NOT NULL` — `낮음` | `중간` | `높음` | `분석실패`
  - `summary TEXT` — 판단 근거 요약
  - `findings TEXT` — JSON 배열(문자열)로 저장된 구체적 발견 사항 목록
  - `created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))`
- **API**:
  - `POST /api/analysis` — 입력 검증 후 `analyses` 레코드를 `status: 'processing'`으로 즉시 생성하고 `{ id }`를 응답. 응답 후(await 없이) 백그라운드 비동기 함수로 실제 분석 파이프라인을 실행한다.
  - `GET /api/analysis/[id]` — 해당 분석의 현재 상태와 (완료 시) 관점별 결과 + 종합 의견 + 최종 판정을 반환. 프론트는 이 엔드포인트를 2초 간격으로 폴링한다.
- **분석 파이프라인 (백그라운드)**:
  1. `is_active = 1`인 모든 관점을 조회
  2. 각 관점에 대해 병렬로 `claude -p` 호출 — 프롬프트는 가맹점 정보 + 제출 내용 + 해당 관점의 지침을 포함하고, 마지막에 "다른 설명 없이 아래 JSON 형식으로만 응답하라"는 지시와 `{risk_level, summary, findings}` 스키마를 명시
  3. 각 호출은 60초 타임아웃. 타임아웃 또는 JSON 파싱 실패 시 1회 자동 재시도. 재시도 후에도 실패하면 해당 관점을 `risk_level: '분석실패'`로 기록
  4. 활성 관점 수 대비 `분석실패`가 과반(예: 5개 중 3개 이상)이면 `analyses.status = 'failed'`로 마감하고 파이프라인 종료 (종합 의견/최종 판정 생성 생략)
  5. 과반 실패가 아니면, 관점별 결과를 모아 최종 판정을 규칙으로 산출: 하나라도 `높음` → `거절`; `높음`이 없고 하나라도 `중간` 또는 `분석실패` → `보류`; 전부 `낮음` → `승인`
  6. 관점별 결과 전체를 하나의 프롬프트에 담아 종합 의견을 생성하는 `claude -p`를 1회 더 호출 (60초 타임아웃, 실패해도 재시도 없이 `overall_summary`를 실패 안내 문구로 남기고 계속 진행 — 최종 판정에는 영향 없음)
  7. `analyses.status = 'completed'`, `final_verdict`, `overall_summary`, `completed_at`을 갱신하고 `analysis_results`에 관점별 결과 저장
- **JSON 파싱 전략**: 응답 텍스트에서 첫 `{`부터 마지막 `}`까지를 추출해 `JSON.parse` 시도. 실패하면 재시도 로직(위 3번)으로 처리.
- **페이지 (`/analysis/new`)**: 입력 폼 → 제출 → `POST /api/analysis` 호출 → 반환된 `id`로 폴링 시작 → `status`가 `completed`/`failed`가 되면 `/analysis/[id]` 상세 화면으로 이동(또는 같은 화면에서 결과 렌더링)
- **배지 색상**: 최종판정 승인=`green`/보류=`yellow`/거절=`red`; 진행상태 분석중=`gray`/실패=`red`; 관점 risk_level 낮음=`green`/중간=`yellow`/높음=`red`/분석실패=`gray`
- **모델/타임아웃**: `claude -p` 기본 모델 그대로 사용(별도 `--model` 지정 없음), 관점별 호출과 종합 의견 호출 모두 60초 타임아웃

## Out of Scope

- 실시간 스트리밍 UI (관점별 진행 상황을 SSE로 실시간 표시하지 않음 — 폴링만 지원)
- 가맹점 마스터 엔티티 및 재신청 이력 자동 연결 (동일 사업자번호 재신청은 그냥 새 레코드)
- 파일 업로드 및 OCR
- 국세청 등 외부 진위확인 API 연동
- 담당자가 관점별 결과나 최종 판정을 수동으로 덮어쓰는 기능 (자동 판정 그대로 표시, override 없음)
- 재분석/재실행 버튼 (동일 정보로 다시 분석하려면 새로 제출)

## Further Notes

- 이 기능은 `guideline-management`가 만든 `perspectives` 테이블 데이터에 의존하므로, 구현 순서상 `guideline-management` 다음으로 진행한다.
- `analysis-history`, `dashboard` 기능은 이 스펙이 만드는 `analyses`/`analysis_results` 데이터를 조회/집계하는 쪽이며, 이 스펙에서 별도로 다루지 않는다.
- 단일 Node 프로세스 내에서 fire-and-forget 비동기 처리로 충분하다고 판단했다 — 별도 작업 큐나 워커 프로세스는 도입하지 않는다 (내부 저사용량 도구 특성상).
