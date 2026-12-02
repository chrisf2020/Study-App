import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import AppShell from './src/components/AppShell';
import AccountCreationScreen from './src/screens/AccountCreationScreen';
import DiscussionScreen from './src/screens/DiscussionScreen';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import MessagesScreen from './src/screens/MessagesScreen';
import ProjectsScreen from './src/screens/ProjectsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import { colors } from './src/theme';
import {
  useFonts,
  Fredoka_400Regular,
  Fredoka_500Medium,
  Fredoka_700Bold,
} from '@expo-google-fonts/fredoka';

// Route names are shared with AppShell's tabs and select the component shown
// after login. Settings is reachable from the drawer rather than a bottom tab.

const screens = {
  Home: HomeScreen,
  Messages: MessagesScreen,
  Discussion: DiscussionScreen,
  Projects: ProjectsScreen,
  Settings: SettingsScreen,
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Fredoka_400Regular,
    Fredoka_500Medium,
    Fredoka_700Bold,
  });
  // Keep the demo's authentication flow and current destination at the app root
  // so the login, account-creation, and signed-in views can switch each other.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [activeScreen, setActiveScreen] = useState('Home');
  if (!fontsLoaded) return null;
  const Screen = screens[activeScreen];
  const floatingActions = {
    Projects: { label: 'Create', icon: 'plus-circle', onPress: () => {} },
    Discussion: { label: 'Post', icon: 'edit-2', onPress: () => {} },
    // Messages: { label: 'New', icon: 'send', onPress: () => {} },
  };

  // Child callbacks update app-level state so each screen can request navigation
  // without owning the overall flow.
  return (
    // The full-screen wrapper provides the app background; StatusBar controls
    // the native status-bar text appearance on supported platforms.
    <View style={styles.app}>
      <StatusBar style="dark" />
      {/* Signed-in users see the shell; signed-out users see sign-up when requested,
          otherwise the login form. */}
      {isLoggedIn ? (
        <AppShell
          activeScreen={activeScreen}
          onLogout={() => setIsLoggedIn(false)}
          onNavigate={setActiveScreen}
        >
          {/* The route component is rendered inside the shared shell's scroll area. */}
          <Screen />
        </AppShell>
      ) : isCreatingAccount ? (
        <AccountCreationScreen
          onBackToLogin={() => setIsCreatingAccount(false)}
          onCreateAccount={() => setIsLoggedIn(true)}
        />
      ) : (
        <LoginScreen
          onCreateAccount={() => setIsCreatingAccount(true)}
          onLogin={() => setIsLoggedIn(true)}
        />
      )}
    </View>
  );
}

// Expand to the available viewport and use the shared theme's page background.
const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
