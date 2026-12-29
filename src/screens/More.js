import { useState } from 'react';
import { View, Text, TextInput, Image, Pressable, ScrollView, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { contacts, group, channel, chats, messages, media, me, appearance, shared } from '../data';
import { Avatar, Row } from '../ui';
import { C } from '../theme';

const Button = ({ title, onPress, disabled }) => (
  <Pressable style={[s.btn, disabled && { opacity: 0.4 }]} disabled={disabled} onPress={onPress}><Text style={{ color: '#fff', fontWeight: '600' }}>{title}</Text></Pressable>
);
const Photo = () => <View style={s.photo}><Ionicons name="camera" size={32} color="#fff" /></View>;
const openFromList = (navigation, name, params) => navigation.reset({ index: 1, routes: [{ name: 'ChatList' }, { name, params }] });

export function SelectMembers({ navigation }) {
  const [q, setQ] = useState('');
  const [ids, setIds] = useState([]);
  const toggle = (id) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return (
    <View style={s.page}>
      <TextInput style={s.input} placeholder="ابحثي في جهات الاتصال" value={q} onChangeText={setQ} />
      <Text style={s.head}>{ids.length} محدد</Text>
      {contacts.filter((c) => c.name.toLowerCase().includes(q.toLowerCase())).map((c) => (
        <Row key={c.id} item={c} sub={ids.includes(c.id) ? '✓ تم اختياره' : c.status} onPress={() => toggle(c.id)} />
      ))}
      <Button title="التالي" disabled={!ids.length} onPress={() => navigation.navigate('GroupDetails', { ids })} />
    </View>
  );
}

export function GroupDetails({ navigation, route }) {
  const [name, setName] = useState('');
  const selected = contacts.filter((c) => route.params.ids.includes(c.id));
  const create = () => {
    group.name = name.trim();
    group.members = [...selected, { ...me, id: 'me', name: 'You', status: 'متصل الآن', admin: true }];
    group.status = `${group.members.length} أعضاء`;
    group.description = 'مجموعة جديدة';
    messages[group.id] = [];
    delete shared[group.id];
    Object.assign(chats.find((c) => c.id === group.id), { name: group.name, last: 'تم إنشاء المجموعة', unread: 0 });
    openFromList(navigation, 'Chat', { id: group.id });
  };
  return (
    <ScrollView style={s.page}>
      <Photo />
      <TextInput style={s.input} placeholder="اسم المجموعة" value={name} onChangeText={setName} />
      <Text style={s.head}>{selected.length} أعضاء</Text>
      {selected.map((c) => <Row key={c.id} item={c} sub={c.status} />)}
      <Button title="إنشاء" disabled={!name.trim()} onPress={create} />
    </ScrollView>
  );
}

// منشور القناة مع زر التحقق (بيانات تجريبية محلية)
function Post({ post }) {
  const [likes, setLikes] = useState(0);
  const [checked, setChecked] = useState(false);
  return (
    <View style={s.post}>
      {post.img && <Image source={post.img} style={{ width: '100%', height: 200, borderRadius: 8 }} />}
      <Text style={s.text}>{post.text}</Text>
      <Text style={s.grey}>👁 {post.views}  {post.time}</Text>
      <View style={{ flexDirection: 'row', gap: 16, marginTop: 8 }}>
        <Pressable onPress={() => setLikes(likes ? 0 : 1)}><Text style={s.link}>👍 {12 + likes}</Text></Pressable>
        <Pressable onPress={() => setChecked(!checked)}><Text style={s.link}>تحقّق من الخبر</Text></Pressable>
      </View>
      {checked && <Text style={s.text}>{post.verdict || 'غير مؤكد'}: {post.reason || 'لا توجد بيانات كافية'} {post.source}</Text>}
    </View>
  );
}

export function Channel({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#EFE9DD' }}>
      <Pressable style={s.top} onPress={() => navigation.navigate('ChannelInfo')}>
        <Avatar item={channel} size={40} />
        <View style={{ marginLeft: 10 }}><Text style={s.bold}>{channel.name}</Text><Text style={s.grey}>{channel.subscribers}  مشترك</Text></View>
      </Pressable>
      <ScrollView>
        {!channel.posts.length && <Text style={[s.post, s.text]}>Channel "{channel.name}" created</Text>}
        {channel.posts.map((p) => <Post key={p.id} post={p} />)}
      </ScrollView>
    </View>
  );
}

export function ChannelInfo({ navigation }) {
  const [on, setOn] = useState(true);
  return (
    <ScrollView style={s.page}>
      <View style={{ alignItems: 'center', padding: 20 }}><Avatar item={channel} size={100} /><Text style={[s.bold, { fontSize: 22 }]}>{channel.name}</Text><Text style={s.grey}>{channel.subscribers}  مشترك</Text></View>
      <Text style={s.item}>{channel.description}</Text>
      <Text style={[s.item, s.link]}>{channel.link}</Text>
      <View style={[s.item, s.between]}><Text style={s.text}>الإشعارات</Text><Switch value={on} onValueChange={setOn} /></View>
      <Button title="العودة للقناة" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

export function NewChannel({ navigation }) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const create = () => {
    Object.assign(channel, { name: name.trim(), description: desc,  مشترك: 1, posts: [], link: 't.me/new_demo_channel' });
    Object.assign(chats.find((c) => c.id === channel.id), { name: channel.name, last: 'تم إنشاء القناة' });
    openFromList(navigation, 'Channel');
  };
  return (
    <View style={s.page}>
      <Photo />
      <TextInput style={s.input} placeholder="اسم القناة" value={name} onChangeText={setName} />
      <TextInput style={s.input} placeholder="الوصف" value={desc} onChangeText={setDesc} />
      <Button title="إنشاء القناة" disabled={!name.trim()} onPress={create} />
    </View>
  );
}

function Option({ title, rows }) {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState({});
  return (
    <View>
      <Pressable style={[s.item, s.between]} onPress={() => setOpen(!open)}>
        <Text style={s.text}>{title}</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={C.grey} />
      </Pressable>
      {open && rows.map((r) => (
        <View key={r} style={[s.item, s.between, { paddingLeft: 36 }]}>
          <Text style={s.grey}>{r}</Text>
          <Switch value={on[r] ?? true} onValueChange={(v) => setOn({ ...on, [r]: v })} />
        </View>
      ))}
    </View>
  );
}

export function Settings({ navigation }) {
  return (
    <ScrollView style={s.page}>
      <Row item={me} sub={`${me.phone}  ${me.username}`} />
      <Text style={s.head}>الحساب</Text>
      <Option title="الخصوصية والأمان" rows={['إظهار رقم الهاتف', 'إظهار آخر ظهور', 'قفل التطبيق برمز']} />
      <Option title="الإشعارات والأصوات" rows={['إشعارات المحادثات', 'إشعارات المجموعات', 'الأصوات']} />
      <Text style={s.head}>المحادثات</Text>
      <Pressable style={s.item} onPress={() => navigation.navigate('Appearance')}><Text style={s.link}>مظهر المحادثة</Text></Pressable>
      <Option title="البيانات والتخزين" rows={['تنزيل الصور تلقائياً', 'تنزيل الملفات تلقائياً']} />
    </ScrollView>
  );
}

export function Appearance() {
  const [a, setA] = useState({ ...appearance });
  const change = (patch) => { Object.assign(appearance, patch); setA({ ...appearance }); };
  return (
    <ScrollView style={s.page}>
      <View style={{ padding: 16, backgroundColor: a.dark ? '#0E1621' : '#EFE9DD' }}>
        <Text style={[s.bubble, { fontSize: a.size, backgroundColor: a.dark ? '#182533' : '#fff', color: a.dark ? '#fff' : '#111' }]}>مرحباً! كيف حالك؟</Text>
        <Text style={[s.bubble, { fontSize: a.size, alignSelf: 'flex-end', backgroundColor: a.accent, color: '#fff' }]}>بخير، شكراً</Text>
      </View>
      <View style={[s.item, s.between]}><Text style={s.text}>الوضع الداكن</Text><Switch value={a.dark} onValueChange={(dark) => change({ dark })} /></View>
      <View style={[s.item, s.between]}>
        {['#B08D57', '#3FA55B', '#8E6FD8', '#E0773B'].map((c) => (
          <Pressable key={c} onPress={() => change({ accent: c })} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c, borderWidth: a.accent === c ? 4 : 0, borderColor: '#999' }} />
        ))}
      </View>
      <View style={[s.item, s.between]}>
        <Pressable onPress={() => change({ size: Math.max(12, a.size - 2) })}><Text style={s.link}>A−</Text></Pressable>
        <Text style={s.text}>حجم الخط: {a.size}</Text>
        <Pressable onPress={() => change({ size: Math.min(24, a.size + 2) })}><Text style={[s.link, { fontSize: 24 }]}>A+</Text></Pressable>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.bg },
  top: { flexDirection: 'row', alignItems: 'center', padding: 8, backgroundColor: C.bg },
  input: { fontSize: 16, padding: 14, borderBottomWidth: 1, borderColor: C.line },
  head: { backgroundColor: '#F1F2F4', color: C.header, fontWeight: '600', padding: 8, paddingLeft: 12 },
  btn: { backgroundColor: C.blue, margin: 20, padding: 14, borderRadius: 8, alignItems: 'center' },
  photo: { width: 90, height: 90, borderRadius: 45, backgroundColor: C.blue, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  post: { backgroundColor: '#fff', margin: 8, borderRadius: 12, padding: 10 },
  item: { padding: 16, borderBottomWidth: 1, borderColor: C.line, fontSize: 16, color: C.text },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bubble: { alignSelf: 'flex-start', padding: 10, borderRadius: 14, marginVertical: 4, overflow: 'hidden' },
  bold: { fontSize: 16, fontWeight: '600', color: C.text },
  text: { fontSize: 16, color: C.text },
  grey: { color: C.grey },
  link: { color: C.blue, fontSize: 16 },
});
