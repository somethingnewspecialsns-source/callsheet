import type { ScheduleEntry, SchedulesByDate } from '@/types/schedule';

type CalendarMarkedDates = {
  [date: string]: {
    marked?: boolean;
    selected?: boolean;
    selectedColor?: string;
    dotColor?: string;
  };
};

/** Date → YYYY-MM-DD (로컬 타임존) */
export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayKey(): string {
  return toDateKey(new Date());
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

export function formatDisplayDate(dateKey: string): string {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const weekday = ['일', '월', '화', '수', '목', '금', '토'][date.getDay()];
  return `${year}년 ${month}월 ${day}일 (${weekday})`;
}

export function sortEntries(entries: ScheduleEntry[]): ScheduleEntry[] {
  return [...entries].sort((a, b) => a.startTime.localeCompare(b.startTime));
}

export function getEntriesForDate(
  schedulesByDate: SchedulesByDate,
  dateKey: string,
): ScheduleEntry[] {
  return sortEntries(schedulesByDate[dateKey] ?? []);
}

export function buildMarkedDates(
  selectedDate: string,
  schedulesByDate: SchedulesByDate,
): CalendarMarkedDates {
  const marked: CalendarMarkedDates = {};

  for (const [dateKey, entries] of Object.entries(schedulesByDate)) {
    if (entries.length > 0) {
      marked[dateKey] = { marked: true, dotColor: '#111111' };
    }
  }

  marked[selectedDate] = {
    ...marked[selectedDate],
    selected: true,
    selectedColor: '#111111',
  };

  return marked;
}

export function createEntryId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** AI 콜시트 분석 결과를 특정 날짜에 일괄 반영할 때 사용 */
export function setDaySchedule(
  schedulesByDate: SchedulesByDate,
  dateKey: string,
  entries: ScheduleEntry[],
): SchedulesByDate {
  if (entries.length === 0) {
    const { [dateKey]: _, ...rest } = schedulesByDate;
    return rest;
  }

  return {
    ...schedulesByDate,
    [dateKey]: sortEntries(entries),
  };
}

export function addEntryToDate(
  schedulesByDate: SchedulesByDate,
  dateKey: string,
  entry: ScheduleEntry,
): SchedulesByDate {
  const existing = schedulesByDate[dateKey] ?? [];
  return setDaySchedule(schedulesByDate, dateKey, [...existing, entry]);
}

function createMockEntry(
  id: string,
  startTime: string,
  endTime: string,
  title: string,
  location?: string,
): ScheduleEntry {
  return { id, startTime, endTime, title, location, source: 'manual' };
}

/** 데모용 초기 데이터 — 날짜 클릭 시 목록 변경 확인용 */
export function createMockSchedules(): SchedulesByDate {
  const today = getTodayKey();
  const tomorrow = addDaysToDateKey(today, 1);
  const dayAfterTomorrow = addDaysToDateKey(today, 2);

  return {
    [today]: [
      createMockEntry('today-1', '06:00', '07:00', '메이크업 / 준비'),
      createMockEntry('today-2', '07:30', '12:00', '본 촬영 (실내)', '파주 세트장 A'),
      createMockEntry('today-3', '13:00', '14:00', '점심'),
      createMockEntry('today-4', '14:30', '18:00', '본 촬영 (실외)', '파주 세트장 B'),
    ],
    [tomorrow]: [
      createMockEntry('tomorrow-1', '05:30', '06:30', '집합 / 이동', '파주 세트장'),
      createMockEntry('tomorrow-2', '07:00', '11:30', '아침 씬 촬영'),
      createMockEntry('tomorrow-3', '14:00', '17:00', '오후 씬 촬영'),
    ],
    [dayAfterTomorrow]: [
      createMockEntry('day2-1', '08:00', '12:00', '마무리 촬영'),
      createMockEntry('day2-2', '13:00', '15:00', '장비 반납'),
    ],
  };
}
