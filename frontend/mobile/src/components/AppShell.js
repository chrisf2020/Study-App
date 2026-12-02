import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, spacing,fonts } from '../theme';
import Feather from '@expo/vector-icons/Feather';
import { ActionButton } from './Fields';

// Bottom navigation configuration. Each name must match a route key in App.js.
const tabs = [
  { name: 'Home', label: 'Study Groups', mark: '♧' },
  { name: 'Projects', label: 'Projects', mark: '▣' },
  { name: 'Discussion', label: 'Discussion', mark: '▤' },
  { name: 'Messages', label: 'Messages', mark: '▱' },
];

// Drawer entries currently lead to Settings; their labels/icons are presentation.
const menuItems = [
  { label: 'Settings', mark: '⚙' },
  { label: 'Profile', mark: '●' },
  { label: 'Report an Issue', mark: '?' },
];

// Shared signed-in frame: header, scrolling screen content, bottom tabs, and drawer.
export default function AppShell({ activeScreen, onNavigate, onLogout, action, children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Change the selected route and close the drawer after choosing a destination.
  function navigateTo(screen) {
    onNavigate(screen);
    setMenuOpen(false);
  }

  return (
    // Outer centers the narrow app frame on wide screens; container owns the UI.
    <View style={styles.outer}>
      <View style={styles.container}>
        {/* Header contains the drawer toggle, brand, and placeholder profile badge. */}
        <View style={styles.topBar}>
          <Pressable
            accessibilityLabel="Open menu"
            accessibilityRole="button"
            onPress={() => setMenuOpen((isOpen) => !isOpen)}
            style={styles.menuButton}
          >
            <Text style={styles.menuIcon}>☰</Text>
          </Pressable>
          <Text style={styles.brandName}>Hive Up <Text style={styles.bee}>🐝</Text></Text>
          <View style={styles.profileBadge}>
            <Text style={styles.profileBadgeText}>JD</Text>
          </View>
        </View>

        <View style={styles.body}>
        {/* The current screen is scrollable between the fixed header and tab bar. */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={[styles.content, action && styles.contentWithAction]}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
           {action ? (
              <View pointerEvents="box-none" style={styles.fab}>
                <ActionButton
                  label={action.label}
                  icon={<Feather name={action.icon} size={16} color="black" />}
                  onPress={action.onPress}
                  style={{ paddingVertical: 12 }}
                />
              </View>
            ) : null}
        </View>
        
        {/* Tabs map to routes and visually mark the currently active screen. */}
        <View style={styles.navigation}>
          {tabs.map((tab) => {
            const selected = activeScreen === tab.name;
            return (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected }}
                key={tab.name}
                onPress={() => navigateTo(tab.name)}
                style={styles.navItem}
              >
                <View style={[styles.navIconWrap, selected ? styles.navIconSelected : null]}>
                  <Text style={[styles.navMark, selected ? styles.navTextSelected : null]}>
                    {tab.mark}
                  </Text>
                </View>
                <Text style={[styles.navLabel, selected ? styles.navTextSelected : null]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Drawer overlays the app; tapping its backdrop or a route closes it. */}
        {menuOpen ? (
          <View style={styles.drawerLayer}>
            <Pressable
              accessibilityLabel="Close menu"
              onPress={() => setMenuOpen(false)}
              style={styles.backdrop}
            />
            <View style={styles.drawer}>
              <Text style={styles.drawerGreeting}>Hive Up <Text style={styles.bee}>🐝</Text></Text>
              {menuItems.map((item) => (
                <Pressable
                  accessibilityRole="button"
                  key={item.label}
                  onPress={() => navigateTo('Settings')}
                  style={styles.drawerItem}
                >
                  <Text style={styles.drawerMark}>{item.mark}</Text>
                  <Text style={styles.drawerLabel}>{item.label}</Text>
                </Pressable>
              ))}
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
                style={[styles.drawerItem, styles.logoutItem]}
              >
                <Text style={styles.drawerMark}>↪</Text>
                <Text style={styles.drawerLabel}>Log Out</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
      </View>
      </View>
  );
}

// Styling groups define the centered app frame, header, navigation, and overlay
// drawer. Platform-specific spacing accounts for native safe areas vs. web.
const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    backgroundColor: '#F3EFE4',
    flex: 1,
  },
  container: {
    backgroundColor: colors.background,
    flex: 1,
    maxWidth: 480,
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
  },
  body: {
    flex: 1,
  },
  contentWithAction: {
    paddingBottom: 90,
  },
  fab: {
    bottom: spacing.md,
    elevation: 4,
    position: 'absolute',
    right: spacing.md,
    zIndex: 1,
  },
  topBar: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flexDirection: 'row',
    height: 58,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === 'web' ? 0 : 20,
  },
  menuButton: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: 42,
  },
  menuIcon: {
    color: colors.ink,
    fontSize: 20,
  },
  brandName: {
    color: colors.ink,
    fontSize: 16,
    fontFamily:fonts.bold,
  },
  bee: {
    fontSize: 14,
  },
  profileBadge: {
    alignItems: 'center',
    backgroundColor: '#F2EAF7',
    borderRadius: 16,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  profileBadgeText: {
    color: '#755B84',
    fontSize: 9,
    fontFamily:fonts.bold,
  },
  scroll: {
    flex: 1,
  },
  content: {
    minHeight: '100%',
    padding: spacing.md,
    paddingBottom: spacing.lg,
  },
  navigation: {
    backgroundColor: '#FFE79A',
    borderTopColor: '#F6D878',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: Platform.OS === 'web' ? 8 : 18,
    paddingHorizontal: 5,
    paddingTop: 6,
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  navIconWrap: {
    alignItems: 'center',
    borderRadius: 15,
    height: 27,
    justifyContent: 'center',
    width: 38,
  },
  navIconSelected: {
    backgroundColor: colors.primary,
  },
  navMark: {
    color: colors.ink,
    fontSize: 16,
    fontFamily:fonts.bold,
  },
  navLabel: {
    color: '#67552A',
    fontSize: 8,
    fontFamily:fonts.regular,
    marginTop: 2,
    textAlign: 'center',
  },
  navTextSelected: {
    color: colors.ink,
    fontFamily:fonts.bold,
  },
  drawerLayer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    zIndex: 2,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(48, 39, 24, 0.26)',
  },
  drawer: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFE7A0',
    borderBottomRightRadius: 20,
    borderTopRightRadius: 20,
    marginTop: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    width: 190,
  },
  drawerGreeting: {
    color: colors.ink,
    fontSize: 16,
    fontFamily:fonts.bold,
    marginBottom: spacing.sm,
  },
  drawerItem: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: 11,
  },
  drawerMark: {
    color: colors.ink,
    fontSize: 16,
    fontFamily:fonts.regular,
    textAlign: 'center',
    width: 26,
  },
  drawerLabel: {
    color: colors.ink,
    fontSize: 12,
    fontFamily:fonts.regular,
    marginLeft: 5,
  },
  logoutItem: {
    borderTopColor: '#F5D681',
    borderTopWidth: 1,
    marginTop: 4,
  },
});
