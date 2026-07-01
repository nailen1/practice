-- 여기에 테이블을 정의하세요.
-- lib/db.ts의 getDB()가 앱 시작 시 이 파일을 자동으로 실행합니다.
--
-- 예시:
-- CREATE TABLE IF NOT EXISTS items (
--   id INTEGER PRIMARY KEY AUTOINCREMENT,
--   title TEXT NOT NULL,
--   status TEXT NOT NULL DEFAULT 'active',
--   created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
-- );

CREATE TABLE IF NOT EXISTS perspectives (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  guideline TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);

INSERT INTO perspectives (name, description, guideline, is_active, sort_order)
SELECT '사업 실체 검증', '사업자등록번호 형식/업종코드 정합성, 대표자 정보 일관성 등', '사업자등록번호 형식/업종코드 정합성, 대표자 정보 일관성 등을 확인하여 사업 실체가 실재하는지 검증한다.', 1, 0
WHERE NOT EXISTS (SELECT 1 FROM perspectives);

INSERT INTO perspectives (name, description, guideline, is_active, sort_order)
SELECT '업종 위험도', '고위험 업종(도박, 성인, 대출중개, 해외구매대행 등) 및 PG 정책상 취급 제한 업종 해당 여부', '고위험 업종(도박, 성인, 대출중개, 해외구매대행 등) 및 PG 정책상 취급 제한 업종에 해당하는지 판단한다.', 1, 1
WHERE NOT EXISTS (SELECT 1 FROM perspectives WHERE name = '업종 위험도');

INSERT INTO perspectives (name, description, guideline, is_active, sort_order)
SELECT '재무/거래 리스크', '예상 거래액 대비 사업 규모 적정성, 환불/차지백 리스크가 큰 비즈니스 모델인지', '예상 거래액 대비 사업 규모가 적정한지, 환불/차지백 리스크가 큰 비즈니스 모델인지 평가한다.', 1, 2
WHERE NOT EXISTS (SELECT 1 FROM perspectives WHERE name = '재무/거래 리스크');

INSERT INTO perspectives (name, description, guideline, is_active, sort_order)
SELECT '웹사이트·온라인 평판', '웹사이트 신뢰도(실제 운영 여부, 이용약관/개인정보처리방침 존재 등), 온라인상 부정적 평판 여부', '웹사이트 신뢰도(실제 운영 여부, 이용약관/개인정보처리방침 존재 등)와 온라인상 부정적 평판 여부를 확인한다.', 1, 3
WHERE NOT EXISTS (SELECT 1 FROM perspectives WHERE name = '웹사이트·온라인 평판');

INSERT INTO perspectives (name, description, guideline, is_active, sort_order)
SELECT '제재·블랙리스트 대상 여부', '알려진 사기 패턴, 유사 상호 재신청 등 의심 정황', '알려진 사기 패턴, 유사 상호 재신청 등 의심 정황 및 제재·블랙리스트 대상 여부를 확인한다.', 1, 4
WHERE NOT EXISTS (SELECT 1 FROM perspectives WHERE name = '제재·블랙리스트 대상 여부');

CREATE TABLE IF NOT EXISTS analyses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  merchant_name TEXT NOT NULL,
  business_registration_number TEXT NOT NULL,
  business_category TEXT NOT NULL,
  website_url TEXT,
  expected_monthly_volume INTEGER NOT NULL,
  submission_text TEXT NOT NULL,
  status TEXT NOT NULL,
  final_verdict TEXT,
  overall_summary TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
  completed_at TEXT
);

CREATE TABLE IF NOT EXISTS analysis_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  analysis_id INTEGER NOT NULL,
  perspective_id INTEGER,
  perspective_name_snapshot TEXT NOT NULL,
  guideline_snapshot TEXT NOT NULL,
  risk_level TEXT NOT NULL,
  summary TEXT,
  findings TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
  FOREIGN KEY (analysis_id) REFERENCES analyses(id),
  FOREIGN KEY (perspective_id) REFERENCES perspectives(id)
);
