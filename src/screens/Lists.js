import { useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { chats, contacts, groups, messages } from '../data';
import { Row } from '../ui';
import { C } from '../theme';

const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name));
const Page = ({ children }) => <ScrollView style={{ flex: 1, backgroundColor: C.bg }} keyboardShouldPersistTaps="handled">{children}</ScrollView>;

export function Search({ navigation }) {
  const [q, setQ] = useState('');
  const t = q.trim().toLowerCase();
  const people = [...chats, ...contacts.filter((c) => !chats.some((x) => x.id === c.id))];
  const foundChats = t ? people.filter((c) => c.name.toLowerCase().includes(t)) : [];
  const foundMsgs = t ? [...contacts, ...groups].flatMap((c) => (messages[c.id] || []).filter((m) => m.text.toLowerCase().includes(t)).map((m) => ({ c, m }))) : [];
  const open = (c) => c.id === '3' ? navigation.navigate('Channel') : navigation.navigate('Chat', { id: c.id });
  return (
    <Page>
      <TextInput style={s.input} placeholder="بحث" autoFocus value={q} onChangeText={setQ} />
      <Text style={s.head}>المحادثات</Text>
      {foundChats.map((c) => <Row key={c.id} item={c} sub={c.username || c.last} onPress={() => open(c)} />)}
      <Text style={s.head}>الرسائل</Text>
      {foundMsgs.map(({ c, m }) => <Row key={m.id} item={c} sub={m.text} onPress={() => open(c)} />)}
    </Page>
  );
}

export function Contacts({ navigation }) {
  return (
    <Page>
      {sorted.map((c) => <Row key={c.id} item={c} sub={c.status} onPress={() => navigation.navigate('Chat', { id: c.id })} />)}
    </Page>
  );
}

export function NewMessage({ navigation }) {
  const Option = ({ icon, title, to }) => (
    <Pressable style={s.option} onPress={() => navigation.navigate(to)}>
      <Ionicons name={icon} size={24} color={C.grey} />
      <Text style={s.optionText}>{title}</Text>
    </Pressable>
  );
  return (
    <Page>
      <Option icon="people" title="مجموعة جديدة" to="SelectMembers" />
      <Option icon="megaphone" title="قناة جديدة" to="NewChannel" />
      <Text style={s.head}>جهات الاتصال</Text>
      {sorted.map((c) => <Row key={c.id} item={c} sub={c.status} onPress={() => navigation.replace('Chat', { id: c.id })} />)}
    </Page>
  );
}

const s = StyleSheet.create({
  input: { fontSize: 16, padding: 14, borderBottomWidth: 1, borderColor: C.line },
  head: { backgroundColor: '#F1F2F4', color: C.header, fontWeight: '600', padding: 8, paddingLeft: 12 },
  option: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  optionText: { fontSize: 16, marginLeft: 24, color: C.text },
});
