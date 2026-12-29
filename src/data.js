export const countries = [
  { flag: '🇵🇸', name: 'فلسطين', code: '+970' },
  { flag: '🇯🇴', name: 'الأردن', code: '+962' },
  { flag: '🇪🇬', name: 'مصر', code: '+20' },
];
export const contacts = [
  { id: '1', name: 'سارة أحمد', status: 'متصل الآن', username: '@sara', color: '#E17076', img: require('../assets/sample/sara.jpg') },
  { id: '4', name: 'لينا صالح', status: 'آخر ظهور قريباً', username: '@lina', color: '#A695E7', img: require('../assets/sample/lina.jpg') },
  { id: '5', name: 'أحمد علي', status: 'آخر ظهور 12:10', username: '@ahmad', color: '#FAA774', img: require('../assets/sample/ahmad.jpg') },
];
export const chats = [
  { id: '1', name: 'سارة أحمد', time: '17:02', pinned: true, color: '#E17076', img: require('../assets/sample/sara.jpg') },
  { id: '2', name: 'مجموعة الدراسة', last: 'عمر: أرسلت الملف', time: '16:40', unread: 3, color: '#7BC862' },
  { id: '3', name: 'أخبار غزة', last: 'صور جديدة من غزة', time: 'Mon', muted: true, color: '#65AADD' },
];
// الرسائل محلية، وبتنحفظ طول ما التطبيق فاتح
export const messages = {
  '1': [
    { id: 'a', text: 'مرحباً! هل أنهيت المشروع؟', time: '16:58' },
    { id: 'b', text: 'تقريباً', time: '17:00', mine: true },
    { id: 'c', text: 'أراك غداً', time: '17:02' },
  ],
};

export const group = {
  id: '2', name: 'مجموعة الدراسة', color: '#7BC862', status: '4 أعضاء',
  description: 'مجموعة مساق الحوسبة المتنقلة',
  members: [{ ...contacts[0], admin: true }, contacts[1], contacts[2], { id: 'me', name: 'You', status: 'متصل الآن', color: '#B08D57' }],
};
messages['2'] = [
  { id: 'g1', from: 'سارة', color: '#E17076', text: 'من بدأ المشروع؟', time: '16:30' },
  { id: 'g2', from: 'لينا', color: '#A695E7', text: 'أنا عملت شاشات الدخول', time: '16:35' },
  { id: 'g3', from: 'عمر', color: '#7BC862', text: 'أرسلت الملف', time: '16:40' },
];
export const media = [
  { id: 'm0', src: require('../assets/sample/city.jpg'), sender: 'Unsplash', date: '', caption: 'المدينة ليلاً' },
  { id: 'm1', src: require('../assets/sample/phone.jpg'), sender: 'Unsplash', date: '', caption: 'تطبيقات على الهاتف' },
  { id: 'm2', src: require('../assets/sample/sea.jpg'), sender: 'Unsplash', date: '', caption: 'البحر الميت' },
  { id: 'm3', src: require('../assets/sample/deer.jpg'), sender: 'Unsplash', date: '', caption: 'غزلان' },
  { id: 'm4', src: require('../assets/sample/school.jpg'), sender: 'Unsplash', date: '', caption: 'مدرسة متضررة في غزة' },
  { id: 'm5', src: require('../assets/sample/rubble.jpg'), sender: 'Unsplash', date: '', caption: 'دمار في غزة' },
];
export const files = [
  { id: 'f1', name: 'Project.pdf', info: '1.2 MB, Dec 21' },
  { id: 'f2', name: 'Notes.docx', info: '48 KB, Dec 23' },
];
export const links = [
  { id: 'l1', title: 'React Native', url: 'reactnative.dev', text: 'Learn once, write anywhere.' },
  { id: 'l2', title: 'Expo', url: 'expo.dev', text: 'Build apps with React Native.' },
];
export const me = { name: 'أمل حسن', phone: '+970 599 000 000', username: '@amal', color: '#B08D57' };
export const appearance = { dark: false, accent: '#B08D57', size: 16 };
export const channel = {
  id: '3', name: 'أخبار غزة', color: '#65AADD',  مشترك: 1250,
  description: 'أخبار وصور من غزة', link: 't.me/gaza_news_demo',
  posts: [
    { id: 'g1', text: 'انفجار وأعمدة دخان فوق أحياء سكنية في غزة.', time: '10:00', views: 900, img: require('../assets/sample/strike.jpg'), verdict: 'غير مؤكد', reason: 'الصورة وحدها لا تثبت التاريخ أو التفاصيل (فحص تجريبي).', source: 'المصور على Unsplash' },
    { id: 'g2', text: 'مبنى سكني مدمر وأهالٍ بين الركام في غزة.', time: '11:00', views: 1070, img: require('../assets/sample/rubble.jpg'), verdict: 'غير مؤكد', reason: 'الصورة وحدها لا تثبت التاريخ أو التفاصيل (فحص تجريبي).', source: 'المصور على Unsplash' },
    { id: 'g3', text: 'آثار حريق ودمار على مدرسة تابعة للأونروا في غزة.', time: '12:00', views: 1240, img: require('../assets/sample/school.jpg'), verdict: 'غير مؤكد', reason: 'الصورة وحدها لا تثبت التاريخ أو التفاصيل (فحص تجريبي).', source: 'المصور على Unsplash' },
    { id: 'g4', text: 'مظاهرة طلابية تضامنية مع فلسطين.', time: '13:00', views: 1410, img: require('../assets/sample/march.jpg'), verdict: 'غير مؤكد', reason: 'الصورة وحدها لا تثبت التاريخ أو التفاصيل (فحص تجريبي).', source: 'المصور على Unsplash' },
    { id: 'p2', text: 'مثال خيالي: هاتف جديد يشحن بالكامل خلال 3 ثوانٍ!', time: '14:15', views: 2100, img: require('../assets/sample/phone.jpg'), verdict: 'مضلل', reason: 'ادعاء خيالي للتجربة بدون أي مصدر.', source: '' },
  ],
};

