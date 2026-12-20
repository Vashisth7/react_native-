import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const KW = new Set(('int float double char void long short bool boolean string String if else elif for while do switch case break continue return ' +
  'class struct public private protected static final const let var function def lambda import from include using namespace new this self ' +
  'true false True False null None nullptr in of is not and or try catch except finally throw extends implements async await yield pass with as ' +
  'instanceof typeof delete export default').split(' '));
const TY = new Set('vector List Scanner Console System Math cout cin endl print println printf scanf console require'.split(' '));
const TOKEN = /\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|#\s*(?:include|define|pragma|if|ifdef|ifndef|endif|else|elif|undef|error|line)\b[^\r\n]*|#[^\r\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|[A-Za-z_$]\w*|===|!==|=>|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|%=|<<|>>|::|->|[+\-*\/%=<>!&|^~?:.,;()[\]{}]/g;
const PUNCTUATION = /^[+\-*\/%=<>!&|^~?:.,;()[\]{}]|^(===|!==|=>|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|%=|<<|>>|::|->)$/;

const colorOf = (t) => {
  if (t.startsWith('//') || t.startsWith('/*') || (t.startsWith('#') && !/^#\s*(include|define|pragma)\b/.test(t))) return '#6B7A99';
  if (t.startsWith('#')) return '#C792EA';
  if (t[0] === '"' || t[0] === "'") return '#FFA77A';
  if (/^\d/.test(t)) return '#FFD479';
  if (KW.has(t)) return '#C792EA';
  if (TY.has(t)) return '#5EEAD4';
  if (PUNCTUATION.test(t)) return '#89DDFF';
  return '#E6EDF7';
};

export default function CodeBlock({ code, label = 'code' }) {
  const [copied, setCopied] = useState(false);
  const parts = [];
  let lastIndex = 0;
  for (const match of code.matchAll(TOKEN)) {
    const index = match.index;
    if (index > lastIndex) parts.push(code.slice(lastIndex, index));
    parts.push(<Text key={index} style={{ color: colorOf(match[0]) }}>{match[0]}</Text>);
    lastIndex = index + match[0].length;
  }
  if (lastIndex < code.length) parts.push(code.slice(lastIndex));

  const copy = async () => {
    try { await Clipboard.setStringAsync(code); } catch (e) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <View style={{ backgroundColor: '#0A0F1C', borderRadius: 16, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#111A2E' }}>
        <View style={{ flexDirection: 'row' }}>
          {['#FF5F56', '#FFBD2E', '#27C93F'].map((c) => <View key={c} style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: c, marginRight: 5 }} />)}
          <Text style={{ color: colors.muted, fontSize: 11, marginLeft: 8 }}>{label}</Text>
        </View>
        <Pressable
          onPress={copy}
          accessibilityRole="button"
          accessibilityLabel={copied ? 'Code copied' : 'Copy code'}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#1A2740',
            borderColor: colors.border,
            borderWidth: 1,
            borderRadius: 9,
            paddingHorizontal: 10,
            paddingVertical: 6,
          }}>
          <Ionicons name={copied ? 'checkmark' : 'copy-outline'} size={14} color={copied ? colors.teal : colors.muted} />
          <Text
            accessibilityLiveRegion="polite"
            style={{ color: copied ? colors.teal : colors.muted, fontSize: 11, marginLeft: 4 }}>
            {copied ? 'Copied' : 'Copy'}
          </Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 14 }}>
        <Text selectable style={{ color: '#E6EDF7', fontFamily: 'Courier', fontSize: 12.5, lineHeight: 19 }}>
          {parts}
        </Text>
      </ScrollView>
    </View>
  );
}
