import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Welcome, Phone, Code } from './src/screens/Auth';
import ChatList from './src/screens/ChatList';
import { Search, Contacts, NewMessage } from './src/screens/Lists';
import { Chat, Profile } from './src/screens/Chat';
import { Media, Viewer, GroupInfo } from './src/screens/Media';
import { SelectMembers, GroupDetails, Channel, ChannelInfo, NewChannel, Settings, Appearance } from './src/screens/More';
import Reels from './src/screens/Reels';
import { C } from './src/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: C.header }, headerTintColor: '#fff' }}>
        <Stack.Screen name="Welcome" component={Welcome} options={{ headerShown: false }} />
        <Stack.Screen name="Phone" component={Phone} options={{ title: 'رقم هاتفك' }} />
        <Stack.Screen name="Code" component={Code} options={{ title: 'التحقق' }} />
        <Stack.Screen name="ChatList" component={ChatList} options={{ title: 'تلغرام' }} />
        <Stack.Screen name="Search" component={Search} />
        <Stack.Screen name="Contacts" component={Contacts} />
        <Stack.Screen name="NewMessage" component={NewMessage} options={{ title: 'رسالة جديدة' }} />
        <Stack.Screen name="Chat" component={Chat} options={{ title: '' }} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Media" component={Media} options={{ title: 'الوسائط المشتركة' }} />
        <Stack.Screen name="Viewer" component={Viewer} options={{ title: '' }} />
        <Stack.Screen name="GroupInfo" component={GroupInfo} options={{ title: 'معلومات المجموعة' }} />
        <Stack.Screen name="SelectMembers" component={SelectMembers} options={{ title: 'مجموعة جديدة' }} />
        <Stack.Screen name="GroupDetails" component={GroupDetails} options={{ title: 'تفاصيل المجموعة' }} />
        <Stack.Screen name="Channel" component={Channel} options={{ title: '' }} />
        <Stack.Screen name="ChannelInfo" component={ChannelInfo} options={{ title: 'معلومات القناة' }} />
        <Stack.Screen name="NewChannel" component={NewChannel} options={{ title: 'قناة جديدة' }} />
        <Stack.Screen name="Settings" component={Settings} options={{ title: 'الإعدادات' }} />
        <Stack.Screen name="Appearance" component={Appearance} options={{ title: 'مظهر المحادثة' }} />
        <Stack.Screen name="Reels" component={Reels} options={{ title: 'المقاطع' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
