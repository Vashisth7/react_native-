import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { getTopic } from '../data/topics';
import { getProblemsByTopic } from '../data/problems';
import { EXAMPLE_LANGUAGES, getTopicExampleSolutions } from '../data/topicExampleSolutions';
import CodeBlock from '../components/CodeBlock';
import { s, Pressy, Fade, Chip } from '../components/ui';

export default function TopicDetailScreen({ route, navigation }) {
  const topic = getTopic(route.params.topicId);
  const count = getProblemsByTopic(topic.id).length;
  const [tab, setTab] = useState('notes');
  const [exampleIndex, setExampleIndex] = useState(0);
  const [language, setLanguage] = useState('cpp');
  const example = topic.examples[exampleIndex];
  const solutions = example.solutions || getTopicExampleSolutions(topic.id, exampleIndex);
  const availableLanguages = EXAMPLE_LANGUAGES.filter((item) => solutions?.[item.key]);
  const code = solutions?.[language] || example.code;

  useEffect(() => {
    navigation.setOptions({ title: topic.title });
  }, [navigation, topic.title]);

  return (
    <View style={s.page}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 18, paddingTop: 22, paddingBottom: count ? 110 : 30 }}>
        <View style={{ width: '100%', maxWidth: 860, alignSelf: 'center' }}>
          <Text style={[s.h1, { fontSize: 28 }]}>{topic.title}</Text>
          <Text style={[s.sub, { marginTop: 5, marginBottom: 20, fontSize: 13 }]}>{topic.summary}</Text>

          <View style={{ flexDirection: 'row', marginBottom: 18 }}>
            <Chip label="Notes" active={tab === 'notes'} color={topic.color} onPress={() => setTab('notes')} />
            <Chip label="Code examples" active={tab === 'examples'} color={topic.color} onPress={() => setTab('examples')} />
          </View>

          {tab === 'notes' ? (
            <Fade key="notes">
              {topic.notes.map((note, index) => (
                <View key={index} style={[s.card, { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12, padding: 18 }]}>
                  <View style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: colors.bg,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 14,
                  }}>
                    <Ionicons
                      name={index === 0 ? 'albums-outline' : index === 1 ? 'flash-outline' : 'navigate-outline'}
                      size={19}
                      color={topic.color}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: colors.text, fontSize: 15, fontWeight: '800', marginBottom: 5 }}>
                      {index === 0 ? 'Key idea' : index === 1 ? 'Complexity' : 'Common pattern'}
                    </Text>
                    <Text style={[s.body, { color: colors.muted, fontSize: 13 }]}>{note}</Text>
                  </View>
                </View>
              ))}
            </Fade>
          ) : (
            <Fade key={`example-${exampleIndex}-${language}`}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
                {topic.examples.map((item, index) => (
                  <Chip
                    key={item.title}
                    label={item.title}
                    active={exampleIndex === index}
                    color={topic.color}
                    onPress={() => {
                      setExampleIndex(index);
                      setLanguage('cpp');
                    }}
                  />
                ))}
              </ScrollView>

              {availableLanguages.length > 1 && (
                <View style={{ marginBottom: 14 }}>
                  <Text style={[s.sub, { marginBottom: 8 }]}>LANGUAGE</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {availableLanguages.map((item) => (
                      <Chip
                        key={item.key}
                        label={item.label}
                        active={language === item.key}
                        color={topic.color}
                        onPress={() => setLanguage(item.key)}
                      />
                    ))}
                  </ScrollView>
                </View>
              )}

              <View style={[s.card, { padding: 0, overflow: 'hidden', marginBottom: 14 }]}>
                <View style={{
                  minHeight: 52,
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                  backgroundColor: colors.surface2,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border,
                }}>
                  <Text style={{ color: colors.text, fontWeight: '800', fontSize: 15, flex: 1 }}>{example.title}</Text>
                  <Text style={{ color: topic.color, fontSize: 12, fontWeight: '700' }}>
                    {EXAMPLE_LANGUAGES.find((item) => item.key === language)?.label || 'C++'}
                  </Text>
                </View>
                <CodeBlock
                  code={code}
                  label={language === 'javascript' ? 'example.js' : language === 'python' ? 'example.py' : language === 'csharp' ? 'example.cs' : `example.${language}`}
                />
                <View style={{ backgroundColor: colors.surface2, padding: 16, borderTopWidth: 1, borderTopColor: colors.border }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 7 }}>
                    <Ionicons name="bulb-outline" size={17} color={colors.yellow} />
                    <Text style={{ color: topic.color, fontWeight: '800', marginLeft: 7 }}>How this works</Text>
                  </View>
                  <Text style={[s.body, { color: colors.muted, fontSize: 13 }]}>{example.explain}</Text>
                </View>
              </View>
            </Fade>
          )}
        </View>
      </ScrollView>

      {count > 0 && (
        <Pressy
          onPress={() => navigation.navigate('PracticeList', { topicId: topic.id })}
          accessibilityLabel={`Open practice questions for ${topic.title}`}
          accessibilityHint={`${count} practice questions available`}
          outer={{ position: 'absolute', bottom: 24, left: 18, right: 18 }}
          style={{ backgroundColor: colors.blue, padding: 16, minHeight: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontWeight: '800' }}>Practice Questions ({count})</Text>
        </Pressy>
      )}
    </View>
  );
}
