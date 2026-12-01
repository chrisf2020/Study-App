import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ActionButton, Field  } from '../components/Fields';
import { colors, spacing } from '../theme';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

// Field metadata drives the form labels, placeholders, and password masking.
const fields = [
  { label: 'Username', key: 'username', placeholder: 'Choose a username' },
  { label: 'Email (must be @live.kutztown.edu)', key: 'email', placeholder: 'you@live.kutztown.edu' },
  { label: 'Password', key: 'password', placeholder: 'Create a password', secure: true },
  { label: 'Confirm Password', key: 'confirmPassword', placeholder: 'Confirm your password', secure: true },
];

// Demo sign-up form. Input values are stored locally; validation and persistence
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
        <Text style={styles.title}>Sign Up for Hive Up
          <MaterialCommunityIcons name="bee" size={24} color={colors.ink} />
        </Text>
        {/* Generate each labeled input from the field configuration above. */}
        {fields.map((field) => (
          <Field label = {field.label} placeholder = {field.placeholder} 
              key={field.key}
              autoCapitalize="none"
              onChangeText={(value) =>
              setValues((current) => ({ ...current, [field.key]: value }))
              }
              secureTextEntry={field.secure}
              value={values[field.key]}
          />
        ))}
        {/* Submit and back actions delegate navigation to the parent app. */}
        <ActionButton label="Create an Account" onPress={onCreateAccount} style={styles.button} />
        <ActionButton label="Back to Login" onPress={onBackToLogin} style={styles.button} />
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
  button: {
    alignSelf: 'flex-end',
    borderRadius: 18,
    fontSize: 10,
    marginTop: spacing.sm,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
});
