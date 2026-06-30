import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const ITEMS = [
  {
    id: '1',
    title: 'Campus Hoodie',
    description: 'Cozy pullover for morning lectures and late-night study sessions.',
    price: 39.99,
  },
  {
    id: '2',
    title: 'Notebook Pack',
    description: 'Three-color notebook set for notes, sketching, and planning.',
    price: 14.99,
  },
  {
    id: '3',
    title: 'Reusable Water Bottle',
    description: 'Keeps drinks cold while you move across campus.',
    price: 24.5,
  },
  {
    id: '4',
    title: 'Wireless Earbuds',
    description: 'Noise-isolating earbuds for study sessions and music breaks.',
    price: 59.0,
  },
  {
    id: '5',
    title: 'Backpack Essentials Kit',
    description: 'Includes power bank, charging cable, and pen set.',
    price: 29.99,
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);

  const cartLabel = useMemo(() => `${cartCount}`, [cartCount]);

  function addToCart(price: number) {
    setCartCount((prev) => prev + 1);
    setCartTotal((prev) => prev + price);
  }

  function goToCheckout() {
    router.push(`/checkout?cart=${cartCount}&total=${cartTotal.toFixed(2)}`);
  }

  return (
    <ThemedView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <ThemedText type="title">Marketplace</ThemedText>
            <ThemedText style={styles.subtitle}>Browse trending campus essentials.</ThemedText>
          </View>
          <View style={styles.headerRight}>
            <Pressable style={styles.topButton} onPress={() => router.push('/login')}>
              <ThemedText type="defaultSemiBold">Login</ThemedText>
            </Pressable>
            <Pressable style={styles.topButton} onPress={() => router.push('/signup')}>
              <ThemedText type="defaultSemiBold">Sign Up</ThemedText>
            </Pressable>
            <View style={styles.cartBadge}>
              <MaterialIcons name="shopping-cart" size={18} color="#fff" />
              <ThemedText type="defaultSemiBold" style={styles.cartCount}>
                {cartLabel}
              </ThemedText>
            </View>
          </View>
        </View>

        {ITEMS.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <ThemedText type="subtitle">{item.title}</ThemedText>
              <ThemedText type="defaultSemiBold">${item.price.toFixed(2)}</ThemedText>
            </View>
            <ThemedText style={styles.cardDescription}>{item.description}</ThemedText>
            <Pressable style={styles.addButton} onPress={() => addToCart(item.price)}>
              <MaterialIcons name="add-shopping-cart" size={18} color="#fff" />
              <ThemedText type="defaultSemiBold" style={styles.addButtonText}>
                Add to cart
              </ThemedText>
            </Pressable>
          </View>
        ))}

        <Pressable
          style={[styles.checkoutButton, cartCount === 0 && styles.checkoutButtonDisabled]}
          onPress={goToCheckout}
          disabled={cartCount === 0}>
          <ThemedText type="subtitle" style={styles.checkoutText}>
            {cartCount === 0 ? 'Add items to checkout' : 'Go to checkout'}
          </ThemedText>
        </Pressable>

        <View style={styles.footer}>
          <View style={styles.footerItem}>
            <MaterialIcons name="storefront" size={24} color="#004D40" />
            <ThemedText style={[styles.footerLabel, styles.footerLabelActive]}>Marketplace</ThemedText>
          </View>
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
          <Pressable style={styles.footerItem} onPress={() => router.push('/emergency')}>
            <MaterialIcons name="warning" size={24} color="#FF1744" />
            <ThemedText style={[styles.footerLabel, styles.footerLabelEmergency]}>Emergency</ThemedText>
          </Pressable>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
    gap: 20,
  },
  header: {
    gap: 16,
  },
  headerLeft: {
    gap: 6,
  },
  headerRight: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
  },
  subtitle: {
    color: '#6d6d72',
  },
  topButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#E8F5F2',
  },
  cartBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#004D40',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  cartCount: {
    marginLeft: 6,
    color: '#fff',
  },
  card: {
    backgroundColor: '#ebf2f0',
    borderRadius: 20,
    padding: 18,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardDescription: {
    color: '#4f4f59',
    lineHeight: 22,
  },
  addButton: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#004D40',
    borderRadius: 14,
    paddingVertical: 12,
  },
  addButtonText: {
    color: '#fff',
  },
  checkoutButton: {
    marginTop: 10,
    backgroundColor: '#004D40',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  checkoutButtonDisabled: {
    backgroundColor: '#7fa79d',
  },
  checkoutText: {
    color: '#fff',
  },
  footer: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  footerItem: {
    alignItems: 'center',
    gap: 4,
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
