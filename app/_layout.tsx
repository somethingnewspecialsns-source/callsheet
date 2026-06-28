import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <Tabs
        screenOptions={{
          headerTitleAlign: 'center',
          headerStyle: { backgroundColor: '#ffffff' },
          headerTitleStyle: { fontSize: 18, fontWeight: '600', color: '#111111' },
          tabBarActiveTintColor: '#111111',
          tabBarInactiveTintColor: '#888888',
          tabBarLabelStyle: { fontSize: 12 },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: '오늘의 촬영 일정',
            tabBarLabel: '콜시트',
          }}
        />
        <Tabs.Screen
          name="location"
          options={{
            title: '촬영장 위치',
            tabBarLabel: '로케이션',
          }}
        />
        <Tabs.Screen
          name="notice"
          options={{
            title: '현장 라이브 공지',
            tabBarLabel: '전체공지',
          }}
        />
      </Tabs>
      <StatusBar style="auto" />
    </>
  );
}
