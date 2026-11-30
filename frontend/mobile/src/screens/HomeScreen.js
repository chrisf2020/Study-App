import { StyleSheet, Text, View } from 'react-native';
import { ActionButton, Card } from '../components/UI';
import { colors, spacing } from '../theme';

// Study preference rows shown on the home screen; icons and labels are static data.
const preferences = [
  { icon: '▦', label: 'Schedule' },
  { icon: '⌖', label: 'Location' },
  { icon: '☻', label: 'Social Level' },
  { icon: '✎', label: 'Learning Style' },
  { icon: '▣', label: 'Major' },
  { icon: '✿', label: 'Skills' },
];

// Main landing screen: summarizes study preferences and offers a placeholder
// group-search action.
export default function HomeScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.heading}>Your Study Preferences:</Text>
      {/* A reusable card contains one aligned icon, label, and edit affordance per preference. */}
      <Card style={styles.preferences}>
        {preferences.map((preference) => (
          <View key={preference.label} style={styles.preferenceRow}>
            <Text style={styles.preferenceIcon}>{preference.icon}</Text>
            <Text style={styles.preferenceLabel}>{preference.label}</Text>
            <Text style={styles.editLabel}>View/Edit</Text>
            <Text style={styles.chevron}>›</Text>
          </View>
        ))}
      </Card>
      {/* Group discovery is not wired to a search flow yet. */}
      <ActionButton label="⌕  Find a Group" onPress={() => {}} style={styles.findButton} />
    </View>
  );
}

// Page and row styles keep the preference list compact; the themed button is
// centered below it as the primary action.
const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  heading: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  preferences: {
    backgroundColor: '#FFFDF7',
    borderColor: 'transparent',
    borderRadius: 12,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
  },
  preferenceRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 40,
  },
  preferenceIcon: {
    color: '#4C473D',
    fontSize: 14,
    textAlign: 'center',
    width: 30,
  },
  preferenceLabel: {
    color: colors.ink,
    flex: 1,
    fontSize: 12,
  },
  editLabel: {
    color: '#504B43',
    fontSize: 9,
  },
  chevron: {
    color: '#504B43',
    fontSize: 16,
    marginLeft: 8,
  },
  findButton: {
    alignSelf: 'center',
    borderRadius: 10,
    fontSize: 15,
    marginTop: 26,
    minWidth: 195,
    paddingVertical: 16,
  },
});
