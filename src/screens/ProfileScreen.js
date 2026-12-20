import React, { useEffect, useState } from 'react';
import { Text, View, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
import { LANGS } from '../data/languages';
import { PROBLEMS, getProblem } from '../data/problems';
import { useProgress } from '../context/ProgressContext';
import { s, Pressy, Bar } from '../components/ui';

export default function ProfileScreen({ navigation }) {
  const p = useProgress();
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(p.name);
  const [nameError, setNameError] = useState('');

  useEffect(() => {
    setDraftName(p.name);
  }, [p.name]);

  const saved = Object.keys(p.bookmarks || {}).map(getProblem).filter(Boolean);
  const badges = [
    { name: 'First Lesson', icon: 'school-outline', ok: p.lessonsDone >= 1 },
    { name: '10 Lessons', icon: 'book-outline', ok: p.lessonsDone >= 10 },
    { name: 'Language Master', icon: 'ribbon-outline', ok: LANGS.some((lang) => p.langProgress(lang.key) === 100) },
    { name: 'First Solve', icon: 'checkmark-done-outline', ok: p.solvedCount >= 1 },
    { name: '10 Solved', icon: 'flame-outline', ok: p.solvedCount >= 10 },
    { name: 'All Problems', icon: 'trophy-outline', ok: p.solvedCount >= PROBLEMS.length },
    { name: '3-Day Streak', icon: 'flash-outline', ok: p.streak >= 3 },
    { name: 'Level 5', icon: 'star-outline', ok: p.level >= 5 },
  ];

  const saveName = () => {
    const name = draftName.trim();
    if (!name) {
      setNameError('Enter a name before saving.');
      return;
    }
    p.setName(name);
    setNameError('');
    setEditingName(false);
  };

  const cancelNameEdit = () => {
    setDraftName(p.name);
    setNameError('');
    setEditingName(false);
  };

  return (
    <SafeAreaView style={s.page} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 120 }} keyboardShouldPersistTaps="handled">
        <View style={[s.between, { marginBottom: 16 }]}>
          <View>
            <Text style={s.h1}>My Profile</Text>
            <Text style={[s.sub, { marginTop: 4, fontSize: 13 }]}>Your learning journey at a glance.</Text>
          </View>
          <View style={{
            width: 42,
            height: 42,
            borderRadius: 14,
            backgroundColor: colors.surface2,
            borderWidth: 1,
            borderColor: colors.border,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Ionicons name="person-outline" size={20} color={colors.blue} />
          </View>
        </View>

        <LinearGradient
          colors={gradients.hero}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: 24, padding: 20 }}>
          <View style={s.row}>
            <View style={{
              width: 62,
              height: 62,
              borderRadius: 22,
              backgroundColor: 'rgba(255,255,255,0.2)',
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.35)',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Text style={{ color: '#fff', fontSize: 25, fontWeight: '900' }}>
                {(editingName ? draftName : p.name).trim()[0]?.toUpperCase() || '?'}
              </Text>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              {editingName ? (
                <TextInput
                  autoFocus
                  value={draftName}
                  onChangeText={(value) => {
                    setDraftName(value);
                    setNameError('');
                  }}
                  maxLength={24}
                  placeholder="Your name"
                  placeholderTextColor="rgba(255,255,255,0.65)"
                  accessibilityLabel="Profile name"
                  accessibilityHint="Enter the name to use in your profile"
                  returnKeyType="done"
                  onSubmitEditing={saveName}
                  style={{
                    color: '#fff',
                    fontSize: 18,
                    fontWeight: '800',
                    paddingHorizontal: 10,
                    paddingVertical: 8,
                    borderRadius: 10,
                    borderWidth: 1,
                    borderColor: 'rgba(255,255,255,0.55)',
                    backgroundColor: 'rgba(8,12,22,0.15)',
                  }}
                />
              ) : (
                <Text numberOfLines={1} style={{ color: '#fff', fontSize: 20, fontWeight: '900' }}>{p.name}</Text>
              )}
              <Text style={{ color: 'rgba(255,255,255,0.82)', fontSize: 12, marginTop: 5 }}>
                Level {p.level} learner
              </Text>
            </View>
            {!editingName && (
              <Pressy
                onPress={() => setEditingName(true)}
                accessibilityLabel="Edit profile name"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 13,
                  backgroundColor: 'rgba(8,12,22,0.18)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.3)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Ionicons name="create-outline" size={19} color="#fff" />
              </Pressy>
            )}
          </View>

          {editingName && (
            <View style={{ marginTop: 12 }}>
              {!!nameError && (
                <Text
                  accessibilityLiveRegion="polite"
                  style={{ color: '#FFE0E0', fontSize: 12, marginBottom: 8 }}>
                  {nameError}
                </Text>
              )}
              <View style={[s.row, { justifyContent: 'flex-end' }]}>
                <Pressy
                  onPress={cancelNameEdit}
                  accessibilityLabel="Cancel profile edit"
                  style={{
                    minHeight: 40,
                    paddingHorizontal: 14,
                    borderRadius: 11,
                    backgroundColor: 'rgba(8,12,22,0.18)',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 8,
                  }}>
                  <Text style={{ color: '#fff', fontWeight: '700' }}>Cancel</Text>
                </Pressy>
                <Pressy
                  onPress={saveName}
                  accessibilityLabel="Save profile name"
                  style={{
                    minHeight: 40,
                    paddingHorizontal: 14,
                    borderRadius: 11,
                    backgroundColor: '#fff',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text style={{ color: colors.blue, fontWeight: '800' }}>Save changes</Text>
                </Pressy>
              </View>
            </View>
          )}

          <View style={[s.between, { marginTop: 20, marginBottom: 8 }]}>
            <Text style={{ color: '#fff', fontWeight: '800' }}>Level progress</Text>
            <Text style={{ color: '#fff', fontWeight: '800' }}>{p.xp} XP</Text>
          </View>
          <Bar value={p.levelPct} color="#fff" height={8} />
          <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 11, marginTop: 7 }}>
            {100 - p.levelPct} XP to Level {p.level + 1}
          </Text>
        </LinearGradient>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>
          {[
            { value: p.streak, label: 'Day streak', icon: 'flame-outline', tint: colors.orange },
            { value: p.lessonsDone, label: 'Lessons', icon: 'book-outline', tint: colors.blue },
            { value: p.solvedCount, label: 'Solved', icon: 'checkmark-circle-outline', tint: colors.teal },
          ].map((stat) => (
            <View key={stat.label} style={{
              width: '31.5%',
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: 1,
              borderRadius: 18,
              paddingVertical: 15,
              alignItems: 'center',
            }}>
              <Ionicons name={stat.icon} size={20} color={stat.tint} />
              <Text style={{ color: colors.text, fontSize: 21, fontWeight: '900', marginTop: 7 }}>{stat.value}</Text>
              <Text style={{ color: colors.muted, fontSize: 11, marginTop: 3 }}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={[s.card, {
          marginTop: 14,
          backgroundColor: colors.surface,
          borderColor: colors.purple,
          borderRadius: 19,
          padding: 18,
        }]}>
          <View style={[s.row, { marginBottom: 10 }]}>
            <Ionicons name="rocket-outline" size={19} color={colors.purple} />
            <Text style={{ color: colors.purple, fontSize: 12, fontWeight: '900', marginLeft: 8 }}>
              PHASE 2 · COMING SOON
            </Text>
          </View>
          <Text style={{ color: colors.text, fontSize: 15, fontWeight: '800', marginBottom: 6 }}>
            We are working on backend integration!
          </Text>
          <Text style={{ color: colors.muted, fontSize: 12, lineHeight: 18 }}>
            Right now, your progress is saved locally on this device. In the next update, we will introduce user authentication and cloud sync so you can save your streak across all devices.
          </Text>
        </View>

        <View style={[s.between, { marginTop: 26, marginBottom: 12 }]}>
          <View>
            <Text style={s.h2}>Language progress</Text>
            <Text style={s.sub}>Your foundation lessons by language.</Text>
          </View>
          <Ionicons name="code-slash-outline" size={20} color={colors.blue} />
        </View>
        <View style={[s.card, { padding: 16 }]}>
          {LANGS.map((lang, index) => {
            const progress = p.langProgress(lang.key);
            return (
              <View key={lang.key} style={{ marginBottom: index === LANGS.length - 1 ? 0 : 16 }}>
                <View style={[s.between, { marginBottom: 7 }]}>
                  <View style={s.row}>
                    <View style={{
                      width: 28,
                      height: 28,
                      borderRadius: 9,
                      backgroundColor: `${lang.colors[0]}22`,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 9,
                    }}>
                      <Text style={{ color: lang.colors[0], fontSize: 10, fontWeight: '900' }}>{lang.logo}</Text>
                    </View>
                    <Text style={{ color: colors.text, fontWeight: '700', fontSize: 13 }}>{lang.name}</Text>
                  </View>
                  <Text style={{ color: lang.colors[0], fontWeight: '800', fontSize: 12 }}>{progress}%</Text>
                </View>
                <Bar value={progress} color={lang.colors[0]} height={6} />
              </View>
            );
          })}
        </View>

        <View style={[s.between, { marginTop: 26, marginBottom: 12 }]}>
          <View>
            <Text style={s.h2}>Achievements</Text>
            <Text style={s.sub}>Keep learning to unlock more badges.</Text>
          </View>
          <Ionicons name="trophy-outline" size={20} color={colors.yellow} />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {badges.map((badge) => (
            <View
              key={badge.name}
              style={{
                width: '48.5%',
                minHeight: 92,
                marginBottom: 10,
                padding: 13,
                backgroundColor: colors.surface,
                borderRadius: 17,
                borderWidth: 1,
                borderColor: badge.ok ? `${colors.yellow}88` : colors.border,
                flexDirection: 'row',
                alignItems: 'center',
                opacity: badge.ok ? 1 : 0.62,
              }}>
              <View style={{
                width: 38,
                height: 38,
                borderRadius: 13,
                backgroundColor: badge.ok ? `${colors.yellow}20` : colors.surface2,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 10,
              }}>
                <Ionicons name={badge.icon} size={19} color={badge.ok ? colors.yellow : colors.muted} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontWeight: '800', fontSize: 11 }} numberOfLines={2}>{badge.name}</Text>
                <Text style={{ color: badge.ok ? colors.yellow : colors.muted, fontSize: 10, marginTop: 4 }}>
                  {badge.ok ? 'Unlocked' : 'In progress'}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={[s.between, { marginTop: 18, marginBottom: 12 }]}>
          <View>
            <Text style={s.h2}>Saved problems</Text>
            <Text style={s.sub}>{saved.length ? `${saved.length} saved for later` : 'Bookmark a problem to find it here.'}</Text>
          </View>
          <Ionicons name="bookmark-outline" size={19} color={colors.blue} />
        </View>
        {saved.length > 0 && saved.map((problem) => (
          <Pressy
            key={problem.id}
            onPress={() => navigation.navigate('ProblemDetail', { problemId: problem.id })}
            accessibilityLabel={`Open saved problem ${problem.title}`}
            outer={{ marginBottom: 8 }}
            style={[s.card, s.row, { minHeight: 54, borderRadius: 15 }]}>
            <Ionicons name="bookmark" size={17} color={colors.yellow} />
            <Text style={{ color: colors.text, fontWeight: '700', marginLeft: 10, flex: 1 }}>{problem.title}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </Pressy>
        ))}

        <Pressy
          onPress={p.reset}
          accessibilityLabel="Reset all progress"
          accessibilityHint="Clears your lesson, problem, and profile progress"
          outer={{ marginTop: 18 }}
          style={{
            minHeight: 52,
            backgroundColor: '#25151D',
            borderColor: `${colors.danger}66`,
            borderWidth: 1,
            borderRadius: 14,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Ionicons name="refresh-outline" size={17} color={colors.danger} />
          <Text style={{ color: colors.danger, fontWeight: '800', marginLeft: 8 }}>Reset all progress</Text>
        </Pressy>
      </ScrollView>
    </SafeAreaView>
  );
}
