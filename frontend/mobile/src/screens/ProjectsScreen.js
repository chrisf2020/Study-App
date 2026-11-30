import { StyleSheet, Text, View } from 'react-native';
import { ActionButton, Card } from '../components/UI';
import { colors, spacing } from '../theme';

// Static example projects used to demonstrate the card layout.
const projects = [
  { title: 'Interview Project', subtitle: 'Looking for Student Workers' },
  { title: 'Short Film', subtitle: 'Actors Needed!' },
  { title: 'Photography Shoot', subtitle: 'Looking for Models' },
  { title: 'Coding Project', subtitle: 'Needs Survey Respondents' },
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
export default function ProjectsScreen() {
  return (
    <View style={styles.page}>
      {/* Each card pairs an initials badge and project copy with decoration. */}
      <View style={styles.projectList}>
        {projects.map((project) => (
          <Card key={project.title} style={styles.projectCard}>
            <View style={styles.projectAvatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <View style={styles.projectCopy}>
              <Text style={styles.projectTitle}>{project.title}</Text>
              <Text style={styles.projectSubtitle}>{project.subtitle}</Text>
            </View>
            <Honeycomb />
          </Card>
        ))}
      </View>
      {/* Project creation is not connected to a form or backend yet. */}
      <ActionButton label="⊕  Create a Project" onPress={() => {}} style={styles.createButton} />
    </View>
  );
}

// Cards use a warm yellow surface and clip the positioned honeycomb panel at
// their right edge; the create action is centered beneath the list.
const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  projectList: {
    gap: 12,
    marginTop: spacing.sm,
  },
  projectCard: {
    alignItems: 'center',
    backgroundColor: '#FFE7A0',
    borderColor: '#E8D282',
    borderRadius: 9,
    flexDirection: 'row',
    minHeight: 66,
    overflow: 'hidden',
    padding: 9,
    position: 'relative',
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
    color: '#533A00',
    fontSize: 12,
    fontWeight: '800',
  },
  projectCopy: {
    flex: 1,
    zIndex: 1,
  },
  projectTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  projectSubtitle: {
    color: '#574B31',
    fontSize: 9,
    marginTop: 3,
  },
  honeycomb: {
    alignContent: 'center',
    backgroundColor: '#F5AF00',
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
  createButton: {
    alignSelf: 'center',
    borderRadius: 10,
    fontSize: 14,
    marginTop: 21,
    minWidth: 195,
    paddingVertical: 15,
  },
});
