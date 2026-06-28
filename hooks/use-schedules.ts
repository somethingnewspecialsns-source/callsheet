import { useCallback, useMemo, useState } from 'react';

import {
  addEntryToDate,
  createEntryId,
  createMockSchedules,
  getEntriesForDate,
  getTodayKey,
  setDaySchedule,
} from '@/lib/schedule-utils';
import type { ScheduleEntry, SchedulesByDate } from '@/types/schedule';

type NewScheduleEntry = Omit<ScheduleEntry, 'id'>;

export function useSchedules(initialData: SchedulesByDate = createMockSchedules()) {
  const [schedulesByDate, setSchedulesByDate] = useState<SchedulesByDate>(initialData);
  const [selectedDate, setSelectedDate] = useState(getTodayKey);

  const selectedEntries = useMemo(
    () => getEntriesForDate(schedulesByDate, selectedDate),
    [schedulesByDate, selectedDate],
  );

  const selectDate = useCallback((dateKey: string) => {
    setSelectedDate(dateKey);
  }, []);

  const addEntry = useCallback((dateKey: string, entry: NewScheduleEntry) => {
    setSchedulesByDate((prev) =>
      addEntryToDate(prev, dateKey, {
        ...entry,
        id: createEntryId(),
      }),
    );
  }, []);

  /** AI 콜시트 분석 결과를 날짜별로 덮어쓸 때 사용 */
  const importDaySchedule = useCallback((dateKey: string, entries: ScheduleEntry[]) => {
    setSchedulesByDate((prev) => setDaySchedule(prev, dateKey, entries));
  }, []);

  const addTodayEntry = useCallback(() => {
    const today = getTodayKey();

    setSchedulesByDate((prev) => {
      const count = getEntriesForDate(prev, today).length;

      return addEntryToDate(prev, today, {
        id: createEntryId(),
        startTime: `${String(9 + count).padStart(2, '0')}:00`,
        title: '새 촬영 일정',
        source: 'manual',
      });
    });
    setSelectedDate(today);
  }, []);

  return {
    schedulesByDate,
    selectedDate,
    selectedEntries,
    selectDate,
    addEntry,
    addTodayEntry,
    importDaySchedule,
  };
}
