import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton } from '../components/UI';
import { colors, spacing } from '../theme';

// Field metadata drives the form labels, placeholders, and password masking.
const fields = [
  { label: 'Username', key: 'username', placeholder: 'Choose a username' },
  { label: 'Email (must be @live.kutztown.edu)', key: 'email', placeholder: 'you@live.kutztown.edu' },
  { label: 'Password', key: 'password', placeholder: 'Create a password', secure: true },
  { label: 'Confirm Password', key: 'confirmPassword', placeholder: 'Confirm your password', secure: true },
];

// Demo sign-up form. Input values are stored locally; validation and persistence
// are intentionally not connected yet, so the parent owns the submit transition.
export default function AccountCreationScreen({ onBackToLogin, onCreateAccount }) {
  const [values, setValues] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  return (
    // Scrollable centered page avoids clipping the form on short screens.
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <View style={styles.form}>
        <Text style={styles.title}>Sign Up for Hive Up</Text>
        {/* Generate each labeled input from the field configuration above. */}
        {fields.map((field) => (
          <View key={field.key}>
            <Text style={styles.label}>{field.label}</Text>
            <TextInput
              autoCapitalize="none"
              onChangeText={(value) =>
                setValues((current) => ({ ...current, [field.key]: value }))
              }
              placeholder={field.placeholder}
              placeholderTextColor="#A29573"
              secureTextEntry={field.secure}
              style={styles.input}
              value={values[field.key]}
            />
          </View>
        ))}
        {/* Submit and back actions delegate navigation to the parent app. */}
        <ActionButton label="☻  Create an Account" onPress={onCreateAccount} style={styles.button} />
        <Text accessibilityRole="button" onPress={onBackToLogin} style={styles.back}>
          Back to login
        </Text>
      </View>
    </ScrollView>
  );
}

// Styling centers a responsive form, gives fields a consistent input treatment,
// and distinguishes the primary submit action from the text-style back link.
const styles = StyleSheet.create({
  page: {
    alignItems: 'center',
    backgroundColor: '#FCE9A8',
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  form: {
    maxWidth: 410,
    width: '100%',
  },
  title: {
    color: '#17140D',
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 25,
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
    fontSize: 13,
    marginBottom: 8,
    minHeight: 40,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  button: {
    alignSelf: 'flex-end',
    borderRadius: 18,
    fontSize: 10,
    marginTop: spacing.sm,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  back: {
    color: '#2476A5',
    fontSize: 11,
    marginTop: spacing.md,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});
