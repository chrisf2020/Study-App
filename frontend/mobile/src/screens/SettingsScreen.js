import { StyleSheet, Switch, Text, View } from 'react-native';
import { useState } from 'react';
import { Avatar, Card, PageHeading, uiStyles } from '../components/UI';
import { colors, spacing } from '../theme';

// Notification options are data-driven so each row uses the same layout.
const preferences = [
  { label: 'New messages', detail: 'Get notified when someone messages you', key: 'messages' },
  { label: 'Group activity', detail: 'Updates from your study groups', key: 'groups' },
  { label: 'Project updates', detail: 'News about projects you follow', key: 'projects' },
];

// Settings demo with a local profile display and locally controlled notification
// toggles. Profile/account rows are currently presentational.
export default function SettingsScreen() {
  const [enabled, setEnabled] = useState({
    messages: true,
    groups: true,
    projects: false,
  });

  return (
    <View>
      {/* Shared heading establishes the page title and short purpose statement. */}
      <PageHeading
        eyebrow="MAKE IT YOURS"
        title="Settings"
        description="Manage your profile and Hive Up preferences."
      />

      {/* Profile summary combines avatar, sample identity, and edit affordance. */}
      <Text style={styles.sectionTitle}>PROFILE</Text>
      <Card style={styles.profile}>
        <Avatar initials="JD" />
        <View style={styles.profileCopy}>
          <Text style={styles.name}>John Doe</Text>
          <Text style={uiStyles.smallLabel}>john.doe@live.kutztown.edu</Text>
          <Text style={styles.edit}>Edit profile</Text>
        </View>
        <Text style={styles.chevron}>›</Text>
      </Card>

      {/* Each switch updates only its matching key while preserving other values. */}
      <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
      <Card style={styles.preferences}>
        {preferences.map((preference, index) => (
          <View
            key={preference.key}
            style={[styles.preference, index < preferences.length - 1 ? styles.divider : null]}
          >
            <View style={styles.preferenceCopy}>
              <Text style={styles.preferenceName}>{preference.label}</Text>
              <Text style={styles.preferenceDetail}>{preference.detail}</Text>
            </View>
            <Switch
              onValueChange={(value) =>
                setEnabled((current) => ({ ...current, [preference.key]: value }))
              }
              trackColor={{ false: '#D9DBE4', true: '#C6C0FF' }}
              thumbColor={enabled[preference.key] ? colors.primary : '#FFFFFF'}
              value={enabled[preference.key]}
            />
          </View>
        ))}
      </Card>

      {/* Account links and version are visual scaffolding, not connected actions. */}
      <Text style={styles.sectionTitle}>ACCOUNT</Text>
      <Card style={styles.account}>
        <Text style={styles.accountItem}>Privacy and security</Text>
        <Text style={[styles.accountItem, styles.divider]}>Help and support</Text>
        <Text style={[styles.accountItem, styles.signOut]}>Sign out</Text>
      </Card>
      <Text style={styles.version}>HIVE UP · VERSION 1.0</Text>
    </View>
  );
}

// Section labels and cards establish hierarchy; preference rows align descriptive
// copy with switches, while dividers separate rows and account actions.
const styles = StyleSheet.create({
  sectionTitle: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  profile: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  profileCopy: {
    flex: 1,
    marginLeft: spacing.md,
  },
  name: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  edit: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 7,
  },
  chevron: {
    color: colors.muted,
    fontSize: 24,
  },
  preferences: {
    paddingVertical: 0,
  },
  preference: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: spacing.md,
  },
  preferenceCopy: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  preferenceName: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  preferenceDetail: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
  },
  divider: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
  },
  account: {
    paddingVertical: 0,
  },
  accountItem: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    color: colors.ink,
    fontSize: 13,
    fontWeight: '600',
    paddingVertical: spacing.md,
  },
  signOut: {
    borderBottomWidth: 0,
    color: '#C45261',
  },
  version: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
});
