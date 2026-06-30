import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, total } = useLocalSearchParams<{ cart?: string; total?: string }>();
  const cartValue = Array.isArray(cart) ? cart[0] : cart;
  const totalValue = Array.isArray(total) ? total[0] : total;

  return (
    <ThemedView style={styles.container}>
      <View style={styles.body}>
        <ThemedText type="title">Checkout</ThemedText>
        <ThemedText style={styles.description}>
          Review your order details and place it when you are ready.
        </ThemedText>

        <View style={styles.card}>
          <ThemedText type="subtitle">Order summary</ThemedText>
          <ThemedText style={styles.summaryText}>Items in basket: {cartValue ?? '0'}</ThemedText>
          <ThemedText style={styles.summaryText}>Order total: ${totalValue ?? '0.00'}</ThemedText>
        </View>

        <Pressable style={styles.primaryButton} onPress={() => router.push('/')}>
          <ThemedText type="subtitle" style={styles.primaryText}>
            Place order
          </ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  body: {
    flex: 1,
    padding: 24,
    gap: 20,
  },
  description: {
    color: '#4b5654',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#ebf2f0',
    borderRadius: 20,
    padding: 20,
    gap: 12,
  },
  summaryText: {
    color: '#374151',
    lineHeight: 22,
  },
  primaryButton: {
    marginTop: 12,
    backgroundColor: '#004D40',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: {
    color: '#fff',
  },
});
