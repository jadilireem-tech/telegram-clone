import { useState } from 'react';
import { View, Text, Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { sharedOf, groups } from '../data';
import { Avatar, Row } from '../ui';
import { C } from '../theme';

export function Media({ navigation, route }) {
  const { id } = route.params;
  const { media, files, links } = sharedOf(id);
  const [tab, setTab] = useState('الصور');
  return (
    <View style={s.page}>
      <View style={{ flexDirection: 'row' }}>
        {['الصور', 'الملفات', 'الروابط'].map((t) => (
          <Pressable key={t} style={[s.tab, tab === t && s.active]} onPress={() => setTab(t)}>
            <Text style={{ color: tab === t ? C.blue : C.grey, fontWeight: '600' }}>{t}</Text>
          </Pressable>
        ))}
      </View>
      <ScrollView>
        {!{ 'الصور': media, 'الملفات': files, 'الروابط': links }[tab].length && <Text style={[s.grey, { textAlign: 'center', margin: 30 }]}>لا يوجد محتوى</Text>}
        {tab === 'الصور' && (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {media.map((m, i) => (
              <Pressable key={m.id} style={{ width: '33.33%', aspectRatio: 1, padding: 1 }} onPress={() => navigation.navigate('Viewer', { index: i, id })}>
                <Image source={m.src} style={{ width: '100%', height: '100%' }} />
              </Pressable>
            ))}
          </View>
        )}
        {tab === 'الملفات' && files.map((f) => (
          <View key={f.id} style={s.item}>
            <Ionicons name="document" size={36} color={C.blue} />
            <View style={{ marginLeft: 12 }}><Text style={s.bold}>{f.name}</Text><Text style={s.grey}>{f.info}</Text></View>
          </View>
        ))}
        {tab === 'الروابط' && links.map((l) => (
          <View key={l.id} style={s.item}>
            <View><Text style={s.bold}>{l.title}</Text><Text style={s.grey}>{l.text}</Text><Text style={{ color: C.blue }}>{l.url}</Text></View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export function Viewer({ route }) {
  const { media } = sharedOf(route.params.id);
  const [i, setI] = useState(route.params.index);
  const m = media[i];
  const move = (n) => setI((i + n + media.length) % media.length);
  return (
    <View style={{ flex: 1, backgroundColor: '#000', justifyContent: 'center', paddingBottom: 30 }}>
      <Image source={m.src} style={{ width: '100%', aspectRatio: 1 }} resizeMode="contain" />
      <Text style={s.white}>{m.sender} {m.date}</Text>
      <Text style={s.white}>{m.caption}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 24 }}>
        <Pressable onPress={() => move(-1)}><Ionicons name="chevron-back" size={36} color="#fff" /></Pressable>
        <Pressable onPress={() => move(1)}><Ionicons name="chevron-forward" size={36} color="#fff" /></Pressable>
      </View>
    </View>
  );
}

export function GroupInfo({ navigation, route }) {
  const group = groups.find((g) => g.id === route.params.id);
  return (
    <ScrollView style={s.page}>
      <View style={{ alignItems: 'center', padding: 20 }}>
        <Avatar item={group} size={100} />
        <Text style={[s.bold, { fontSize: 22, marginTop: 8 }]}>{group.name}</Text>
        <Text style={s.grey}>{group.members.length} أعضاء</Text>
      </View>
      <Text style={s.item}>{group.description}</Text>
      <Pressable style={s.item} onPress={() => navigation.navigate('Media', { id: group.id })}><Text style={{ color: C.blue }}>الوسائط المشتركة</Text></Pressable>
      {group.members.map((p) => <Row key={p.id} item={p} sub={p.admin ? 'admin' : p.status} />)}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.bg },
  tab: { flex: 1, alignItems: 'center', padding: 14, borderBottomWidth: 2, borderColor: C.line },
  active: { borderColor: C.blue },
  item: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderColor: C.line },
  bold: { fontSize: 16, fontWeight: '600', color: C.text },
  grey: { color: C.grey },
  white: { color: '#fff', textAlign: 'center', marginTop: 8 },
});
