import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function LocationScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <Text style={styles.locationText}>오늘의 집합 장소: 파주 세트장</Text>
      </View>
      <View style={styles.buttonGroup}>
        <Pressable style={styles.button} onPress={() => {}}>
          <Text style={styles.buttonText}>네이버 지도로 열기</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => {}}>
          <Text style={styles.buttonText}>T맵으로 열기</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 24,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationText: {
    fontSize: 18,
    color: '#111111',
    textAlign: 'center',
    lineHeight: 28,
  },
  buttonGroup: {
    gap: 12,
    paddingBottom: 8,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#111111',
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
  },
});
