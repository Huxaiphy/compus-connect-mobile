import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

import { Conversation, getConversations } from './chat-data';

export default function ChatsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'all' | 'groups'>('all');
  const [conversations, setConversations] = useState<Conversation[]>(() => getConversations());

  useFocusEffect(
    useCallback(() => {
      setConversations(getConversations());
    }, []),
  );

  const filteredConversations = useMemo(() => {
    if (activeTab === 'groups') {
      return conversations.filter((item) => item.type === 'group');
    }
    return conversations;
  }, [activeTab, conversations]);

  return (
    <ThemedView style={styles.page}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={22} color="#004D40" />
        </Pressable>
        <ThemedText type="title">Chats</ThemedText>
      </View>

      <View style={styles.tabRow}>
        <Pressable
          style={[styles.tabButton, activeTab === 'all' && styles.tabButtonActive]}
          onPress={() => setActiveTab('all')}>
          <ThemedText style={[styles.tabText, activeTab === 'all' && styles.tabTextActive]}>All</ThemedText>
        </Pressable>
        <Pressable
          style={[styles.tabButton, activeTab === 'groups' && styles.tabButtonActive]}
          onPress={() => setActiveTab('groups')}>
          <ThemedText style={[styles.tabText, activeTab === 'groups' && styles.tabTextActive]}>Groups</ThemedText>
        </Pressable>
      </View>

      <View style={styles.listPane}>
        {filteredConversations.map((conversation) => (
          <Pressable
            key={conversation.id}
            style={styles.listItem}
            onPress={() => router.push(`/chat-thread?conversationId=${conversation.id}`)}>
            <View style={styles.avatar}>
              <ThemedText style={styles.avatarText}>{conversation.name.charAt(0)}</ThemedText>
            </View>
            <View style={styles.listItemBody}>
              <ThemedText type="defaultSemiBold">{conversation.name}</ThemedText>
              <ThemedText style={styles.previewText}>{conversation.preview}</ThemedText>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.footer}>
        <Pressable style={styles.footerItem} onPress={() => router.push('/')}>
          <MaterialIcons name="storefront" size={24} color="#6d6d72" />
          <ThemedText style={styles.footerLabel}>Marketplace</ThemedText>
        </Pressable>
        <View style={styles.footerItem}>
          <MaterialIcons name="message" size={24} color="#004D40" />
          <ThemedText style={[styles.footerLabel, styles.footerLabelActive]}>Chats</ThemedText>
        </View>
        <View style={styles.footerItem}>
          <MaterialIcons name="help-outline" size={24} color="#6d6d72" />
          <ThemedText style={styles.footerLabel}>Lost</ThemedText>
        </View>
        <View style={styles.footerItem}>
          <MaterialIcons name="search" size={24} color="#6d6d72" />
          <ThemedText style={styles.footerLabel}>Found</ThemedText>
        </View>
        <Pressable style={styles.footerItem} onPress={() => router.push('/emergency')}>
          <MaterialIcons name="warning" size={24} color="#FF1744" />
          <ThemedText style={[styles.footerLabel, styles.footerLabelEmergency]}>Emergency</ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#f7fbfa',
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
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 10,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: '#e7f3ef',
  },
  tabButtonActive: {
    backgroundColor: '#004D40',
  },
  tabText: {
    color: '#004D40',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#fff',
  },
  listPane: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 10,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#fff',
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#004D40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
  },
  listItemBody: {
    flex: 1,
  },
  previewText: {
    color: '#6d6d72',
    marginTop: 2,
    fontSize: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  footerItem: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  footerLabel: {
    fontSize: 12,
    color: '#6d6d72',
  },
  footerLabelActive: {
    color: '#004D40',
    fontWeight: '600',
  },
  footerLabelEmergency: {
    color: '#FF1744',
    fontWeight: '600',
  },
});
