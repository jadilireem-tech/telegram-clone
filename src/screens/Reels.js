import { useState, useEffect } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useVideoPlayer, VideoView } from 'expo-video';

const clips = [
  { id: '1', src: require('../../assets/videos/city.mp4'), title: 'المدينة ليلاً' },
  { id: '2', src: require('../../assets/videos/sea.mp4'), title: 'البحر الميت' },
  { id: '3', src: require('../../assets/videos/deer.mp4'), title: 'غزلان في الغابة' },
];

function Clip({ clip, height, active }) {
  const [liked, setLiked] = useState(false);
  const player = useVideoPlayer(clip.src, (p) => { p.loop = true; });
  // بيشتغل بس المقطع الظاهر على الشاشة
  useEffect(() => {
    if (active) player.play();
    else player.pause();
  }, [active, player]);
  return (
    <View style={{ height, backgroundColor: '#000' }}>
      <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="cover" nativeControls={false} />
      <Pressable style={s.like} onPress={() => setLiked(!liked)}>
        <Ionicons name="heart" size={38} color={liked ? '#E5484D' : '#fff'} />
        <Text style={s.text}>{liked ? 25 : 24}</Text>
      </Pressable>
      <Text style={[s.text, s.title]}>{clip.title}</Text>
    </View>
  );
}

export default function Reels() {
  const [height, setHeight] = useState(0);
  const [index, setIndex] = useState(0);
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }} onLayout={(e) => setHeight(e.nativeEvent.layout.height)}>
      {height > 0 && (
        <FlatList
          data={clips}
          extraData={index}
          keyExtractor={(c) => c.id}
          pagingEnabled
          showsVerticalScrollIndicator={false}
          onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.y / height))}
          renderItem={({ item, index: i }) => <Clip clip={item} height={height} active={i === index} />}
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  like: { position: 'absolute', right: 16, bottom: 120, alignItems: 'center' },
  text: { color: '#fff', fontSize: 15, fontWeight: '600' },
  title: { position: 'absolute', left: 16, bottom: 50, fontSize: 18 },
});
