import { useState, useRef } from 'react';
import { View, Text, TextInput, FlatList, Pressable, Switch, KeyboardAvoidingView, ImageBackground, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHeaderHeight } from '@react-navigation/elements';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { contacts, groups, messages, appearance } from '../data';
import { Avatar } from '../ui';
import { C } from '../theme';

// فقاعة الرسالة: مكوّن قابل لإعادة الاستخدام
function Bubble({ msg }) {
  return (
    <View style={[s.bubble, msg.mine ? s.mine : s.theirs, msg.mine ? { backgroundColor: appearance.accent } : appearance.dark && { backgroundColor: '#182533' }]}>
      {msg.from && <Text style={{ color: msg.color, fontWeight: '600' }}>{msg.from}</Text>}
      <Text style={[s.text, { fontSize: appearance.size }, (appearance.dark || msg.mine) && { color: '#fff' }]}>{msg.text}</Text>
      <Text style={[s.time, msg.mine && { color: '#fff' }]}>{msg.time} {msg.mine && <Ionicons name="checkmark-done" size={14} color="#fff" />}</Text>
    </View>
  );
}

export function Chat({ navigation, route }) {
  const group = groups.find((g) => g.id === route.params.id);
  const isGroup = !!group;
  const person = isGroup ? group : contacts.find((c) => c.id === route.params.id);
  const [list, setList] = useState(messages[person.id] || []);
  const [text, setText] = useState('');
  const ref = useRef(null);
  const headerHeight = useHeaderHeight();
  const { bottom } = useSafeAreaInsets();

  const send = () => {
    if (!text.trim()) return;
    const time = new Date().toTimeString().slice(0, 5);
    const next = [...list, { id: String(Date.now()), text: text.trim(), time, mine: true }];
    messages[person.id] = next;
    setList(next);
    setText('');
  };

  return (
    <KeyboardAvoidingView style={[s.page, appearance.dark && { backgroundColor: '#0E1621' }]} behavior="padding" keyboardVerticalOffset={headerHeight}>
      <Pressable style={s.top} onPress={() => navigation.navigate(isGroup ? 'GroupInfo' : 'Profile', { id: person.id })}>
        <Avatar item={person} size={40} />
        <View style={{ marginLeft: 10 }}>
          <Text style={s.name}>{person.name}</Text>
          <Text style={s.status}>{person.status}</Text>
        </View>
      </Pressable>
      <ImageBackground source={require('../../assets/sample/pattern.png')} resizeMode="repeat" style={{ flex: 1 }}>
      <FlatList ref={ref} data={list} keyExtractor={(m) => m.id} ListHeaderComponent={<Text style={{ alignSelf: 'center', color: C.grey, margin: 8 }}>اليوم</Text>} renderItem={({ item }) => <Bubble msg={item} />} onContentSizeChange={() => ref.current.scrollToEnd()} />
      </ImageBackground>
      <View style={[s.composer, { paddingBottom: bottom }]}>
        <TextInput style={s.input} placeholder="رسالة" value={text} onChangeText={setText} />
        <Pressable onPress={send} style={{ padding: 12 }}><Ionicons name="send" size={24} color={C.blue} /></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

export function Profile({ navigation, route }) {
  const person = contacts.find((c) => c.id === route.params.id);
  const [notify, setNotify] = useState(true);
  return (
    <View style={{ flex: 1, backgroundColor: C.bg, alignItems: 'center', padding: 20 }}>
      <Avatar item={person} size={110} />
      <Text style={[s.name, { fontSize: 22, marginTop: 10 }]}>{person.name}</Text>
      <Text style={s.status}>{person.status}</Text>
      <Text style={s.item}>اسم المستخدم: {person.username}</Text>
      <View style={[s.item, s.between]}>
        <Text style={s.text}>الإشعارات</Text>
        <Switch value={notify} onValueChange={setNotify} />
      </View>
      <Pressable style={s.item} onPress={() => navigation.goBack()}><Text style={s.link}>إرسال رسالة</Text></Pressable>
      <Pressable style={s.item} onPress={() => navigation.navigate('Media', { id: person.id })}><Text style={s.link}>الوسائط المشتركة</Text></Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#EFE9DD' },
  top: { flexDirection: 'row', alignItems: 'center', padding: 8, backgroundColor: C.bg },
  name: { fontSize: 16, fontWeight: '600', color: C.text },
  status: { color: C.grey, fontSize: 13 },
  bubble: { maxWidth: '80%', borderRadius: 18, paddingHorizontal: 12, paddingVertical: 8, marginHorizontal: 10, marginVertical: 4, elevation: 1 },
  mine: { alignSelf: 'flex-end', borderBottomRightRadius: 4, backgroundColor: '#F6E9C8' },
  theirs: { alignSelf: 'flex-start', borderBottomLeftRadius: 4, backgroundColor: '#fff' },
  text: { fontSize: 16, color: C.text },
  time: { alignSelf: 'flex-end', fontSize: 11, color: C.grey },
  composer: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.bg },
  input: { flex: 1, fontSize: 16, paddingHorizontal: 16, paddingVertical: 10, margin: 8, borderRadius: 22, backgroundColor: '#F1EEE6' },
  item: { alignSelf: 'stretch', paddingVertical: 14, borderBottomWidth: 1, borderColor: C.line, fontSize: 16 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  link: { color: C.blue, fontSize: 16 },
});
