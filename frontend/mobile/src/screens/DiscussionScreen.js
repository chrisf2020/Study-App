import { useState,useEffect } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Card } from '../components/UI';
import { ActionButton, Pill } from '../components/Fields';
import { colors, spacing, shared, radii, fonts, fontSizes } from '../theme';

// Local sample feed content. This screen does not fetch or persist posts yet.
const posts = [
  {
    id: '1',
    title: 'Looking for a CPSC 354 group',
    subtitle: 'John Doe · CPSC 354',
    body: 'Looking for a group to collab with me on our CPSC 354 project!',
    likes: 4,
    comments: 2,
  },
  {
    id: '2',
    title: 'Looking for study partners',
    subtitle: 'Jane Smith · Biology 101',
    body: 'Anyone interested in reviewing this week’s notes together?',
    likes: 7,
    comments: 5,
  },
];

// Discussion feed with a selected sort-control appearance and sample post cards.
export default function DiscussionScreen({setAction}) {
  const [sort, setSort] = useState('Most Recent');
  const [query, setQuery] = useState('');
  const [likedIds, setLikedIds] = useState([]);
  const [composing, setComposing] = useState(false);

  useEffect(()=>{
    setAction({
      label: 'Post',
      icon: 'edit-2',
      onPress:()=> setComposing(true),
    });
    return () => setAction(null);
  },[setAction]);
  
  const toggleLike = (id) => {
    setLikedIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  };
  const visiblePosts = posts.filter((post) =>
    `${post.title} ${post.subtitle} ${post.body}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <View style={styles.page}>
      {/* Reserved top action area currently shows a decorative search mark. */}
      <View style={styles.searchBox}>
        <Feather name="search" size={18} color={colors.muted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search discussions"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
      </View>




      {/* Selecting an option updates its visual state; it does not reorder posts. */}
      <View style={styles.sortRow}>
        {['Most Recent', 'Most Relevant'].map((option) => (
          <Pill
            key={option}
            label={option}
            selected ={sort===option}
            onPress={() => setSort(option)}
            style={{ alignSelf: 'flex-start' }}
            // style={[styles.sortButton, sort === option ? styles.sortButtonSelected : null]}
          />
        ))}
      </View>





      {/* Each sample post shares one card layout; the first has a visual placeholder. */}
      <View style = {styles.postList}>

      {visiblePosts.map((post, index) => {
        const liked = likedIds.includes(post.id);
        return (
        <Card key={post.id} style={styles.post}>
          <View style={styles.postHeading}>
            <View style={styles.postCopy}>
              <Text style={styles.postTitle}>{post.title}</Text>
              <Text style={styles.postSubtitle}>{post.subtitle}</Text>
            </View>
            <Feather name="more-vertical" size={18} color={colors.inkMuted} />
          </View>
          {post.hasImage && (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imageShape}>⬟</Text>
              <View style={styles.imageShapes}>
                <Text style={styles.imageShape}>✿</Text>
                <Text style={styles.imageShape}>◆</Text>
              </View>
            </View>
          )}

          <Text style={styles.body}>{post.body}</Text>
          <View style = {styles.actions}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{selected:liked}}
              onPress={() => toggleLike(post.id)}
              style={styles.actionItem}
            >
              <Ionicons
                name={liked ? 'heart' : 'heart-outline'}
                size={18}
                color={colors.ink}
              />
              <Text style={styles.actionText}>{post.likes + (liked ? 1 : 0)}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => {}}
              style={styles.actionItem}
            >
              <Feather name="message-circle" size={16} color={colors.ink} />
              <Text style={styles.actionText}>{post.comments}</Text>
            </Pressable>
            
          </View>
        </Card>
      )})}
    </View>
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
  postList: {
    gap: spacing.md,
    marginTop: spacing.md,
  },
  post: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.border,
    borderRadius: radii.sm,
    gap: spacing.xs,
    padding: spacing.md,
  },
  postHeading: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  postCopy: {
    flex: 1,
  },
  postTitle: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: fontSizes.body,
  },
  postSubtitle: {
    color: colors.inkMuted,
    fontFamily: fonts.regular,
    fontSize: fontSizes.caption,
    marginTop: 2,
  },
  imagePlaceholder: {
    backgroundColor: colors.primary,
    borderRadius: radii.sm,
    height: 150,
  },
  body: {
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  actionItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  actionText: {
    color: colors.ink,
    fontFamily: fonts.regular,
    fontSize: fontSizes.small,
  },
  sortRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.xs,
  },
});
