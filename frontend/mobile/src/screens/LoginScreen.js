import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { ActionButton, Field  } from '../components/Fields';
import { colors,shared } from '../theme';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';


export default function LoginScreen({ onLogin, onCreateAccount }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    // Scrollable form remains usable when the on-screen keyboard reduces space.
    <ScrollView contentContainerStyle={shared.authPage} keyboardShouldPersistTaps="handled">
      <View style={shared.authForm}>
        <Text style={shared.title}>Login to Hive Up
          <MaterialCommunityIcons name="bee" size={24} color={colors.ink} />
        </Text>
        
        {/* Controlled inputs reflect local state; password text is masked. */}

        <Field label = "Username" placeholder="Enter your username" 
              onChangeText={setUsername} autoCapitalize="none" value={username}/>
        <Field label = "Password" placeholder="Enter your password" onChangeText={setPassword} 
                autoCapitalize="none" value={password} secureTextEntry/>

        {/* TEMPORARLY GOES TO LOGIN INSTEAD OF RECOVERY */}
        <Text accessibilityRole="link" onPress={onLogin} style={shared.link}>Forgot Password?</Text>
        <ActionButton label="Login" onPress={onLogin} style={shared.button} 
            icon = {<AntDesign name="smile" size={18} color="black" />} />
        <ActionButton 
          label="Create an Account"
          onPress={onCreateAccount}
          style={shared.button}
        />
      </View>
    </ScrollView>
  );
}
