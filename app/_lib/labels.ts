import type { Database } from './database.types';

type Enums = Database['public']['Enums'];

export const ROLE_LABELS: Record<Enums['user_role'], string> = {
  SuperAdmin: '情シス',
  Admin: '管理者',
  User: 'ユーザ',
};

export const ACCOUNT_STATUS_LABELS: Record<Enums['account_status'], string> = {
  active: '有効',
  suspended: '停止中',
  disabled: '無効',
};

export const ENTITY_STATUS_LABELS: Record<Enums['entity_status'], string> = {
  active: '開設',
  preparing: '準備中',
  closed: '閉鎖',
};

export const MASTER_STATUS_LABELS: Record<Enums['master_item_status'], string> = {
  active: '使用中',
  inactive: '停止中',
  archived: '廃止',
};

export const JOB_PUBLISH_STATUS_LABELS: Record<Enums['job_publish_status'], string> = {
  draft: '下書き',
  in_review: '申請中',
  published: '公開',
  unpublished: '非公開',
};

export const JOB_BOARD_STATUS_LABELS: Record<Enums['job_board_status'], string> = {
  pending: '掲載準備中',
  active: '掲載中',
  paused: '一時停止',
  expired: '掲載期間終了',
  closed: '掲載終了',
};

export const SALARY_TYPE_LABELS: Record<Enums['salary_type'], string> = {
  hourly: '時給',
  daily: '日給',
  monthly: '月給',
  yearly: '年俸',
};

export const AGE_LIMIT_TYPE_LABELS: Record<Enums['age_limit_type'], string> = {
  none: 'なし',
  limited: 'あり',
};

export const AGE_LIMIT_REASON_LABELS: Record<Enums['age_limit_reason'], string> = {
  retirement_age_cap: '定年年齢を上限とする（1号）',
  legal_requirement: '法令による制限（2号）',
  career_formation: '長期勤続によるキャリア形成（3号イ）',
  skill_transfer: '技能・ノウハウの継承（3号ロ）',
  artistic_authenticity: '芸術・芸能分野の表現上の要請',
  senior_employment_promotion: '高年齢者等の雇用促進施策の活用',
};