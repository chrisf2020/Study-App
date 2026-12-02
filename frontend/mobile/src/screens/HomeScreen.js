import { StyleSheet,Pressable, Text, View } from 'react-native';
import { Card } from '../components/UI';
import { ActionButton, Pill  } from '../components/Fields';
import { colors, spacing ,fonts,shared,fontSizes,radii} from '../theme';
import {useState,useEffect }from 'react';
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
export default function HomeScreen({setAction}) {
  const [expanded, setExpanded]=useState(null);
  const [selected,setSelected]=useState({});
  const [finding, setFinding] = useState(false);
  useEffect(()=>{
    setAction({
      label: 'Find Group',
      icon: 'edit-2',
      onPress:()=> setFinding(true),
    });
    return () => setAction(null);
  },[setAction]);
  return (
    <View style={shared.page}>
      <Text style={shared.heading}>Your Study Preferences:</Text>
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
              <View style = {shared.pillRow}>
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
    </View>
  );
}

// Page and row styles keep the preference list compact
const styles = StyleSheet.create({
  preferences: {
    backgroundColor: '#FFFDF7',
    borderColor: 'transparent',
    borderRadius: radii.md,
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
    fontSize: fontSizes.body,
    textAlign: 'center',
    width: 30,
  },
  preferenceLabel: {
    color: colors.ink,
    flex: 1,
    fontSize: fontSizes.small,
    fontFamily: fonts.regular,
  },
  editLabel: {
    color: '#504B43',
    fontSize: fontSizes.caption,
    fontFamily: fonts.regular,
  },
  chevron: {
    color: '#504B43',
    fontSize: fontSizes.heading,
    marginLeft: 8,
  },
  chevronOpen: {
    transform: [{ rotate: '90deg' }],
  },
});
