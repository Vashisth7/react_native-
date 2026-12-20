import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getProblem, LANGUAGES } from '../data/problems';
import { getTopic } from '../data/topics';
import { useProgress } from '../context/ProgressContext';
import CodeBlock from '../components/CodeBlock';
import { s, Pressy, Fade, Chip } from '../components/ui';

const diffColor = { Easy: colors.teal, Medium: colors.orange, Hard: colors.danger };

export default function ProblemDetailScreen({ route, navigation }) {
  const problem = getProblem(route.params.problemId);
  const p = useProgress();
  const [hint, setHint] = useState(false);
  const [sol, setSol] = useState(false);
  const solved = p.isSolved(problem.id);
  const saved = p.isBookmarked(problem.id);

  useEffect(() => {
    navigation.setOptions({
      title: 'Problem',
      headerRight: () => (
        <Pressable
          onPress={() => p.toggleBookmark(problem.id)}
          accessibilityRole="button"
          accessibilityLabel={saved ? 'Remove problem from saved problems' : 'Save problem'}
          accessibilityState={{ selected: saved }}
          hitSlop={10}
          style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name={saved ? 'star' : 'star-outline'} size={22} color={saved ? colors.yellow : '#fff'} />
        </Pressable>
      ),
    });
  }, [saved]);

  return (
    <ScrollView style={s.page} contentContainerStyle={{ padding: 18, paddingBottom: 50 }} showsVerticalScrollIndicator={false}>
      <Text style={s.h1}>{problem.title}</Text>
      <View style={[s.row, { marginTop: 8 }]}>
        <Text style={{ color: diffColor[problem.difficulty], fontWeight: '800' }}>{problem.difficulty}</Text>
        <Text style={{ color: colors.muted }}>  ·  {getTopic(problem.topic).title}</Text>
      </View>

      <View style={[s.card, { marginTop: 16 }]}>
        <Text style={s.body}>{problem.description}</Text>
      </View>

      <Pressy
        onPress={() => setHint(!hint)}
        accessibilityLabel={hint ? 'Hide approach' : 'Show approach'}
        accessibilityState={{ expanded: hint }}
        outer={{ marginTop: 14 }}
        style={[s.card, s.row, { borderColor: colors.blue }]}>
        <Ionicons name="bulb-outline" size={20} color={colors.blue} />
        <Text style={{ color: colors.blue, fontWeight: '800', flex: 1, marginLeft: 8 }}>{hint ? 'Hide approach' : 'Stuck? Show approach'}</Text>
        <Ionicons name={hint ? 'chevron-up' : 'chevron-down'} size={18} color={colors.blue} />
      </Pressy>
      {hint && (
        <Fade style={[s.card, { marginTop: 8 }]}>
          <Text style={s.body}>{problem.approach}</Text>
          <Text style={[s.sub, { marginTop: 10, fontSize: 13 }]}>Time {problem.time}   ·   Space {problem.space}</Text>
        </Fade>
      )}

      <Pressy
        onPress={() => setSol(!sol)}
        accessibilityLabel={sol ? 'Hide solution' : 'Show solution'}
        accessibilityState={{ expanded: sol }}
        outer={{ marginTop: 14 }}
        style={[s.card, s.row, { borderColor: colors.teal }]}>
        <Ionicons name="code-slash" size={20} color={colors.teal} />
        <Text style={{ color: colors.teal, fontWeight: '800', flex: 1, marginLeft: 8 }}>{sol ? 'Hide solution' : 'Show solution'}</Text>
        <Ionicons name={sol ? 'chevron-up' : 'chevron-down'} size={18} color={colors.teal} />
      </Pressy>
      {sol && (
        <Fade style={{ marginTop: 10 }}>
          <View style={{ flexDirection: 'row', marginBottom: 12 }}>
            {LANGUAGES.map((l) => <Chip key={l.key} label={l.label} active={p.lang === l.key} color={colors.teal} onPress={() => p.setLang(l.key)} />)}
          </View>
          <CodeBlock code={problem.solutions[p.lang]} label={LANGUAGES.find((l) => l.key === p.lang).label} />
          <View style={[s.card, { marginTop: 12 }]}>
            <Text style={{ color: colors.teal, fontWeight: '800', marginBottom: 6 }}>Code explanation</Text>
            <Text style={s.body}>{problem.approach}</Text>
          </View>
        </Fade>
      )}

      <Pressy
        onPress={() => p.toggleSolved(problem.id)}
        accessibilityLabel={solved ? 'Mark problem unsolved' : 'Mark problem solved'}
        accessibilityState={{ selected: solved }}
        style={{ backgroundColor: solved ? colors.surface2 : colors.blue, padding: 16, borderRadius: 16, alignItems: 'center', marginTop: 24 }}>
        <Text style={{ color: '#fff', fontWeight: '800' }}>{solved ? '✓ Solved (tap to undo)' : 'Mark as Solved  +20 XP'}</Text>
      </Pressy>
    </ScrollView>
  );
}
