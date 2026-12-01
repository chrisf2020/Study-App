import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/UI';
import { colors, spacing } from '../theme';

// Local sample feed content. This screen does not fetch or persist posts yet.
const posts = [
  {
    title: 'Header',
    subtitle: 'Subhead',
    body: 'I am John Doe looking for a group to collab with me on our CPSC 354 project!',
  },
  {
    title: 'Looking for study partners',
    subtitle: 'Biology 101',
    body: 'Anyone interested in reviewing this week’s notes together?',
  },
];

// Discussion feed with a selected sort-control appearance and sample post cards.
export default function DiscussionScreen() {
  const [sort, setSort] = useState('Most Recent');

  return (
    <View style={styles.page}>
      {/* Reserved top action area currently shows a decorative search mark. */}
      <View style={styles.topActions}>
        <Text style={styles.searchIcon}>⌕</Text>
      </View>
      {/* Selecting an option updates its visual state; it does not reorder posts. */}
      <View style={styles.sortRow}>
        {['Most Recent', 'Most Relevant'].map((option) => (
          <Pressable
            accessibilityRole="button"
            key={option}
            onPress={() => setSort(option)}
            style={[styles.sortButton, sort === option ? styles.sortButtonSelected : null]}
          >
            <Text style={styles.sortText}>{option}</Text>
          </Pressable>
        ))}
      </View>
      {/* Each sample post shares one card layout; the first has a visual placeholder. */}
      {posts.map((post, index) => (
        <Card key={post.title} style={styles.post}>
          <View style={styles.postHeading}>
            <View>
              <Text style={styles.postTitle}>{post.title}</Text>
              <Text style={styles.postSubtitle}>{post.subtitle}</Text>
            </View>
            <Text style={styles.more}>⋮</Text>
          </View>
          {index === 0 ? (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imageShape}>⬟</Text>
              <View style={styles.imageShapes}>
                <Text style={styles.imageShape}>✿</Text>
                <Text style={styles.imageShape}>◆</Text>
              </View>
            </View>
          ) : null}
          <Text style={styles.label}>Title</Text>
          <Text style={styles.description}>{post.title}</Text>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.body}>{post.body}</Text>
          {/* Placeholder action for the future post interaction. */}
          <Text accessibilityRole="button" onPress={() => {}} style={styles.postLink}>Post</Text>
        </Card>
      ))}
    </View>
  );
}

// Styles create compact sort controls and warm post cards with readable heading,
// body copy, and a decorative image area.
const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  topActions: {
    alignItems: 'flex-end',
    height: 25,
    justifyContent: 'center',
  },
  searchIcon: {
    color: colors.ink,
    fontSize: 20,
  },
  sortRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  sortButton: {
    alignItems: 'center',
    backgroundColor: '#FFFDF7',
    borderRadius: 9,
    flex: 1,
    paddingVertical: 11,
  },
  sortButtonSelected: {
    backgroundColor: '#FFE7A0',
  },
  sortText: {
    color: colors.ink,
    fontSize: 10,
    fontWeight: '700',
  },
  post: {
    backgroundColor: '#FFE7A0',
    borderColor: '#E8D282',
    borderRadius: 10,
    marginBottom: spacing.md,
    overflow: 'hidden',
    padding: 0,
  },
  postHeading: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  postTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  postSubtitle: {
    color: '#65542F',
    fontSize: 9,
    marginTop: 3,
  },
  more: {
    color: '#7A4A00',
    fontSize: 19,
  },
  imagePlaceholder: {
    alignItems: 'center',
    backgroundColor: '#F5AD00',
    height: 150,
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  imageShape: {
    color: '#FFD44E',
    fontSize: 40,
  },
  imageShapes: {
    flexDirection: 'row',
    gap: 8,
  },
  label: {
    color: '#C77A00',
    fontSize: 10,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
  },
  description: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: '600',
    marginHorizontal: spacing.md,
    marginTop: 3,
  },
  body: {
    color: colors.ink,
    fontSize: 10,
    lineHeight: 15,
    marginHorizontal: spacing.md,
    marginTop: 4,
  },
  postLink: {
    alignSelf: 'flex-end',
    color: colors.ink,
    fontSize: 10,
    fontWeight: '700',
    margin: spacing.md,
  },
});
