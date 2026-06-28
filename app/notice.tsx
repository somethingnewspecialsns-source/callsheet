import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function NoticeScreen() {
  const [message, setMessage] = useState('');

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        multiline
        placeholder="공지 내용을 입력하세요"
        placeholderTextColor="#999999"
        value={message}
        onChangeText={setMessage}
        textAlignVertical="top"
      />
      <Pressable style={styles.button} onPress={() => {}}>
        <Text style={styles.buttonText}>전체 스태프에게 긴급 알림 쏘기</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 24,
    gap: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#111111',
    lineHeight: 24,
    backgroundColor: '#fafafa',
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
    textAlign: 'center',
  },
});