contacts.push({ id: '6', name: 'مريم حسن', status: 'آخر ظهور قريباً', username: '@user6', color: '#B08D57', img: require('../assets/sample/street.jpg') });
chats.push({ id: '6', name: 'مريم حسن', time: '10:30', color: '#B08D57', img: require('../assets/sample/street.jpg') });
messages['6'] = [{ id: 'n6', text: 'مرحباً، وصلتي؟', time: '10:30' }];
contacts.push({ id: '7', name: 'يوسف عمر', status: 'آخر ظهور قريباً', username: '@user7', color: '#B08D57', img: require('../assets/sample/rain.jpg') });
chats.push({ id: '7', name: 'يوسف عمر', time: '11:30', color: '#B08D57', img: require('../assets/sample/rain.jpg') });
messages['7'] = [{ id: 'n7', text: 'الجو ماطر اليوم', time: '11:30' }];
contacts.push({ id: '8', name: 'نور خالد', status: 'آخر ظهور قريباً', username: '@user8', color: '#B08D57', img: require('../assets/sample/ipad.jpg') });
chats.push({ id: '8', name: 'نور خالد', time: '12:30', color: '#B08D57', img: require('../assets/sample/ipad.jpg') });
messages['8'] = [{ id: 'n8', text: 'شفتي الملف؟', time: '12:30' }];
contacts.push({ id: '9', name: 'خالد محمود', status: 'آخر ظهور قريباً', username: '@user9', color: '#B08D57', img: require('../assets/sample/khaled.jpg') });
chats.push({ id: '9', name: 'خالد محمود', time: '13:30', color: '#B08D57', img: require('../assets/sample/khaled.jpg') });
messages['9'] = [{ id: 'n9', text: 'نلتقي الساعة 5', time: '13:30' }];
media.push({ id: 'x-street', src: require('../assets/sample/street.jpg'), sender: 'Unsplash', date: '', caption: 'شارع ليلاً' });
media.push({ id: 'x-rain', src: require('../assets/sample/rain.jpg'), sender: 'Unsplash', date: '', caption: 'شارع بعد المطر' });
media.push({ id: 'x-apps', src: require('../assets/sample/apps.jpg'), sender: 'Unsplash', date: '', caption: 'أيقونات تطبيقات' });
media.push({ id: 'x-ipad', src: require('../assets/sample/ipad.jpg'), sender: 'Unsplash', date: '', caption: 'جهاز لوحي' });
media.push({ id: 'x-kid', src: require('../assets/sample/kid.jpg'), sender: 'Unsplash', date: '', caption: 'طفلة' });
media.push({ id: 'x-strike', src: require('../assets/sample/strike.jpg'), sender: 'Unsplash', date: '', caption: 'قصف على غزة' });
media.push({ id: 'x-march', src: require('../assets/sample/march.jpg'), sender: 'Unsplash', date: '', caption: 'مظاهرة تضامنية' });

// وسائط وملفات وروابط خاصة بكل محادثة
const pick = (...n) => n.map((i) => media[i]);
export const shared = {
  '1': { media: pick(2, 3), files: [files[0]], links: [links[0]] },
  '2': { media: pick(0, 1, 4), files, links },
  '4': { media: pick(9, 10), files: [files[1]], links: [] },
  '5': { media: pick(6, 7), files: [], links: [links[1]] },
  '6': { media: pick(8, 11), files: [], links: [] },
  '7': { media: pick(5, 12), files: [], links: [] },
};
export const sharedOf = (id) => shared[id] || { media: [], files: [], links: [] };

