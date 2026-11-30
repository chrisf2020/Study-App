import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../components/UI';
import { colors, spacing } from '../theme';

// Sign-in form for the demo. Credentials stay in local state and are not sent
// to an authentication service; callbacks let App.js control the next screen.
export default function LoginScreen({ onLogin, onCreateAccount }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    // Scrollable form remains usable when the on-screen keyboard reduces space.
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <View style={styles.form}>
        <Text style={styles.title}>Login to Hive Up</Text>
        {/* Controlled inputs reflect local state; password text is masked. */}
        <Text style={styles.label}>Username</Text>
        <TextInput
          autoCapitalize="none"
          onChangeText={setUsername}
          placeholder="Enter your username"
          placeholderTextColor="#A29573"
          style={styles.input}
          value={username}
        />
        <Text style={styles.label}>Password</Text>
        <TextInput
          onChangeText={setPassword}
          placeholder="Enter your password"
          placeholderTextColor="#A29573"
          secureTextEntry
          style={styles.input}
          value={password}
        />
        {/* Recovery is currently a label; the two buttons call parent navigation callbacks. */}
        <Text accessibilityRole="button" style={styles.forgot}>Forgot Password?</Text>
        <ActionButton label="☻  Login" onPress={onLogin} style={styles.loginButton} />
        <ActionButton
          label="☻  Create an Account"
          onPress={onCreateAccount}
          secondary
          style={styles.createButton}
        />
      </View>
    </ScrollView>
  );
}

// Styling centers a bounded form on a warm background and separates the fields,
// recovery label, and right-aligned primary/secondary actions.
const styles = StyleSheet.create({
  page: {
    alignItems: 'center',
    backgroundColor: '#FCE9A8',
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  form: {
    maxWidth: 410,
    width: '100%',
  },
  title: {
    color: '#17140D',
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 29,
    textAlign: 'center',
  },
  label: {
    color: '#776A4A',
    fontSize: 10,
    marginBottom: 3,
    marginLeft: 2,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8D9A8',
    borderRadius: 3,
    borderWidth: 1,
    color: colors.ink,
    fontSize: 14,
    marginBottom: 8,
    minHeight: 40,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  forgot: {
    color: '#2476A5',
    fontSize: 10,
    marginBottom: 13,
    marginLeft: 2,
    textDecorationLine: 'underline',
  },
  loginButton: {
    alignSelf: 'flex-end',
    borderRadius: 18,
    fontSize: 10,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  createButton: {
    alignSelf: 'flex-end',
    borderRadius: 18,
    fontSize: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
});
