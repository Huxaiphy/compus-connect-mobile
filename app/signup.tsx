import { Link } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SignupScreen() {
  const [firstName, setFirstName] = useState('');
  const [surName, setSurName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSignup() {
    setError('');
    setMessage('');

    if (!firstName.trim() || !surName.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, surName, email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data?.message || 'Registration failed.');
      } else {
        setMessage('Registration successful. You can now log in.');
        setFirstName('');
        setSurName('');
        setEmail('');
        setPassword('');
      }
    } catch (fetchError) {
      setError('Unable to reach server. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.body}>
        <ThemedText type="title">Sign Up</ThemedText>
        <ThemedText style={styles.description}>Create your student account to explore the marketplace.</ThemedText>

        <View style={styles.formCard}>
          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">First Name</ThemedText>
            <TextInput
              style={styles.input}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="First name"
              placeholderTextColor="#7b8a86"
              autoCapitalize="words"
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Surname</ThemedText>
            <TextInput
              style={styles.input}
              value={surName}
              onChangeText={setSurName}
              placeholder="Surname"
              placeholderTextColor="#7b8a86"
              autoCapitalize="words"
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Email</ThemedText>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Email address"
              placeholderTextColor="#7b8a86"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.field}>
            <ThemedText type="defaultSemiBold">Password</ThemedText>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Create password"
              placeholderTextColor="#7b8a86"
              secureTextEntry
            />
          </View>
        </View>

        {error ? <ThemedText style={styles.errorText}>{error}</ThemedText> : null}
        {message ? <ThemedText style={styles.successText}>{message}</ThemedText> : null}

        <Pressable style={styles.primaryButton} onPress={handleSignup} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText type="subtitle" style={styles.primaryText}>
              Continue
            </ThemedText>
          )}
        </Pressable>

        <Link href="/" style={styles.linkButton}>
          <ThemedText>Back to marketplace</ThemedText>
        </Link>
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
  formCard: {
    gap: 16,
    padding: 20,
    backgroundColor: '#e8f5f2',
    borderRadius: 18,
  },
  field: {
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cfdbd8',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#fff',
    color: '#17332b',
  },
  primaryButton: {
    backgroundColor: '#004D40',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryText: {
    color: '#fff',
  },
  linkButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  errorText: {
    color: '#ff3b30',
  },
  successText: {
    color: '#004D40',
  },
});
