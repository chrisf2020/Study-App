import { useState,useEffect  } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/UI';
import { ActionButton,Pill,Search  } from '../components/Fields';
import { colors, spacing,shared,radii,fonts,fontSizes } from '../theme';
import Feather from '@expo/vector-icons/Feather';


// Static example projects used to demonstrate the card layout.
const projects = [
  { title: 'Interview Project', subtitle: 'Looking for Volunters', 
    description:'Hosting Interview Workshop need volunteers to interview other students',
    avatar:'IP', pills: [], id:'1' },
  { title: 'Short Film', subtitle: 'Actors Needed!', 
    description:'Need actors for class project, expected to take 2 weeks',
    avatar:'SH', pills: ['In Person','Weekly'], id:'2'  },
  { title: 'Photography Shoot', subtitle: 'Looking for Models', 
    description:'',
    avatar:'PS', pills: ['In Person', '30 min'], id:'3'  },
  { title: 'Coding Project', subtitle: 'Needs Survey Respondents', 
    description:'Need student responses to google form for capstone project',
    avatar:'CP', pills: ['Quick','Online'], id:'4'  },
];

// Decorative, non-interactive hexagon pattern positioned within a project card.
function Honeycomb() {
  return (
    <View pointerEvents="none" style={styles.honeycomb}>
      {Array.from({ length: 12 }, (_, index) => (
        <Text key={index} style={styles.hexagon}>⬡</Text>
      ))}
    </View>
  );
}

// Project list and a placeholder action for creating a project.
export default function ProjectsScreen({setAction}) {
  const [query, setQuery] = useState('');
  const [create, setCreate] = useState(false);
  useEffect(()=>{
    setAction({
      label: 'Create',
      icon: 'plus-circle',
      onPress:()=> setCreate(true),
    });
    return () => setAction(null);
  },[setAction]); 
  
  const [expandedId, setExpandedId] = useState(null);
  const toggleProject = (id) => {
    setExpandedId((current) => (current === id ? null : id));
  };
  return (
    <View style={shared.page}>
      <Search value = {query} onChangeText={setQuery} placeholder = "Search projects"/>
      <View style={styles.projectList}>
        {projects.map((project) => (
          <Pressable
            key = {project.id}
            onPress={()=>toggleProject(project.id)}
            accessibilityRole="button"
            accessibilityState={{ expanded: expandedId === project.id }}
          >
          <Card style={styles.projectCard}>
            <View style = {styles.cardHeader}>
              <View style={styles.projectAvatar}>
                <Text style={styles.avatarText}>{project.avatar}</Text>
              </View>
              <View style={styles.projectCopy}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.projectSubtitle}>{project.subtitle}</Text>
              </View>
              <Honeycomb />
            </View>
            {expandedId === project.id &&(
              <View style = {styles.details}>
                {!!project.description && (
                  <Text style={styles.description}>{project.description}</Text>
                )}
                <View style = {styles.footer}>
                  <View style = {styles.pillRow}>
                    {project.pills.map((pill) => (
                      <Pill
                        key = {pill}
                        label = {pill}
                        style = {{backgroundColor: colors.background}}
                        />
                    ))}
                  </View>
                  <ActionButton
                    label="Respond"
                    icon={<Feather name="send" size={16} color="black" />}
                    onPress={() => {}}
                    style={[shared.button,{borderRadius:radii.sm,marginBottom:0,paddingVertical:10}]}
                  />
                </View>       
              </View>
            )}

          </Card>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  projectList: {
    gap: 12,
    marginTop: spacing.sm,
  },
  projectCard: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.border,
    borderRadius: 9,
    overflow: 'hidden',
    padding: 0,
  },
  cardHeader:{
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 66,
    padding: 9,
    position: 'relative',
    fontFamily: fonts.bold,
  },
  projectAvatar: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 15,
    height: 30,
    justifyContent: 'center',
    marginRight: 9,
    width: 30,
    zIndex: 1,
  },
  avatarText: {
    color: colors.onPrimary,
    fontSize: 12,
    fontWeight: '800',
    fontFamily: fonts.bold,
  },
  projectCopy: {
    flex: 1,
    zIndex: 1,
  },
  projectTitle: { //shared.heading
    color: colors.ink,
    fontSize: 12,
    fontFamily: fonts.bold,
  },
  projectSubtitle: {
    color: colors.inkMuted,
    fontSize: 9,
    marginTop: 3,
    
  },
  honeycomb: {
    alignContent: 'center',
    backgroundColor: colors.primary,
    bottom: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'absolute',
    right: 0,
    top: 0,
    width: 78,
  },
  hexagon: {
    color: '#FFD768',
    fontSize: 23,
    height: 25,
    lineHeight: 26,
    marginHorizontal: -2,
    textAlign: 'center',
    width: 25,
  },
  createButton: { //shared.button
    alignSelf: 'center',
    borderRadius: 10,
    fontSize: 14,
    marginTop: 21,
    minWidth: 195,
    paddingVertical: 15,
  },
  details: {
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    paddingTop: spacing.xs,
  },
  description: {
    color: colors.inkMuted,
    fontFamily: fonts.regular,
    fontSize: fontSizes.body,
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  pillRow: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
});
