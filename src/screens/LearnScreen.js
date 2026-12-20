import React, { useState } from 'react';
import { Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { TOPICS } from '../data/topics';
import { getProblemsByTopic } from '../data/problems';
import { useProgress } from '../context/ProgressContext';
import { s, Pressy, Fade, Bar, SearchBar } from '../components/ui';

// "DSA" tab: all data-structure & algorithm topics
export default function LearnScreen({ navigation }) {
  const { mastery } = useProgress();
  const [q, setQ] = useState('');
  const list = TOPICS.filter((t) => (t.title + t.summary).toLowerCase().includes(q.toLowerCase()));

  return (
    <SafeAreaView style={s.page} edges={['top']}>
      <FlatList
        data={list}
        keyExtractor={(t) => t.id}
        contentContainerStyle={{ padding: 18, paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Text style={s.h1}>DSA Topics</Text>
            <Text style={[s.sub, { marginBottom: 16, fontSize: 13 }]}>Arrays to Dynamic Programming — notes, code and practice.</Text>
            <SearchBar value={q} onChangeText={setQ} placeholder="Search topics…" />
          </View>
        }
        renderItem={({ item, index }) => (
          <Fade delay={index * 50}>
            <Pressy
              onPress={() => navigation.navigate('TopicDetail', { topicId: item.id })}
              accessibilityLabel={`Open ${item.title}, ${mastery[item.id]} percent mastery`}
              accessibilityHint="Opens topic notes, code examples, and practice questions"
              outer={{ marginBottom: 12 }}
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderWidth: 1,
                borderRadius: 20,
                padding: 16,
              }}>
              <View style={[s.row, { marginBottom: 12 }]}>
                <View style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  backgroundColor: `${item.color}22`,
                  borderColor: `${item.color}55`,
                  borderWidth: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 12,
                }}>
                  <Ionicons name="git-network-outline" size={21} color={item.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.text, fontWeight: '800', fontSize: 16 }}>{item.title}</Text>
                  <Text style={[s.sub, { marginTop: 3 }]} numberOfLines={1}>{item.summary}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', marginLeft: 8 }}>
                  <Text style={{ color: item.color, fontWeight: '900', fontSize: 17 }}>{mastery[item.id]}%</Text>
                  <Text style={{ color: colors.muted, fontSize: 10, marginTop: 1 }}>MASTERED</Text>
                </View>
              </View>
              <Bar value={mastery[item.id]} color={item.color} height={7} />
              <View style={[s.between, { marginTop: 12 }]}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: colors.surface2,
                  borderRadius: 9,
                  paddingHorizontal: 9,
                  paddingVertical: 6,
                }}>
                  <Ionicons name="code-slash-outline" size={14} color={colors.muted} />
                  <Text style={{ color: colors.muted, fontSize: 11, fontWeight: '700', marginLeft: 6 }}>
                    {getProblemsByTopic(item.id).length} practice problems
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ color: colors.blue, fontSize: 12, fontWeight: '800', marginRight: 4 }}>Open topic</Text>
                  <Ionicons name="arrow-forward-circle" size={20} color={colors.blue} />
                </View>
              </View>
            </Pressy>
          </Fade>
        )}
      />
    </SafeAreaView>
  );
}
