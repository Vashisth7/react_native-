import React, { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { LANGS, FOUNDATION_TOPICS } from '../data/languages';
import { useProgress } from '../context/ProgressContext';
import { s, Pressy, Fade, Bar, SearchBar } from '../components/ui';

export default function FoundationsScreen({ navigation }) {
  const p = useProgress();
  const [q, setQ] = useState('');
  const list = LANGS.filter((l) => (l.name + l.tag).toLowerCase().includes(q.toLowerCase()));

  return (
    <SafeAreaView style={s.page} edges={['top']}>
      <FlatList
        data={list}
        numColumns={2}
        keyExtractor={(l) => l.key}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ padding: 18, paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Text style={s.h1}>Learn Foundations</Text>
            <Text style={[s.sub, { marginBottom: 16, fontSize: 13 }]}>
              {FOUNDATION_TOPICS.length} core topics in every language, each with code and output.
            </Text>
            <SearchBar value={q} onChangeText={setQ} placeholder="Search a language…" />
          </View>
        }
        ListEmptyComponent={<Text style={{ color: colors.muted, textAlign: 'center', marginTop: 40 }}>No language found</Text>}
        renderItem={({ item, index }) => (
          <Fade delay={index * 70} style={{ width: '48%', marginBottom: 14 }}>
            <Pressy
              onPress={() => navigation.navigate('Language', { langKey: item.key })}
              accessibilityLabel={`Open ${item.name} foundations`}
              accessibilityHint={`${p.langProgress(item.key)} percent complete`}
              style={{ borderRadius: 22, overflow: 'hidden' }}>
              <LinearGradient colors={item.colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 16, minHeight: 170, justifyContent: 'space-between' }}>
                <Text style={{ color: '#fff', fontSize: 34, fontWeight: '900' }}>{item.logo}</Text>
                <View>
                  <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>{item.name}</Text>
                  <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 11, marginTop: 2 }} numberOfLines={2}>{item.tag}</Text>
                  <View style={{ marginTop: 10 }}><Bar value={p.langProgress(item.key)} color="#fff" height={6} /></View>
                  <Text style={{ color: '#fff', fontSize: 11, marginTop: 4 }}>
                    {Math.round((p.langProgress(item.key) / 100) * FOUNDATION_TOPICS.length)}/{FOUNDATION_TOPICS.length} lessons
                  </Text>
                </View>
              </LinearGradient>
            </Pressy>
          </Fade>
        )}
      />
    </SafeAreaView>
  );
}
