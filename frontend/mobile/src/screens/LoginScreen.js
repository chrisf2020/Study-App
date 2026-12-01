import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ActionButton, Field  } from '../components/Fields';
import { colors, spacing } from '../theme';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';


// Sign-in form for the demo. Credentials stay in local state and are not sent
// to an authentication service; callbacks let App.js control the next screen.
export default function LoginScreen({ onLogin, onCreateAccount }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    // Scrollable form remains usable when the on-screen keyboard reduces space.
    <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
      <View style={styles.form}>
        <Text style={styles.title}>Login to Hive Up
          <MaterialCommunityIcons name="bee" size={24} color={colors.ink} />
        </Text>
        
        {/* Controlled inputs reflect local state; password text is masked. */}

        <Field label = "Username" placeholder="Enter your username" 
              onChangeText={setUsername} autoCapitalize="none" value={username}/>
        <Field label = "Password" placeholder="Enter your password" onChangeText={setPassword} 
                autoCapitalize="none" value={password} secureTextEntry/>

        {/* TEMPORARLY GOES TO LOGIN INSTEAD OF RECOVERY */}
        <Text accessibilityRole="link" onPress={onLogin} style={styles.forgot}>Forgot Password?</Text>
        <ActionButton label="Login" onPress={onLogin} style={styles.button} 
            icon = {<AntDesign name="smile" size={18} color="black" />} />
        <ActionButton 
          label="Create an Account"
          onPress={onCreateAccount}
          style={styles.button}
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
    color: colors.ink,
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 29,
    textAlign: 'center',
  },
  forgot: {
    color: '#2476A5',
    fontSize: 10,
    marginBottom: 13,
    marginLeft: 2,
    textDecorationLine: 'underline',
  },
  button: {
    alignSelf: 'flex-end',
    borderRadius: 18,
    fontSize: 10,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
});
