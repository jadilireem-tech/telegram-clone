import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { C } from './theme';

export const Avatar = ({ item, size = 48 }) => item.img ? (
  <Image source={item.img} style={{ width: size, height: size, borderRadius: size / 2 }} />
) : (
  <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: item.color, alignItems: 'center', justifyContent: 'center' }}>
    <Text style={{ color: '#fff', fontSize: size * 0.4, fontWeight: '600' }}>{item.name[0]}</Text>
  </View>
);

export const Row = ({ item, sub, onPress }) => (
  <Pressable style={s.row} onPress={onPress} android_ripple={{ color: C.line }}>
    <Avatar item={item} />
    <View style={{ flex: 1, marginLeft: 12 }}>
      <Text style={s.name}>{item.name}</Text>
      <Text style={s.sub} numberOfLines={1}>{sub}</Text>
    </View>
  </Pressable>
);

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 10 },
  name: { fontSize: 16, fontWeight: '600', color: C.text },
  sub: { fontSize: 14, color: C.grey },
});
