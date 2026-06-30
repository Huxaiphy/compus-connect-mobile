import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const FOUND_ITEMS = [
  {
    id: '1',
    title: 'Silver Water Bottle',
    place: 'Library entrance',
    description: 'Left near the study tables on the first floor.',
  },
  {
    id: '2',
    title: 'Black USB Cable',
    place: 'Computer lab',
    description: 'Found beside the charging station.',
  },
  {
    id: '3',
    title: 'Student ID Card',
    place: 'Campus café',
    description: 'Found on a table during lunch break.',
  },
];

export default function FoundScreen() {
  const router = useRouter();
  const [itemName, setItemName] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!itemName.trim() || !description.trim()) {
      return;
    }
    setSubmitted(true);
  }

  return (
    <ThemedView style={styles.page}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={22} color="#004D40" />
        </Pressable>
        <ThemedText type="title">Found</ThemedText>
      </View>

      <View style={styles.card}>
        <ThemedText style={styles.description}>
          Share what you found and help reconnect it with its owner.
        </ThemedText>

        <ThemedText type="defaultSemiBold">What did you find?</ThemedText>
        <TextInput
          style={styles.input}
          value={itemName}
          onChangeText={setItemName}
          placeholder="e.g. Red wallet"
          placeholderTextColor="#7b8a86"
        />

        <ThemedText type="defaultSemiBold">Describe it</ThemedText>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Add where it was found and any identifying details"
          placeholderTextColor="#7b8a86"
          multiline
        />

        <Pressable style={styles.submitButton} onPress={handleSubmit}>
          <ThemedText type="defaultSemiBold" style={styles.submitText}>
            Submit found item
          </ThemedText>
        </Pressable>

        {submitted ? <ThemedText style={styles.successText}>Thanks for helping return it.</ThemedText> : null}
      </View>

      <View style={styles.listSection}>
        <ThemedText type="subtitle">Recent found items</ThemedText>
        {FOUND_ITEMS.map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
            <ThemedText style={styles.itemPlace}>{item.place}</ThemedText>
            <ThemedText style={styles.itemDescription}>{item.description}</ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Pressable style={styles.footerItem} onPress={() => router.push('/')}>
          <MaterialIcons name="storefront" size={24} color="#6d6d72" />
          <ThemedText style={styles.footerLabel}>Marketplace</ThemedText>
        </Pressable>
        <Pressable style={styles.footerItem} onPress={() => router.push('/chats')}>
          <MaterialIcons name="message" size={24} color="#6d6d72" />
          <ThemedText style={styles.footerLabel}>Chats</ThemedText>
        </Pressable>
        <Pressable style={styles.footerItem} onPress={() => router.push('/lost')}>
          <MaterialIcons name="help-outline" size={24} color="#6d6d72" />
          <ThemedText style={styles.footerLabel}>Lost</ThemedText>
        </Pressable>
        <View style={styles.footerItem}>
          <MaterialIcons name="search" size={24} color="#004D40" />
          <ThemedText style={[styles.footerLabel, styles.footerLabelActive]}>Found</ThemedText>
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
  card: {
    marginHorizontal: 16,
    marginTop: 8,
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#fff',
    gap: 12,
  },
  description: {
    color: '#5f6b68',
    lineHeight: 22,
  },
  input: {
    borderWidth: 1,
    borderColor: '#dbe7e3',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#17332b',
    backgroundColor: '#f9fdfc',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: 4,
    backgroundColor: '#004D40',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
  },
  successText: {
    color: '#004D40',
    fontWeight: '600',
  },
  listSection: {
    marginHorizontal: 16,
    marginTop: 16,
    gap: 10,
  },
  itemCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    gap: 4,
  },
  itemPlace: {
    color: '#6d6d72',
    fontSize: 12,
  },
  itemDescription: {
    color: '#5f6b68',
    lineHeight: 20,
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
    marginTop: 'auto',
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
