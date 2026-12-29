import { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Image, ImageBackground, Animated, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { countries } from '../data';
import { C } from '../theme';

const Button = ({ title, onPress, disabled }) => (
  <Pressable onPress={onPress} disabled={disabled} style={[s.btn, disabled && { opacity: 0.4 }]}>
    <Text style={s.btnText}>{title}</Text>
  </Pressable>
);

export function Welcome({ navigation }) {
  // حركة ظهور اللوجو والنص
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 900, useNativeDriver: true }).start();
  }, [anim]);
  const rise = { opacity: anim, transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [40, 0] }) }] };
  return (
    <ImageBackground source={require('../../assets/sample/welcome.jpg')} style={{ flex: 1 }} resizeMode="cover">
      <View style={{ flex: 1, backgroundColor: 'rgba(10,20,45,0.68)', padding: 28, paddingBottom: 100 }}>
        <Animated.View style={[{ flex: 1, alignItems: 'center', justifyContent: 'center' }, rise]}>
          <Image source={require('../../assets/sample/logo.png')} style={{ width: 160, height: 160 }} />
          <Text style={[s.title, { color: '#fff', fontSize: 38, marginTop: 18 }]}>تلغرام</Text>
          <View style={{ width: 60, height: 2, backgroundColor: '#D4AF5F', marginVertical: 14 }} />
          <Text style={[s.sub, { color: '#E8E4DA', fontSize: 17 }]}>تطبيق المراسلة الأسرع في العالم.{'\n'}مجاني وآمن.</Text>
        </Animated.View>
        <Button title="ابدأ المراسلة" onPress={() => navigation.navigate('Phone')} />
      </View>
    </ImageBackground>
  );
}

export function Phone({ navigation }) {
  const [i, setI] = useState(0);
  const [phone, setPhone] = useState('');
  const [open, setOpen] = useState(false);
  return (
    <View style={s.page}>
      {/* الضغط على الدولة بينقل للي بعدها */}
      <Pressable style={s.field} onPress={() => setOpen(!open)}>
        <Text style={s.input}>{countries[i].flag}  {countries[i].name}  ▾</Text>
      </Pressable>
      {open && countries.map((c, n) => (
        <Pressable key={c.code} style={s.field} onPress={() => { setI(n); setOpen(false); }}>
          <Text style={s.input}>{c.flag}  {c.name}  {c.code}</Text>
        </Pressable>
      ))}
      <View style={[s.field, { flexDirection: 'row' }]}>
        <Text style={[s.input, { marginRight: 12 }]}>{countries[i].code}</Text>
        <TextInput style={[s.input, { flex: 1 }]} placeholder="599 000 000" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      </View>
      <Button title="متابعة" disabled={phone.length < 7} onPress={() => navigation.navigate('Code', { phone: `${countries[i].code} ${phone}` })} />
    </View>
  );
}

const DEMO_CODE = '12345';

export function Code({ navigation, route }) {
  const [code, setCode] = useState('');
  const onChange = (v) => {
    setCode(v);
    if (v === DEMO_CODE) navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });
  };
  return (
    <View style={[s.page, { alignItems: 'center' }]}>
      <Text style={s.sub}>أرسلنا الرمز إلى {route.params.phone}</Text>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {[0, 1, 2, 3, 4].map((n) => (
          <View key={n} style={s.box}><Text style={s.title}>{code[n]}</Text></View>
        ))}
        {/* حقل مخفي فوق المربعات */}
        <TextInput style={[StyleSheet.absoluteFill, { opacity: 0 }]} autoFocus keyboardType="number-pad" maxLength={5} value={code} onChangeText={onChange} />
      </View>
      {code.length === 5 && code !== DEMO_CODE && <Text style={{ color: 'red', marginTop: 12 }}>الرمز خاطئ</Text>}
      <Pressable onPress={() => navigation.goBack()}><Text style={s.link}>تعديل الرقم</Text></Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.bg, padding: 24 },
  logo: { width: 120, height: 120, borderRadius: 60, backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '600', color: C.text, marginVertical: 6 },
  sub: { fontSize: 15, color: C.grey, textAlign: 'center', marginBottom: 24, lineHeight: 22 },
  field: { borderBottomWidth: 1, borderColor: C.line, marginBottom: 16, alignItems: 'center', flexDirection: 'row' },
  input: { fontSize: 17, color: C.text, paddingVertical: 10 },
  btn: { backgroundColor: C.blue, borderRadius: 8, paddingVertical: 14, paddingHorizontal: 40, alignItems: 'center', marginTop: 16 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  box: { width: 46, height: 54, borderWidth: 1.5, borderColor: C.blue, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  link: { color: C.blue, fontSize: 15, marginTop: 24 },
});
