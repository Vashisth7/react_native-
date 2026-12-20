import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getLang, FOUNDATION_TOPICS } from '../data/languages';
import { useProgress } from '../context/ProgressContext';
import { s, Pressy, Fade, Bar } from '../components/ui';

export default function LanguageScreen({ route, navigation }) {
  const lang = getLang(route.params.langKey);
  const p = useProgress();
  const progressPercent = p.langProgress(lang.key);

  React.useEffect(() => { navigation.setOptions({ title: lang.name }); }, []);

  return (
    <ScrollView style={s.page} contentContainerStyle={{ padding: 18, paddingBottom: 60 }}>
      <Fade>
        <LinearGradient colors={lang.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: 26, padding: 20 }}>
          <Text style={{ color: '#fff', fontSize: 40, fontWeight: '900' }}>{lang.logo}</Text>
          <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800', marginTop: 4 }}>{lang.name} Foundations</Text>
          <Text style={{ color: 'rgba(255,255,255,0.9)', marginTop: 6, lineHeight: 20 }}>{lang.intro}</Text>
          <View style={{ marginTop: 14 }}><Bar value={progressPercent} color="#fff" /></View>
          <Text style={{ color: '#fff', fontSize: 12, marginTop: 6 }}>{progressPercent}% complete</Text>
        </LinearGradient>
      </Fade>

      <Text style={[s.h2, { marginTop: 22, marginBottom: 12 }]}>Lessons</Text>
      {FOUNDATION_TOPICS.map((t, i) => {
        const done = p.isLessonDone(lang.key, t.id);
        return (
          <Fade key={t.id} delay={i * 50}>
            <Pressy
              onPress={() => navigation.navigate('Lesson', { langKey: lang.key, topicId: t.id })}
              accessibilityLabel={`${i + 1}. ${t.title}${done ? ', completed' : ', not completed'}`}
              accessibilityHint="Open this foundation lesson"
              outer={{ marginBottom: 10 }}
              style={[s.card, s.row, { borderColor: done ? colors.teal : colors.border }]}>
              <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: lang.colors[0] + '30', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={t.icon} size={21} color={lang.colors[0]} />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>{i + 1}. {t.title}</Text>
                <Text style={s.sub} numberOfLines={1}>{t.blurb}</Text>
              </View>
              <Ionicons name={done ? 'checkmark-circle' : 'chevron-forward'} size={22} color={done ? colors.teal : colors.muted} />
            </Pressy>
          </Fade>
        );
      })}
    </ScrollView>
  );
}
