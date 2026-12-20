import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
import { TOPICS } from '../data/topics';
import { PROBLEMS } from '../data/problems';
import { LANGS, FOUNDATION_TOPICS, getLang } from '../data/languages';
import { useProgress } from '../context/ProgressContext';
import {
  s, Pressy, Fade, Bar, Ring, ScoreChart,
  SectionHeader, SubjectCard, RecoCard,
} from '../components/ui';

const greet = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 21) return 'Good evening';
  return 'Good night';
};

export default function HomeScreen({ navigation }) {
  const p = useProgress();

  // ── Safe daily pick ────────────────────────────────────────────
  const daily = PROBLEMS[new Date().getDate() % PROBLEMS.length];

  // ── Safe last session lookups ─────────────────────────────────
  const lastLang  = p?.last ? getLang(p.last.lang) : null;
  const lastTopic = p?.last
    ? FOUNDATION_TOPICS.find((t) => t.id === p.last.topic) ?? null
    : null;

  // ── Safe weakest array (prevents crashes) ─────────────────────
  const weakest = Array.isArray(p?.weakest) ? p.weakest : [];

  // ── Guarded stats (fall back to 0 if context not ready) ───────
  const streak      = p?.streak      ?? 0;
  const level       = p?.level       ?? 1;
  const name        = p?.name        ?? 'Learner';
  const weekGoal    = p?.WEEK_GOAL   ?? 5;
  const activity    = p?.activity    ?? 0;
  const overall     = p?.overall     ?? 0;
  const lessonsDone = p?.lessonsDone ?? 0;
  const solvedCount = p?.solvedCount ?? 0;
  const history     = p?.history     ?? [];
  const mastery     = p?.mastery     ?? {};

  const langProgress = (key) =>
    typeof p?.langProgress === 'function' ? p.langProgress(key) : 0;

  const resume = () => {
    if (lastLang && p?.last) {
      navigation.navigate('Lesson', {
        langKey: p.last.lang,
        topicId: p.last.topic,
      });
    } else {
      navigation.navigate('Language', { langKey: 'python' });
    }
  };

  const actions = [
    { label: 'Foundations', icon: 'school',       color: colors.purple, go: () => navigation.navigate('Foundations') },
    { label: 'DSA',         icon: 'git-network',  color: colors.blue,   go: () => navigation.navigate('DSA') },
    { label: 'Practice',    icon: 'code-slash',   color: colors.teal,   go: () => navigation.navigate('Practice') },
    { label: 'Daily',       icon: 'flash',        color: colors.orange, go: () => navigation.navigate('ProblemDetail', { problemId: daily.id }) },
  ];

  return (
    <SafeAreaView style={s.page} edges={['top']}>
      <ScrollView
        contentContainerStyle={{ padding: 18, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <Fade>
          <View style={[s.between, { marginBottom: 18 }]}>
            <View style={s.row}>
              <LinearGradient colors={gradients.hero} style={st.avatar}>
                <Text style={{ color: '#fff', fontWeight: '800', fontSize: 18 }}>
                  {name[0]?.toUpperCase() ?? '?'}
                </Text>
              </LinearGradient>
              <View style={{ marginLeft: 12 }}>
                <Text style={s.sub}>{greet()} 👋</Text>
                <Text style={{ color: '#fff', fontWeight: '800', fontSize: 18 }}>{name}</Text>
              </View>
            </View>
            <View style={s.row}>
              <View style={st.pill}>
                <Text style={{ color: colors.orange, fontWeight: '800' }}>🔥 {streak}</Text>
              </View>
              <View style={[st.pill, { marginLeft: 8 }]}>
                <Text style={{ color: colors.yellow, fontWeight: '800' }}>⭐ Lv {level}</Text>
              </View>
            </View>
          </View>
        </Fade>

        {/* ── Continue learning hero ─────────────────────────── */}
        <Fade delay={80}>
          <LinearGradient
            colors={lastLang?.colors ?? gradients.hero}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={st.hero}
          >
            <Text style={{ color: 'rgba(255,255,255,0.8)', fontWeight: '700', fontSize: 12 }}>
              {lastLang && lastTopic ? 'CONTINUE LEARNING' : 'START YOUR JOURNEY'}
            </Text>
            <Text style={{ color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 6 }}>
              {lastLang && lastTopic
                ? `${lastLang.name} · ${lastTopic.title}`
                : 'Learn with Vashisth'}
            </Text>
            <Text style={{ color: 'rgba(255,255,255,0.85)', marginTop: 4 }}>
              {lastLang
                ? 'Pick up right where you left off.'
                : 'C, C++, Java, JavaScript, Python & C#'}
            </Text>
            <Pressy onPress={resume} style={st.heroBtn}>
              <Text style={{ fontWeight: '800', color: '#18213A' }}>
                {lastLang ? 'Resume' : 'Start with Python'}
              </Text>
              <Ionicons name="arrow-forward" size={16} color="#18213A" style={{ marginLeft: 6 }} />
            </Pressy>
            <Ionicons
              name="code-slash"
              size={110}
              color="rgba(255,255,255,0.12)"
              style={{ position: 'absolute', right: 10, bottom: 0 }}
            />
          </LinearGradient>
        </Fade>

        {/* ── Weekly goal ────────────────────────────────────── */}
        <Fade delay={140} style={{ marginTop: 16 }}>
          <View style={s.card}>
            <View style={s.between}>
              <Text style={s.h2}>
                Weekly goal <Text style={s.sub}>({weekGoal} lessons or problems)</Text>
              </Text>
              <Text style={{ color: colors.blue, fontWeight: '800' }}>
                {Math.min(activity, weekGoal)}/{weekGoal}
              </Text>
            </View>
            <View style={{ marginTop: 12 }}>
              <Bar
                value={weekGoal > 0 ? Math.min(100, (activity / weekGoal) * 100) : 0}
                color={colors.blue}
              />
            </View>
          </View>
        </Fade>

        {/* ── Quick actions ──────────────────────────────────── */}
        <Fade delay={200} style={[s.row, { marginTop: 16, justifyContent: 'space-between' }]}>
          {actions.map((a) => (
            <Pressy key={a.label} onPress={a.go} outer={{ width: '23%' }} style={st.action}>
              <View style={[st.actionIcon, { backgroundColor: a.color + '25' }]}>
                <Ionicons name={a.icon} size={22} color={a.color} />
              </View>
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700', marginTop: 8 }}>
                {a.label}
              </Text>
            </Pressy>
          ))}
        </Fade>

        {/* ── Daily challenge ────────────────────────────────── */}
        {daily && (
          <Fade delay={260} style={{ marginTop: 20 }}>
            <Pressy
              onPress={() => navigation.navigate('ProblemDetail', { problemId: daily.id })}
              style={{ borderRadius: 22, overflow: 'hidden' }}
            >
              <LinearGradient
                colors={gradients.teal}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ padding: 18 }}
              >
                <Text style={{ color: 'rgba(255,255,255,0.85)', fontWeight: '800', fontSize: 12 }}>
                  ⚡ DAILY CHALLENGE
                </Text>
                <Text style={{ color: '#fff', fontSize: 19, fontWeight: '800', marginTop: 6 }}>
                  {daily.title}
                </Text>
                <Text style={{ color: 'rgba(255,255,255,0.9)', marginTop: 4 }}>
                  {daily.difficulty} · +20 XP when solved
                </Text>
              </LinearGradient>
            </Pressy>
          </Fade>
        )}

        {/* ── Languages ──────────────────────────────────────── */}
        <View style={{ marginTop: 24 }}>
          <SectionHeader
            title="Your Languages"
            sub="Learn the foundations step by step"
            action="See all"
            onAction={() => navigation.navigate('Foundations')}
          />
          {/* FIX: Added a wrapper View with height to stop cards from stretching */}
          <View style={{ flexDirection: 'row', height: 140 }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {LANGS.map((l) => (
                <Pressy
                  key={l.key}
                  onPress={() => navigation.navigate('Language', { langKey: l.key })}
                  outer={{ marginRight: 12 }}
                  style={{ borderRadius: 20, overflow: 'hidden' }}
                >
                  <LinearGradient 
                    colors={l.colors} 
                    style={{ width: 128, padding: 14, justifyContent: 'space-between', height: '100%' }}
                  >
                    <Text style={{ color: '#fff', fontSize: 24, fontWeight: '900' }}>{l.logo}</Text>
                    
                    <View>
                      <Text style={{ color: '#fff', fontWeight: '700', marginTop: 4 }}>{l.name}</Text>
                      <View style={{ marginTop: 10 }}>
                        <Bar value={langProgress(l.key)} color="#fff" height={6} />
                      </View>
                      <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 11, marginTop: 4 }}>
                        {langProgress(l.key)}%
                      </Text>
                    </View>
                  </LinearGradient>
                </Pressy>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* ── Progress overview ──────────────────────────────── */}
        <View style={{ marginTop: 24 }}>
          <SectionHeader title="Progress Overview" />
          <View style={s.row}>
            <View style={[s.card, { flex: 1, alignItems: 'center', marginRight: 10 }]}>
              <Ring percent={overall} />
              <Text style={[s.sub, { marginTop: 8 }]}>Overall progress</Text>
            </View>
            <View style={[s.card, { flex: 1.2 }]}>
              <Text style={{ color: colors.teal, fontWeight: '700' }}>
                Lessons: <Text style={{ color: '#fff' }}>{lessonsDone}</Text>
                {'   '}Solved: <Text style={{ color: '#fff' }}>{solvedCount}</Text>
              </Text>
              <View style={{ marginTop: 8 }}>
                <ScoreChart data={history} width={130} height={78} />
              </View>
              <Text style={s.sub}>Progress over time</Text>
            </View>
          </View>
        </View>

        {/* ── DSA subjects ───────────────────────────────────── */}
        <View style={{ marginTop: 24 }}>
          <SectionHeader
            title="Practice Subjects"
            action="All topics"
            onAction={() => navigation.navigate('DSA')}
          />
          <View style={st.grid}>
            {TOPICS.slice(0, 4).map((t) => (
              <View key={t.id} style={st.cell}>
                <SubjectCard
                  topic={t}
                  mastery={mastery[t.id] ?? 0}
                  onPress={() => navigation.navigate('TopicDetail', { topicId: t.id })}
                />
              </View>
            ))}
          </View>
        </View>

        {/* ── Recommendations ────────────────────────────────── */}
        {weakest.length > 0 && (
          <View style={{ marginTop: 24 }}>
            <SectionHeader
              title="Recommendations"
              sub="Highlighted areas needing improvement."
            />
            {weakest.slice(0, 2).map((t) => (
              <RecoCard
                key={t.id}
                topic={t}
                onPress={() => navigation.navigate('PracticeList', { topicId: t.id })}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  avatar: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  pill: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
  },
  hero: { borderRadius: 26, padding: 20, overflow: 'hidden' },
  heroBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
    marginTop: 16,
  },
  action: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 18,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  cell: { width: '50%', padding: 6, flexDirection: 'row' },
});