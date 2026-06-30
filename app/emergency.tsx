import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const MOCK_CONTACTS = [
  { id: 'c1', name: 'Campus Security', phone: '+123456789' },
  { id: 'c2', name: 'Emergency Contact: Hassan', phone: '+987654321' },
  { id: 'c3', name: 'Local Health', phone: '+1122334455' },
];

export default function EmergencyScreen() {
  const router = useRouter();
  const [sharedLocation, setSharedLocation] = useState('Not shared');
  const [countdown, setCountdown] = useState(30); // seconds
  const [active, setActive] = useState(false);
  const intervalRef = useRef<number | null>(null as any);

  useEffect(() => {
    if (active) {
      intervalRef.current = setInterval(() => {
        setCountdown((s) => Math.max(0, s - 1));
      }, 1000) as unknown as number;
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current as unknown as number);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current as unknown as number);
      }
    };
  }, [active]);

  useEffect(() => {
    if (countdown === 0 && active) {
      // Escalation: mark as sent
      setActive(false);
      setSharedLocation('Escalation sent');
    }
  }, [countdown, active]);

  function shareLocation() {
    // Location sharing (placeholder) — replace with geolocation APIs
    setSharedLocation('Lat: 6.5244, Lon: 3.3792');
  }

  function startCountdown() {
    if (!active) {
      setCountdown(30);
      setActive(true);
      shareLocation();
    }
  }

  function cancelCountdown() {
    setActive(false);
    setCountdown(30);
  }

  function escalateTo(contactId: string) {
    // Escalation action placeholder — would trigger calls/notifications in real app
    const contact = MOCK_CONTACTS.find((c) => c.id === contactId);
    if (contact) {
      setSharedLocation(`Escalated to ${contact.name} (${contact.phone})`);
      setActive(false);
      setCountdown(0);
    }
  }

  return (
    <ThemedView style={styles.page}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={22} color="#004D40" />
        </Pressable>
        <ThemedText type="title">Emergency</ThemedText>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <ThemedText type="subtitle">Emergency alert</ThemedText>
          <ThemedText style={styles.description}>
            This emergency flow will start a countdown and share your location when started.
          </ThemedText>

          <View style={styles.row}>
            <Pressable style={[styles.primaryButton, { backgroundColor: active ? '#7fa79d' : '#004D40' }]} onPress={startCountdown}>
              <ThemedText type="defaultSemiBold" style={styles.buttonText}>{active ? 'Counting...' : 'Start'}</ThemedText>
            </Pressable>
            <Pressable style={styles.ghostButton} onPress={cancelCountdown}>
              <ThemedText>Cancel</ThemedText>
            </Pressable>
          </View>

          <View style={styles.countdownRow}>
            <Text style={styles.countdownText}>{countdown}s</Text>
          </View>

          <View style={styles.locationBox}>
            <ThemedText type="defaultSemiBold">Location</ThemedText>
            <ThemedText>{sharedLocation}</ThemedText>
            <Pressable style={styles.linkButton} onPress={shareLocation}>
              <ThemedText>Share location</ThemedText>
            </Pressable>
          </View>

          <View style={styles.escalationBox}>
            <ThemedText type="defaultSemiBold">Escalate to</ThemedText>
            {MOCK_CONTACTS.map((c) => (
              <View key={c.id} style={styles.contactRow}>
                <View>
                  <ThemedText type="defaultSemiBold">{c.name}</ThemedText>
                  <ThemedText style={styles.contactPhone}>{c.phone}</ThemedText>
                </View>
                <Pressable style={styles.escalateButton} onPress={() => escalateTo(c.id)}>
                  <ThemedText style={styles.escalateText}>Escalate</ThemedText>
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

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
        <Pressable style={styles.footerItem} onPress={() => router.push('/found')}>
          <MaterialIcons name="search" size={24} color="#6d6d72" />
          <ThemedText style={styles.footerLabel}>Found</ThemedText>
        </Pressable>
        <View style={styles.footerItem}>
          <MaterialIcons name="warning" size={24} color="#FF1744" />
          <ThemedText style={[styles.footerLabel, styles.footerLabelEmergency]}>Emergency</ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  container: { padding: 16, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    gap: 12,
  },
  backButton: { padding: 6 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  description: { color: '#5f6b68', lineHeight: 20 },
  row: { flexDirection: 'row', gap: 12, marginTop: 8 },
  primaryButton: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostButton: { paddingVertical: 12, paddingHorizontal: 18, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff' },
  countdownRow: { alignItems: 'center', marginTop: 8 },
  countdownText: { fontSize: 36, fontWeight: '700', color: '#FF1744' },
  locationBox: { marginTop: 8, gap: 6 },
  linkButton: { marginTop: 6 },
  escalationBox: { marginTop: 12, gap: 8 },
  contactRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  contactPhone: { color: '#6d6d72' },
  escalateButton: { backgroundColor: '#FF1744', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  escalateText: { color: '#fff', fontWeight: '600' },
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
  footerItem: { alignItems: 'center', gap: 4, flex: 1 },
  footerLabel: { fontSize: 12, color: '#6d6d72' },
  footerLabelEmergency: { color: '#FF1744', fontWeight: '600' },
});