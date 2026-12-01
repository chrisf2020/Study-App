import { StyleSheet,Pressable, Text, View } from 'react-native';
import { Card } from '../components/UI';
import { ActionButton, Pill  } from '../components/Fields';
import { colors, spacing } from '../theme';
import {useState}from 'react';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

// Study preference rows shown on the home screen; icons and labels are static data.
const preferences = [
  { icon: '▦', label: 'Schedule',options:['Morning','AfterNoon', 'Night', "Doesn't Matter"] },
  { icon: '⌖', label: 'Location' ,options:['On Campus','Off Campus', 'Online', "Doesn't Matter"]},
  { icon: '☻', label: 'Social Level' ,options:['Quiet','Music', 'Chatty', "Doesn't Matter"]},
  { icon: '✎', label: 'Learning Style',options:['Writing/Reading','Visual', 'Auditorial', "Doesn't Matter"] },
  { icon: '▣', label: 'Major',options:['Same Major','Similar Major', "Doesn't Matter"] },
  { icon: '✿', label: 'Skills',options:['Code','Art', "Doesn't Matter"] },
];

// Main landing screen: summarizes study preferences and offers a placeholder
// group-search action.
export default function HomeScreen() {
  const [expanded, setExpanded]=useState(null);
  const [selected,setSelected]=useState({});
  return (
    <View style={styles.page}>
      <Text style={styles.heading}>Your Study Preferences:</Text>
      {/* A reusable card contains one aligned icon, label, and edit affordance per preference. */}
      <Card style={styles.preferences}>
        {preferences.map((preference) => {
          const isOpen = expanded === preference.label;
          return (
          <View key={preference.label}>
            <Pressable
              accesibilityRole = "button"
              accesibilityState={{expanded:isOpen}}
              onPress={()=> setExpanded(isOpen ? null : preference.label)}
              style= {styles.preferenceRow}
            >
              <Text style={styles.preferenceIcon}>{preference.icon}</Text>
              <Text style={styles.preferenceLabel}>{preference.label}</Text>
              <Text style={styles.editLabel}>View/Edit</Text>
              <Text style={styles.chevron}>›</Text>

            </Pressable>
            {isOpen && (
              <View style = {styles.pillRow}>
                {preference.options.map((option)=>(
                  <Pill
                    key = {option}
                    label = {option}
                    selected = {selected[preference.label]===option}
                    onPress = {()=>
                        setSelected((current)=>({...current,[preference.label]:option}))
                    }
                    />
                ))}
              </View>
            )}
          </View>
        );})}
      </Card>
      <ActionButton label="Find a Group" onPress={() => {}} style={styles.findButton} icon = {<FontAwesome5 name="search" size={18} color="black" />} />
    </View>
  );
}

// Page and row styles keep the preference list compact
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

  pillRow: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 8,
  paddingBottom: spacing.md,
  paddingHorizontal: spacing.md,
},
chevronOpen: {
  transform: [{ rotate: '90deg' }],
},
});
