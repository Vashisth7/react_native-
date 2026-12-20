import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { LANGS, FOUNDATION_TOPICS, getLang } from '../data/languages';
import { useProgress } from '../context/ProgressContext';
import CodeBlock from '../components/CodeBlock';
import { s, Pressy, Fade, Chip } from '../components/ui';

export default function LessonScreen({ route, navigation }) {
  const { topicId } = route.params;
  const p = useProgress();
  const [langKey, setLangKey] = useState(route.params.langKey);
  const lang = getLang(langKey);
  const idx = FOUNDATION_TOPICS.findIndex((t) => t.id === topicId);
  const topic = FOUNDATION_TOPICS[idx];
  const [note, code, out] = lang.lessons[topicId];
  const done = p.isLessonDone(langKey, topicId);
  const prev = FOUNDATION_TOPICS[idx - 1], next = FOUNDATION_TOPICS[idx + 1];

  useEffect(() => {
    navigation.setOptions({ title: topic.title });
    p.setLast(langKey, topicId);
  }, [langKey, topicId]);

  const go = (t) => navigation.replace('Lesson', { langKey, topicId: t.id });

  return (
    <ScrollView style={s.page} contentContainerStyle={{ padding: 18, paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
      <Text style={s.sub}>Lesson {idx + 1} of {FOUNDATION_TOPICS.length}</Text>
      <Text style={[s.h1, { marginTop: 2 }]}>{topic.title}</Text>

      <Text style={[s.sub, { marginTop: 14, marginBottom: 8 }]}>COMPARE LANGUAGES</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {LANGS.map((l) => <Chip key={l.key} label={l.name} active={l.key === langKey} color={l.colors[0]} onPress={() => setLangKey(l.key)} />)}
      </ScrollView>

      <Fade key={langKey} style={{ marginTop: 16 }}>
        <View style={[s.card, { marginBottom: 14 }]}>
          <View style={[s.row, { marginBottom: 8 }]}>
            <Ionicons name="bulb-outline" size={18} color={colors.yellow} />
            <Text style={{ color: colors.yellow, fontWeight: '800', marginLeft: 6 }}>The idea</Text>
          </View>
          <Text style={s.body}>{topic.blurb}</Text>
        </View>

        <Text style={[s.h2, { marginBottom: 8 }]}>In {lang.name}</Text>
        <Text style={[s.body, { color: colors.muted, marginBottom: 12 }]}>{note}</Text>
        <CodeBlock code={code} label={`example.${lang.key === 'cpp' ? 'cpp' : lang.key === 'js' ? 'js' : lang.key === 'csharp' ? 'cs' : lang.key === 'python' ? 'py' : lang.key}`} />

        <View style={{ marginTop: 14, backgroundColor: '#05080F', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.border }}>
          <Text style={{ color: colors.teal, fontSize: 11, fontWeight: '800', marginBottom: 6 }}>▶ OUTPUT</Text>
          <Text style={{ color: '#D1FAE5', fontFamily: 'Courier', fontSize: 13, lineHeight: 20 }}>{out}</Text>
        </View>
      </Fade>

      <Pressy
        onPress={() => p.toggleLesson(langKey, topicId)}
        accessibilityLabel={done ? 'Mark lesson incomplete' : 'Mark lesson complete'}
        accessibilityHint={done ? 'Removes completion from your progress' : 'Completes this lesson and awards 10 XP'}
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: done ? colors.surface2 : colors.blue,
          borderColor: done ? colors.teal : '#78A0FF',
          borderWidth: 1,
          padding: 16,
          borderRadius: 14,
          minHeight: 54,
          marginTop: 22,
        }}>
        <Ionicons name={done ? 'checkmark-circle' : 'checkmark-circle-outline'} size={20} color="#fff" />
        <Text style={{ color: '#fff', fontWeight: '800', marginLeft: 8 }}>
          {done ? 'Completed · tap to undo' : 'Mark lesson complete'}
        </Text>
        {!done && (
          <View style={{ backgroundColor: 'rgba(8, 12, 22, 0.24)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, marginLeft: 10 }}>
            <Text style={{ color: '#fff', fontSize: 12, fontWeight: '800' }}>+10 XP</Text>
          </View>
        )}
      </Pressy>

      <View style={[s.between, { marginTop: 14 }]}>
        {prev ? (
          <Pressy
            onPress={() => go(prev)}
            accessibilityLabel={`Go to previous lesson: ${prev.title}`}
            style={[s.card, s.row, { paddingVertical: 12 }]}>
            <Ionicons name="arrow-back" size={16} color={colors.muted} />
            <Text style={{ color: colors.muted, marginLeft: 6, fontWeight: '700' }}>Previous</Text>
          </Pressy>
        ) : <View />}
        {next ? (
          <Pressy
            onPress={() => go(next)}
            accessibilityLabel={`Go to next lesson: ${next.title}`}
            style={[s.card, s.row, { paddingVertical: 12 }]}>
            <Text style={{ color: '#fff', marginRight: 6, fontWeight: '700' }}>Next: {next.title}</Text>
            <Ionicons name="arrow-forward" size={16} color="#fff" />
          </Pressy>
        ) : <View />}
      </View>
    </ScrollView>
  );
}