contacts.push({ id: '10', name: 'آية سمير', status: 'متصل الآن', username: '@user10', color: '#B08D57', img: require('../assets/sample/aya.jpg') });
chats.push({ id: '10', name: 'آية سمير', time: '09:10', color: '#B08D57', img: require('../assets/sample/aya.jpg') });
messages['10'] = [{ id: 'n10', text: 'صباح الخير', time: '09:10' }];
contacts.push({ id: '11', name: 'دانا ناصر', status: 'متصل الآن', username: '@user11', color: '#B08D57', img: require('../assets/sample/dana.jpg') });
chats.push({ id: '11', name: 'دانا ناصر', time: '09:40', color: '#B08D57', img: require('../assets/sample/dana.jpg') });
messages['11'] = [{ id: 'n11', text: 'بعتلك الصور', time: '09:40' }];
contacts.push({ id: '12', name: 'كريم علي', status: 'متصل الآن', username: '@user12', color: '#B08D57', img: require('../assets/sample/karim.jpg') });
chats.push({ id: '12', name: 'كريم علي', time: '10:05', color: '#B08D57', img: require('../assets/sample/karim.jpg') });
messages['12'] = [{ id: 'n12', text: 'تمام، اتفقنا', time: '10:05' }];
export const groups = [group];
const me2 = { id: 'me', name: 'أنت', status: 'متصل الآن', color: '#B08D57' };
const who = (...ids) => [...ids.map((i) => contacts.find((c) => c.id === i)), me2];
groups.push({ id: '13', name: 'العائلة', color: '#B08D57', img: require('../assets/sample/sea.jpg'), status: '4 أعضاء', description: 'مجموعة العائلة', members: who('6', '12', '10') });
chats.push({ id: '13', name: 'العائلة', time: '11:13', color: '#B08D57', img: require('../assets/sample/sea.jpg') });
messages['13'] = [{ id: 'g13', from: 'مريم', color: '#B08D57', text: 'متى العشاء؟', time: '11:13' }];
groups.push({ id: '14', name: 'دفعة التخرج', color: '#B08D57', img: require('../assets/sample/grad.jpg'), status: '4 أعضاء', description: 'خريجو تكنولوجيا المعلومات', members: who('7', '11', '9') });
chats.push({ id: '14', name: 'دفعة التخرج', time: '11:14', color: '#B08D57', img: require('../assets/sample/grad.jpg') });
messages['14'] = [{ id: 'g14', from: 'دانا', color: '#B08D57', text: 'مبروك للجميع!', time: '11:14' }];
groups.push({ id: '15', name: 'نادي القراءة', color: '#B08D57', img: require('../assets/sample/library.jpg'), status: '4 أعضاء', description: 'كتاب كل أسبوع', members: who('8', '5', '4') });
chats.push({ id: '15', name: 'نادي القراءة', time: '11:15', color: '#B08D57', img: require('../assets/sample/library.jpg') });
messages['15'] = [{ id: 'g15', from: 'نور', color: '#B08D57', text: 'شو كتاب هالأسبوع؟', time: '11:15' }];
media.push({ id: 'x-hall', src: require('../assets/sample/hall.jpg'), sender: 'Unsplash', date: '', caption: 'قاعة محاضرات' });
media.push({ id: 'x-book', src: require('../assets/sample/book.jpg'), sender: 'Unsplash', date: '', caption: 'كتاب' });
media.push({ id: 'x-grad', src: require('../assets/sample/grad.jpg'), sender: 'Unsplash', date: '', caption: 'قبعة التخرج' });
media.push({ id: 'x-bike', src: require('../assets/sample/bike.jpg'), sender: 'Unsplash', date: '', caption: 'دراجة وقت الغروب' });
media.push({ id: 'x-library', src: require('../assets/sample/library.jpg'), sender: 'Unsplash', date: '', caption: 'مكتبة' });
const byCaption = (...c) => media.filter((m) => c.includes(m.caption));
shared['13'] = { media: byCaption('البحر الميت', 'غزلان'), files: [], links: [] };
shared['14'] = { media: byCaption('قبعة التخرج', 'قاعة محاضرات'), files: [files[0]], links: [] };
shared['15'] = { media: byCaption('مكتبة', 'كتاب'), files: [], links: [] };

['10', '11'].forEach((id, i) => { chats.find((c) => c.id === id).unread = i + 1; });
