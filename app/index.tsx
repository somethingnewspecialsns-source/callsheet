import { useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';

import { supabase } from '@/app/supabaseClient';
import { useSchedules } from '@/hooks/use-schedules';
import { buildMarkedDates, formatDisplayDate } from '@/lib/schedule-utils';
import type { ScheduleEntry } from '@/types/schedule';

LocaleConfig.locales.ko = {
  monthNames: [
    '1월',
    '2월',
    '3월',
    '4월',
    '5월',
    '6월',
    '7월',
    '8월',
    '9월',
    '10월',
    '11월',
    '12월',
  ],
  monthNamesShort: [
    '1월',
    '2월',
    '3월',
    '4월',
    '5월',
    '6월',
    '7월',
    '8월',
    '9월',
    '10월',
    '11월',
    '12월',
  ],
  dayNames: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],
  dayNamesShort: ['일', '월', '화', '수', '목', '금', '토'],
  today: '오늘',
};
LocaleConfig.defaultLocale = 'ko';

function ScheduleRow({ entry }: { entry: ScheduleEntry }) {
  const timeLabel = entry.endTime
    ? `${entry.startTime} – ${entry.endTime}`
    : entry.startTime;

  return (
    <View style={styles.scheduleRow}>
      <Text style={styles.scheduleTime}>{timeLabel}</Text>
      <View style={styles.scheduleContent}>
        <Text style={styles.scheduleTitle}>{entry.title}</Text>
        {entry.location ? <Text style={styles.scheduleMeta}>{entry.location}</Text> : null}
        {entry.description ? (
          <Text style={styles.scheduleMeta}>{entry.description}</Text>
        ) : null}
      </View>
    </View>
  );
}

export default function CallSheetScreen() {
  const { schedulesByDate, selectedDate, selectedEntries, selectDate, addTodayEntry } =
    useSchedules();
  const [isSavingTest, setIsSavingTest] = useState(false);

  const markedDates = useMemo(
    () => buildMarkedDates(selectedDate, schedulesByDate),
    [selectedDate, schedulesByDate],
  );

  const handleInsertTestData = async () => {
    setIsSavingTest(true);

    try {
      const response = await supabase
        .from('schedules')
        .insert({ title: '테스트 데이터' })
        .select();

      console.log('[Supabase] schedules insert 응답 전체:', response);

      if (response.error) {
        console.error('[Supabase] schedules insert 에러:', response.error);
        console.error(
          '[Supabase] schedules insert 에러 (JSON):',
          JSON.stringify(response.error, null, 2),
        );
        return;
      }

      console.log('[Supabase] schedules insert data:', response.data);
      Alert.alert('저장 성공!');
    } catch (error) {
      console.error('[Supabase] schedules insert 예외:', error);
      console.error(
        '[Supabase] schedules insert 예외 (JSON):',
        JSON.stringify(error, null, 2),
      );
    } finally {
      setIsSavingTest(false);
    }
  };

  return (
    <View style={styles.container}>
      <Calendar
        current={selectedDate}
        markedDates={markedDates}
        onDayPress={(day) => selectDate(day.dateString)}
        enableSwipeMonths
        theme={{
          todayTextColor: '#111111',
          selectedDayBackgroundColor: '#111111',
          selectedDayTextColor: '#ffffff',
          arrowColor: '#111111',
          dotColor: '#111111',
        }}
      />

      <View style={styles.scheduleSection}>
        <Text style={styles.dateHeading}>{formatDisplayDate(selectedDate)}</Text>

        <FlatList
          data={selectedEntries}
          keyExtractor={(item) => item.id}
          contentContainerStyle={
            selectedEntries.length === 0 ? styles.emptyListContent : styles.listContent
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>이 날짜에 등록된 일정이 없습니다</Text>
          }
          renderItem={({ item }) => <ScheduleRow entry={item} />}
        />
      </View>

      <Pressable style={styles.addButton} onPress={addTodayEntry}>
        <Text style={styles.addButtonText}>+ 일정 추가하기</Text>
      </Pressable>

      <Pressable
        style={[styles.testButton, isSavingTest && styles.testButtonDisabled]}
        onPress={handleInsertTestData}
        disabled={isSavingTest}>
        <Text style={styles.testButtonText}>
          {isSavingTest ? '저장 중...' : 'Supabase 테스트 저장'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scheduleSection: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  dateHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 16,
    gap: 8,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 16,
  },
  emptyText: {
    fontSize: 15,
    color: '#666666',
    textAlign: 'center',
  },
  scheduleRow: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#eeeeee',
    borderRadius: 8,
    backgroundColor: '#fafafa',
  },
  scheduleTime: {
    width: 88,
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
  },
  scheduleContent: {
    flex: 1,
    gap: 4,
  },
  scheduleTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111111',
  },
  scheduleMeta: {
    fontSize: 13,
    color: '#666666',
  },
  addButton: {
    marginHorizontal: 16,
    marginBottom: 8,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#111111',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
  },
  testButton: {
    marginHorizontal: 16,
    marginBottom: 16,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666666',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  testButtonDisabled: {
    opacity: 0.6,
  },
  testButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#444444',
  },
});
