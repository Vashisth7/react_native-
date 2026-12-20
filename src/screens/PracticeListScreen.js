import React, { useState } from 'react';
import { Text, View, FlatList, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getTopic } from '../data/topics';
import { PROBLEMS, getProblemsByTopic } from '../data/problems';
import { useProgress } from '../context/ProgressContext';
import { s, Pressy, Fade, Chip, SearchBar } from '../components/ui';

const diffColor = { Easy: colors.teal, Medium: colors.orange, Hard: colors.danger };
const FILTERS = ['All', 'Easy', 'Medium', 'Unsolved', 'Saved'];

// Used as the "Practice" tab (all problems) and as a stack screen (one topic).
export default function PracticeListScreen({ route, navigation }) {
  const topicId = route?.params?.topicId;
  const base = topicId ? getProblemsByTopic(topicId) : PROBLEMS;
  const p = useProgress();
  const [q, setQ] = useState('');
  const [f, setF] = useState('All');

  const data = base.filter((x) => {
    if (!x.title.toLowerCase().includes(q.toLowerCase())) return false;
    if (f === 'Easy' || f === 'Medium') return x.difficulty === f;
    if (f === 'Unsolved') return !p.isSolved(x.id);
    if (f === 'Saved') return p.isBookmarked(x.id);
    return true;
  });

  return (
    <SafeAreaView style={s.page} edges={topicId ? [] : ['top']}>
      <FlatList
        data={data}
        keyExtractor={(x) => x.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 18, paddingBottom: 120 }}
        ListHeaderComponent={
          <View>
            <Text style={s.h1}>{topicId ? getTopic(topicId).title : 'Practice'}</Text>
            <Text style={[s.sub, { marginBottom: 14, fontSize: 13 }]}>
              {topicId ? `${base.length} problems` : `${p.solvedCount}/${PROBLEMS.length} solved`} · solutions in C++, Java & Python
            </Text>
            <SearchBar value={q} onChangeText={setQ} placeholder="Search problems…" />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>
              {FILTERS.map((x) => <Chip key={x} label={x} active={f === x} onPress={() => setF(x)} />)}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={<Text style={{ color: colors.muted, textAlign: 'center', marginTop: 40 }}>Nothing here yet</Text>}
        renderItem={({ item, index }) => {
          const solved = p.isSolved(item.id);
          return (
            <Fade delay={Math.min(index, 8) * 40}>
              <Pressy
                onPress={() => navigation.navigate('ProblemDetail', { problemId: item.id })}
                accessibilityLabel={`Open ${item.title}`}
                accessibilityHint={`${item.difficulty} difficulty problem`}
                accessibilityState={{ selected: solved }}
                outer={{ marginBottom: 10 }}
                style={[s.card, s.row, { borderColor: solved ? colors.teal : colors.border }]}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: '#fff', fontWeight: '700', fontSize: 15 }}>{item.title}</Text>
                  <Text style={{ color: diffColor[item.difficulty], fontSize: 12, marginTop: 3 }}>
                    {item.difficulty} · {getTopic(item.topic).title}
                  </Text>
                </View>
                <Pressy
                  onPress={() => p.toggleBookmark(item.id)}
                  accessibilityLabel={p.isBookmarked(item.id) ? `Remove ${item.title} from saved problems` : `Save ${item.title}`}
                  accessibilityState={{ selected: p.isBookmarked(item.id) }}
                  outer={{ marginRight: 8 }}
                  scale={0.92}
                  style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons
                    name={p.isBookmarked(item.id) ? 'star' : 'star-outline'}
                    size={20}
                    color={p.isBookmarked(item.id) ? colors.yellow : colors.muted}
                  />
                </Pressy>
                <Ionicons name={solved ? 'checkmark-circle' : 'chevron-forward'} size={22} color={solved ? colors.teal : colors.muted} />
              </Pressy>
            </Fade>
          );
        }}
      />
    </SafeAreaView>
  );
}
