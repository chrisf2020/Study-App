import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';

// Shared page intro: optional eyebrow and description surround a required title,
// while accessory lets a screen place a control beside the copy.
export function PageHeading({ eyebrow, title, description, accessory }) {
  return (
    <View style={styles.heading}>
      <View style={styles.headingCopy}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
      </View>
      {accessory}
    </View>
  );
}

// Surface wrapper that combines the standard card appearance with caller styles.
export function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

// Small label badge. The tone selects paired background and text colors below.
export function Pill({ children, tone = 'purple' }) {
  return (
    <View style={[styles.pill, styles[`${tone}Pill`]]}>
      <Text style={[styles.pillText, styles[`${tone}PillText`]]}>{children}</Text>
    </View>
  );
}

// Initials in a themed circle; callers may override the default accent color.
export function Avatar({ initials, color = colors.primary }) {
  return (
    <View style={[styles.avatar, { backgroundColor: color }]}>
      <Text style={styles.avatarText}>{initials}</Text>
    </View>
  );
}

// Text-based button used throughout the demo; secondary selects the lighter variant.
export function ActionButton({ label, onPress, secondary = false, style }) {
  return (
    <Text
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.actionButton, secondary ? styles.secondaryButton : null, style]}
    >
      {label}
    </Text>
  );
}

// Layout and text styles shared by screens without creating another component.
export const uiStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spread: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  body: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  smallLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  sectionGap: {
    marginTop: spacing.lg,
  },
});

// Component-specific styling: heading hierarchy, card surfaces, badges, avatars,
// and action buttons all use the shared theme tokens where possible.
const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  headingCopy: {
    flex: 1,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.ink,
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  description: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 13,
    borderWidth: 1,
    padding: spacing.md,
  },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  purplePill: {
    backgroundColor: '#FFE7A0',
  },
  greenPill: {
    backgroundColor: '#F6E5B5',
  },
  orangePill: {
    backgroundColor: '#FFF0C9',
  },
  pillText: {
    fontSize: 10,
    fontWeight: '700',
  },
  purplePillText: {
    color: '#49380E',
  },
  greenPillText: {
    color: colors.green,
  },
  orangePillText: {
    color: colors.orange,
  },
  avatar: {
    alignItems: 'center',
    borderRadius: 18,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  avatarText: {
    color: '#553B00',
    fontSize: 11,
    fontWeight: '800',
  },
  actionButton: {
    backgroundColor: colors.primary,
    borderRadius: 11,
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
    overflow: 'hidden',
    paddingHorizontal: spacing.lg,
    paddingVertical: 11,
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: colors.primaryLight,
    color: colors.ink,
  },
});
