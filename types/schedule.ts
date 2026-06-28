/** 일정 항목 출처 — AI 콜시트 분석 결과는 'ai'로 저장 */
export type ScheduleSource = 'manual' | 'ai';

/** 하루 타임테이블의 한 줄 */
export type ScheduleEntry = {
  id: string;
  startTime: string;
  endTime?: string;
  title: string;
  description?: string;
  location?: string;
  source: ScheduleSource;
};

/** YYYY-MM-DD → 해당 날짜 일정 목록 (AI 분석·수동 입력 공통 저장소) */
export type SchedulesByDate = Record<string, ScheduleEntry[]>;

/** 특정 날짜의 일정 묶음 */
export type DaySchedule = {
  date: string;
  entries: ScheduleEntry[];
};
