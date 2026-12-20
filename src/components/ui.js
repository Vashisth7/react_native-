import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, Animated, TextInput, StyleSheet } from 'react-native';
import Svg, { Circle, Path, Defs, LinearGradient as SvgGrad, Stop } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

// Button/card that springs down when pressed.  `outer` = layout style, `style` = look of the pressable.
export function Pressy({
  children,
  onPress,
  style,
  outer,
  scale = 0.96,
  accessibilityLabel,
  accessibilityHint,
  accessibilityState,
  disabled = false,
}) {
  const v = useRef(new Animated.Value(1)).current;
  const to = (x) => Animated.spring(v, { toValue: x, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
  return (
    <Animated.View style={[outer, { transform: [{ scale: v }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={() => { if (!disabled) to(scale); }}
        onPressOut={() => to(1)}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ ...accessibilityState, disabled }}
        disabled={disabled}
        style={style}>
        {children}
      </Pressable>
    </Animated.View>
  );
}

// Fade + slide up on mount (use `delay` for a staggered list)
export function Fade({ children, delay = 0, style }) {
  const fadeAnimation = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fadeAnimation, { toValue: 1, duration: 450, delay, useNativeDriver: true }).start();
  }, []);
  return (
    <Animated.View style={[style, { opacity: fadeAnimation, transform: [{ translateY: fadeAnimation.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }] }]}>
      {children}
    </Animated.View>
  );
}

export function Bar({ value, color = colors.teal, height = 8 }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(a, { toValue: value, duration: 700, useNativeDriver: false }).start();
  }, [value]);
  const width = a.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value) }}
      style={{ height, backgroundColor: '#263250', borderRadius: height, overflow: 'hidden' }}>
      <Animated.View style={{ width, height, backgroundColor: color, borderRadius: height }} />
    </View>
  );
}

export function Ring({ percent, size = 110, stroke = 10, color = colors.teal, sub = 'complete' }) {
  const r = size / 2 - stroke, c = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke="#263250" strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={`${(c * Math.min(percent, 100)) / 100} ${c}`} strokeLinecap="round" />
      </Svg>
      <Text style={{ color: '#fff', fontSize: size / 5.5, fontWeight: '800' }}>{percent}%</Text>
      <Text style={{ color: colors.muted, fontSize: 11 }}>{sub}</Text>
    </View>
  );
}

export function ScoreChart({ data, width = 150, height = 90 }) {
  const step = width / (data.length - 1);
  const pts = data.map((v, i) => [i * step, height - 4 - (Math.min(v, 100) / 100) * (height - 8)]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ');
  return (
    <Svg width={width} height={height}>
      <Defs>
        <SvgGrad id="g" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colors.teal} stopOpacity="0.5" />
          <Stop offset="1" stopColor={colors.teal} stopOpacity="0" />
        </SvgGrad>
      </Defs>
      <Path d={`${line} L${width},${height} L0,${height} Z`} fill="url(#g)" />
      <Path d={line} stroke={colors.teal} strokeWidth={2.5} fill="none" />
    </Svg>
  );
}

export function Chip({ label, active, onPress, color = colors.blue }) {
  return (
    <Pressy
      onPress={onPress}
      scale={0.96}
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      outer={{ marginRight: 8, marginBottom: 4 }}
      style={{
        minHeight: 40,
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: active ? color : colors.border,
        backgroundColor: active ? color : colors.surface2,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{ color: active ? '#fff' : colors.muted, fontWeight: '700', fontSize: 13 }}>{label}</Text>
    </Pressy>
  );
}

export function SearchBar({ value, onChangeText, placeholder = 'Search' }) {
  return (
    <View style={[s.row, { backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 14, marginBottom: 14 }]}>
      <Ionicons name="search" size={18} color={colors.muted} />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.muted}
        accessibilityRole="search"
        accessibilityLabel={placeholder}
        accessibilityHint="Filters the current list"
        style={{ flex: 1, color: '#fff', paddingVertical: 12, paddingHorizontal: 10 }} />
      {value ? (
        <Pressable
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          accessibilityHint="Removes the current search text"
          hitSlop={8}
          style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="close-circle" size={18} color={colors.muted} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function SectionHeader({ title, sub, action, onAction }) {
  return (
    <View style={[s.between, { marginBottom: 12 }]}>
      <View>
        <Text style={s.h2}>{title}</Text>
        {sub ? <Text style={s.sub}>{sub}</Text> : null}
      </View>
      {action ? <Text onPress={onAction} style={{ color: colors.blue, fontWeight: '700' }}>{action}</Text> : null}
    </View>
  );
}

export const SubjectCard = ({ topic, mastery, onPress }) => (
  <Pressy onPress={onPress} outer={{ flex: 1 }} style={[s.subject, { borderColor: topic.color }]}>
    <View style={[s.arrow, { backgroundColor: topic.color }]}>
      <Ionicons name="arrow-up-outline" size={14} color="#fff" style={{ transform: [{ rotate: '45deg' }] }} />
    </View>
    <Text style={{ fontWeight: '800', color: '#18213A' }}>{topic.title}</Text>
    <Text style={{ color: topic.color, fontSize: 24, fontWeight: '800', marginTop: 12 }}>{mastery}%</Text>
    <Text style={{ color: '#5B6774', fontSize: 12 }}>of Mastery</Text>
  </Pressy>
);

export const RecoCard = ({ topic, onPress }) => (
  <View style={[s.card, s.row, { borderColor: topic.color, marginBottom: 10 }]}>
    <View style={{ flex: 1 }}>
      <Text style={{ color: '#fff', fontWeight: '700' }}>Weak in {topic.title}?</Text>
      <Text style={s.sub}>Practice problems on {topic.title}.</Text>
    </View>
    <Pressy onPress={onPress} style={{ backgroundColor: topic.color, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 }}>
      <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>Practice</Text>
    </Pressy>
  </View>
);

export const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.bg },
  h1: { color: colors.text, fontSize: 26, fontWeight: '800' },
  h2: { color: colors.text, fontSize: 18, fontWeight: '800' },
  sub: { color: colors.muted, fontSize: 12, marginTop: 2 },
  body: { color: colors.text, fontSize: 15, lineHeight: 23 },
  row: { flexDirection: 'row', alignItems: 'center' },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  card: { backgroundColor: colors.surface, borderRadius: 20, padding: 16, borderWidth: 1, borderColor: colors.border },
  subject: { backgroundColor: colors.light, borderRadius: 22, borderWidth: 3, padding: 16, minHeight: 120, justifyContent: 'flex-end' },
  arrow: { position: 'absolute', top: -2, right: -2, width: 34, height: 34, borderBottomLeftRadius: 18, borderTopRightRadius: 20, alignItems: 'center', justifyContent: 'center' },
});
