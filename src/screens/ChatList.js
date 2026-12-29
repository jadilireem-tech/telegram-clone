import { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../ui';
import { chats, groups, messages } from '../data';
import { C } from '../theme';

// مكوّن قابل لإعادة الاستخدام (بينفع تشرحه بالفيديو)
function ChatRow({ chat, onPress }) {
  return (
    <Pressable style={s.row} onPress={onPress} android_ripple={{ color: C.line }}>
      <Avatar item={chat} size={54} />
      <View style={s.body}>
        <View style={s.line}>
          <Text style={s.name}>{chat.name} {chat.muted && <Ionicons name="volume-mute" size={14} color={C.grey} />}</Text>
          <Text style={s.grey}>{chat.time}</Text>
        </View>
        <View style={s.line}>
          <Text style={s.grey} numberOfLines={1}>{chat.last || messages[chat.id]?.at(-1)?.text}</Text>
          {chat.unread ? <Text style={s.badge}>{chat.unread}</Text> : chat.pinned && <Ionicons name="pin" size={16} color={C.grey} />}
        </View>
      </View>
    </Pressable>
  );
}

export default function ChatList({ navigation }) {
  const [, setTick] = useState(0);
  const [filter, setFilter] = useState('الكل');
  const filters = {
    'الكل': () => true,
    'غير المقروء': (c) => c.unread > 0,
    'المجموعات': (c) => groups.some((g) => g.id === c.id),
  };
  useEffect(() => navigation.addListener('focus', () => setTick((n) => n + 1)), [navigation]);
  useEffect(() => navigation.setOptions({
    headerRight: () => (
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Pressable onPress={() => navigation.navigate('Search')}><Ionicons name="search" size={22} color="#fff" /></Pressable>
        <Pressable onPress={() => navigation.navigate('Contacts')}><Ionicons name="people" size={22} color="#fff" /></Pressable>
        <Pressable onPress={() => navigation.navigate('Settings')}><Ionicons name="settings" size={22} color="#fff" /></Pressable>
      </View>
    ),
  }), [navigation]);
  const open = (c) => (c.unread = 0) || c.id === '3' ? navigation.navigate('Channel') : navigation.navigate('Chat', { id: c.id });
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ flexDirection: 'row', gap: 8, padding: 10 }}>
        {Object.keys(filters).map((name) => (
          <Pressable key={name} onPress={() => setFilter(name)} style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, backgroundColor: filter === name ? C.blue : '#F1EEE6' }}>
            <Text style={{ color: filter === name ? '#fff' : C.text, fontWeight: '600' }}>{name}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList data={chats.filter(filters[filter])} keyExtractor={(c) => c.id} renderItem={({ item }) => <ChatRow chat={item} onPress={() => open(item)} />} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingTop: 8, paddingBottom: 44, borderTopWidth: 1, borderColor: C.line }}>
        {[['chatbubbles', 'المحادثات', null], ['play-circle', 'المقاطع', 'Reels'], ['settings', 'الإعدادات', 'Settings']].map(([icon, label, to]) => (
          <Pressable key={label} style={{ alignItems: 'center' }} onPress={() => to && navigation.navigate(to)}>
            <Ionicons name={icon} size={24} color={to ? C.grey : C.blue} />
            <Text style={{ color: to ? C.grey : C.blue, fontSize: 12 }}>{label}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={s.fab} onPress={() => navigation.navigate('NewMessage')}><Ionicons name="pencil" size={24} color="#fff" /></Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', paddingLeft: 12, alignItems: 'center' },
  avatar: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' },
  letter: { color: '#fff', fontSize: 22, fontWeight: '600' },
  body: { flex: 1, marginLeft: 12, paddingVertical: 12, paddingRight: 12, borderBottomWidth: 1, borderColor: C.line },
  line: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 2 },
  name: { fontSize: 16, fontWeight: '600', color: C.text },
  grey: { color: C.grey, fontSize: 14 },
  badge: { backgroundColor: C.blue, color: '#fff', borderRadius: 11, minWidth: 22, textAlign: 'center', paddingHorizontal: 6, lineHeight: 22 },
  fab: { position: 'absolute', right: 20, bottom: 120, width: 56, height: 56, borderRadius: 28, backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center' },
});
