import { useState,useEffect  } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Card } from '../components/UI';
import { colors, spacing } from '../theme';

// Local example contacts used by the message list; no chat view is wired yet.
const conversations = [
  { initials: 'A', name: 'John Doe' },
  { initials: 'A', name: 'Jane Doe' },
  { initials: 'M', name: 'Maya Rivera' },
];

// Search filters the sample contact names as the user types, case-insensitively.
export default function MessagesScreen({setAction}) {
  const [search, setSearch] = useState('');
  const visibleConversations = conversations.filter((conversation) =>
    conversation.name.toLowerCase().includes(search.toLowerCase()),
  );
  const [composing, setComposing] = useState(false);

  useEffect(()=>{
    setAction({
      label: 'New Message',
      icon: 'plus-circle',
      onPress:()=> setComposing(true),
    });
    return () => setAction(null);
  },[setAction]);
  

  return (
    <View style={styles.page}>
      {/* Controlled search field updates the filter; the mark is decorative. */}
      <View style={styles.searchRow}>
        <TextInput
          onChangeText={setSearch}
          placeholder="Search Names"
          placeholderTextColor="#A29573"
          style={styles.searchInput}
          value={search}
        />
        <Text style={styles.searchIcon}>⌕</Text>
      </View>
      {/* Display matching contacts or a clear empty state inside one shared card. */}
      <Card style={styles.messageList}>
        {visibleConversations.map((conversation) => (
          <View key={conversation.name} style={styles.conversation}>
            {/* Initial badge and name identify the contact; honeycomb is decoration. */}
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{conversation.initials}</Text>
            </View>
            <Text style={styles.name}>{conversation.name}</Text>
            <View style={styles.honeycomb}>
              {Array.from({ length: 10 }, (_, index) => (
                <Text key={index} style={styles.hexagon}>⬡</Text>
              ))}
            </View>
          </View>
        ))}
        {visibleConversations.length === 0 ? (
          <Text style={styles.empty}>No buddies match that name.</Text>
        ) : null}
      </Card>
    </View>
  );
}

// Styles align the search field and contact rows, then use a clipped accent
// panel for the decorative honeycomb on each row.
const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  searchRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
    marginBottom: spacing.md,
  },
  searchInput: {
    backgroundColor: '#FFE7A0',
    borderRadius: 16,
    color: colors.ink,
    flex: 1,
    fontSize: 10,
    minHeight: 34,
    paddingHorizontal: spacing.md,
    textAlign: 'center',
  },
  searchIcon: {
    color: colors.ink,
    fontSize: 19,
  },
  messageList: {
    backgroundColor: '#F5F5F5',
    borderColor: 'transparent',
    borderRadius: 11,
    gap: 12,
    minHeight: 225,
    padding: spacing.md,
  },
  conversation: {
    alignItems: 'center',
    backgroundColor: '#FFE7A0',
    borderColor: '#E8D282',
    borderRadius: 9,
    borderWidth: 1,
    flexDirection: 'row',
    height: 58,
    overflow: 'hidden',
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 14,
    height: 28,
    justifyContent: 'center',
    marginHorizontal: 9,
    width: 28,
  },
  avatarText: {
    color: '#533A00',
    fontSize: 11,
    fontWeight: '800',
  },
  name: {
    color: colors.ink,
    flex: 1,
    fontSize: 11,
    fontWeight: '500',
  },
  honeycomb: {
    alignContent: 'center',
    backgroundColor: '#F5AD00',
    flexDirection: 'row',
    flexWrap: 'wrap',
    height: '100%',
    justifyContent: 'center',
    overflow: 'hidden',
    width: 78,
  },
  hexagon: {
    color: '#FFD768',
    fontSize: 22,
    height: 24,
    lineHeight: 25,
    marginHorizontal: -2,
    textAlign: 'center',
    width: 25,
  },
  empty: {
    color: colors.muted,
    fontSize: 12,
    padding: spacing.md,
    textAlign: 'center',
  },
});
