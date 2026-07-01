// 여기에 타입을 정의하세요.
// 모든 타입은 이 파일에서 단일 관리합니다.
//
// 예시:
// export type Item = {
//   id: number;
//   title: string;
//   status: string;
//   created_at: string;
// };

export type Perspective = {
  id: number;
  name: string;
  description: string;
  guideline: string;
  is_active: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type AnalysisStatus = 'processing' | 'completed' | 'failed';

export type FinalVerdict = '승인' | '보류' | '거절';

export type RiskLevel = '낮음' | '중간' | '높음' | '분석실패';

export type Analysis = {
  id: number;
  merchant_name: string;
  business_registration_number: string;
  business_category: string;
  website_url: string | null;
  expected_monthly_volume: number;
  submission_text: string;
  status: AnalysisStatus;
  final_verdict: FinalVerdict | null;
  overall_summary: string | null;
  created_at: string;
  completed_at: string | null;
};

export type AnalysisResult = {
  id: number;
  analysis_id: number;
  perspective_id: number | null;
  perspective_name_snapshot: string;
  guideline_snapshot: string;
  risk_level: RiskLevel;
  summary: string | null;
  findings: string | null;
  created_at: string;
};

export type AnalysisResultView = Omit<AnalysisResult, 'findings'> & {
  findings: string[];
};

export type AnalysisDetail = Analysis & {
  results: AnalysisResultView[];
};
