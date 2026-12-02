import {  StyleSheet, Pressable, Text , TextInput, View} from 'react-native';
import { colors, spacing,fonts,shared,radii,fontSizes  } from '../theme';
import { useState } from 'react';
import Feather from '@expo/vector-icons/Feather';
export function Field({label, ...props}){
    const [focused, setFocused] = useState(false);
    return(
        <>
            <Text style={[styles.fieldLabel, focused && styles.fieldLabelFocused]}>{label}</Text>
            <TextInput 
                placeholderTextColor={colors.placeholder} 
                style={[styles.input, focused && styles.inputFocused]}
                {...props}
                //after props so these overwrite any passed
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
            />
        </>
    );
}

export function ActionButton({label,icon,onPress,secondary=false,
                                disabled=false,style,...props}){
    return(
        <Pressable
            accessibilityRole = "button"
            accessibilityState={{disabled}}
            disabled={disabled}
            onPress = {onPress}
            style={({ pressed }) => [ 
                styles.actionButton,
                secondary && styles.secondaryButton,
                pressed && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
            {...props}
        >
            {icon}
            <Text style={[styles.buttonLabel, secondary && styles.secondaryLabel]}>{label}</Text>
        </Pressable>

    );
}

export function Pill({label, selected = false, onPress, icon,style, ...props}){
  return(
        <Pressable
            accessibilityRole = "button"
            accessibilityState={{selected}}
            onPress = {onPress}
            style={({ pressed }) => [ 
                styles.pill,
                selected && styles.pillSelected,
                pressed && styles.pressed,
                style,
            ]}
            {...props}
        >
            {icon}
             <Text style={[styles.pillLabel, selected && styles.pillLabelSelected]}>{label}</Text>
        </Pressable>

    );
}


export function Search({value, onChangeText, placeholder, ...props}){
  return(<View style={styles.searchBox}>
    <Feather name="search" size={18} color={colors.muted} />
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.muted}
      style={styles.searchInput}
      {...props}
    />
  </View>)
}


//STYLES
const styles = StyleSheet.create({
  // Field
    fieldLabel: {
      color: colors.inkMuted,
      fontFamily: fonts.regular,
      fontSize: 12,
      marginBottom: 3,
      marginLeft: 2,
    },
    input: {
      backgroundColor: colors.background,
      color: colors.inkMuted,
      fontFamily: fonts.regular,
      fontSize: 14,
      marginBottom: 10,
      minHeight: 40,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius:12,
      outlineStyle: 'none',
    },
    inputFocused: {
      backgroundColor: '#ffffff',
      color: colors.ink,
    },
    fieldLabelFocused: {
      color: colors.ink,
    },
  // ActionButton
    actionButton: {
      alignItems: 'center',
      backgroundColor: colors.primary,
      borderRadius: 11,
      flexDirection: 'row',
      gap: 8,
      justifyContent: 'center',
      overflow: 'hidden',
      paddingHorizontal: spacing.lg,
      paddingVertical: 11,
    },
    secondaryButton: {
      backgroundColor: colors.primaryLight,
    },
    buttonLabel: {
      color: colors.ink,
      fontSize: 14,
      fontFamily: fonts.bold,
    },
    secondaryLabel: {
      color: colors.ink, // change if the secondary text should differ
    },
    pressed: { opacity: 0.7 },
    disabled: { opacity: 0.5 },
  //pill
    pill: {
      backgroundColor: colors.primaryLight,
      borderRadius: 999,
      paddingHorizontal: 14,
      paddingVertical: 7,
    },
    pillSelected: {
      backgroundColor: colors.primary,
    },
    pillLabel: {
      color: colors.ink,
      fontFamily: fonts.regular,
      fontSize: 13,
    },
    pillLabelSelected: {
     fontFamily: fonts.bold,
    },
    //SEARCH
    searchBox: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: radii.md,
      flexDirection: 'row',
      gap: spacing.xs,
      marginBottom: spacing.sm,
      paddingHorizontal: spacing.sm,
    },
    searchInput: {
      color: colors.ink,
      flex: 1,
      fontFamily: fonts.regular,
      fontSize: fontSizes.body,
      minHeight: 40,
      outlineStyle: 'none',
    },
});