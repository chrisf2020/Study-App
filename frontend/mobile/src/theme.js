import { StyleSheet } from 'react-native';

// Shared palette tokens keep screens and reusable components visually consistent.
export const colors = {
  background: '#FFF9E9',
  surface: '#FFFFFF',
  ink: '#302718',
  inkMuted:'#594C35',
  muted: '#82785F',
  field:'#FFF9E9',
  primary: '#F5A900',
  primaryLight: '#FCE9A8',
  onPrimary: '#533A00',
  border: '#F0E2BE',
  link: '#2476A5',
  //idk about the bellow
  green: '#5D7E43',
  greenLight: '#EAF0DC',
  orange: '#C86A00',
  orangeLight: '#FFE1A0',
};
// Common spacing steps for margins and padding across the mobile UI.
export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
};
//fonts
export const fonts = {
  regular: 'Fredoka_400Regular',
  medium: 'Fredoka_500Medium',
  bold: 'Fredoka_700Bold',
};
export const fontSizes = { 
  caption: 10, 
  small: 12, 
  body: 14, 
  heading: 16, 
  title: 20 
};

export const radii = { 
  sm: 10, 
  md: 12, 
  pill: 999 
};

export const shared = StyleSheet.create({
  authPage: {
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  page: {
    flex: 1,
  },
  authForm: {
    maxWidth: 410,
    width: '100%',
  },
  title: {
    color: colors.ink,
    fontSize: fontSizes.title,
    fontFamily: fonts.bold,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  link: {
    color: colors.link,
    fontSize: fontSizes.caption,
    marginBottom: 13,
    marginLeft: 2,
    textDecorationLine: 'underline',
    fontFamily: fonts.regular,
  },
  button: {
    alignSelf: 'flex-end',
    borderRadius: radii.md,
    marginBottom: spacing.sm,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  heading:{
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: fontSizes.heading,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  pillRow: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8 
  },
});
