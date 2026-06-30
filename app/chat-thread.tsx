import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { addMessageToConversation, getConversationById } from './chat-data';

export default function ChatThreadScreen() {
  const router = useRouter();
  const { conversationId } = useLocalSearchParams<{ conversationId?: string }>();
  const [conversation, setConversation] = useState(() =>
    conversationId ? getConversationById(conversationId) : undefined,
  );
  const [draft, setDraft] = useState('');

  const headerName = useMemo(() => conversation?.name ?? 'Chat', [conversation]);

  function sendMessage() {
    if (!conversationId || !draft.trim()) {
      return;
    }

    const updatedConversation = addMessageToConversation(conversationId, draft.trim());
    setConversation(updatedConversation);
    setDraft('');
  }

  return (
    <ThemedView style={styles.page}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={22} color="#004D40" />
          </Pressable>
          <View style={styles.headerTextWrap}>
            <ThemedText type="title">{headerName}</ThemedText>
            <ThemedText style={styles.headerSubtitle}>
              {conversation?.type === 'group' ? 'Group chat' : 'Direct chat'}
            </ThemedText>
          </View>
        </View>

        <ScrollView style={styles.messagesArea} contentContainerStyle={styles.messagesContent}>
          {conversation?.messages.map((message) => (
            <View
              key={message.id}
              style={[styles.messageBubble, message.sender === 'me' ? styles.myMessage : styles.theirMessage]}>
              <ThemedText style={message.sender === 'me' ? styles.myMessageText : styles.theirMessageText}>
                {message.text}
              </ThemedText>
            </View>
          ))}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={draft}
            onChangeText={setDraft}
            placeholder="Type your message"
            placeholderTextColor="#7b8a86"
            multiline
          />
          <Pressable style={styles.sendButton} onPress={sendMessage}>
            <MaterialIcons name="send" size={18} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f7fbfa',
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    gap: 12,
  },
  backButton: {
    padding: 6,
  },
  headerTextWrap: {
    flex: 1,
    gap: 2,
  },
  headerSubtitle: {
    color: '#6d6d72',
  },
  messagesArea: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesContent: {
    gap: 10,
    paddingBottom: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#004D40',
  },
  theirMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#e7f3ef',
  },
  myMessageText: {
    color: '#fff',
  },
  theirMessageText: {
    color: '#17332b',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 18,
    paddingTop: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#dbe7e3',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 44,
    color: '#17332b',
    backgroundColor: '#fff',
  },
  sendButton: {
    backgroundColor: '#004D40',
    borderRadius: 14,
    padding: 12,
  },
});
