import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import HomeScreen from '../screens/HomeScreen';
import FoundationsScreen from '../screens/FoundationsScreen';
import LanguageScreen from '../screens/LanguageScreen';
import LessonScreen from '../screens/LessonScreen';
import LearnScreen from '../screens/LearnScreen';
import TopicDetailScreen from '../screens/TopicDetailScreen';
import PracticeListScreen from '../screens/PracticeListScreen';
import ProblemDetailScreen from '../screens/ProblemDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const icons = { Home: 'home', Foundations: 'school', DSA: 'git-network', Practice: 'code-slash', Profile: 'person' };

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginBottom: 6 },
        tabBarStyle: {
          position: 'absolute', left: 14, right: 14, bottom: 14, height: 66, borderRadius: 24,
          backgroundColor: colors.surface, borderTopWidth: 0, borderWidth: 1, borderColor: colors.border, elevation: 10,
        },
        tabBarActiveTintColor: colors.blue,
        tabBarInactiveTintColor: colors.muted,
        tabBarAccessibilityLabel: route.name,
        tabBarIcon: ({ color, size, focused }) => <Ionicons name={focused ? icons[route.name] : icons[route.name] + '-outline'} size={size} color={color} />,
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Foundations" component={FoundationsScreen} />
      <Tab.Screen name="DSA" component={LearnScreen} />
      <Tab.Screen name="Practice" component={PracticeListScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer theme={{ ...DarkTheme, colors: { ...DarkTheme.colors, background: colors.bg } }}>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.bg }, headerTintColor: '#fff', headerShadowVisible: false }}>
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Language" component={LanguageScreen} options={{ title: 'Language' }} />
        <Stack.Screen name="Lesson" component={LessonScreen} options={{ title: 'Lesson' }} />
        <Stack.Screen name="TopicDetail" component={TopicDetailScreen} options={{ title: 'Topic' }} />
        <Stack.Screen name="PracticeList" component={PracticeListScreen} options={{ title: 'Practice' }} />
        <Stack.Screen name="ProblemDetail" component={ProblemDetailScreen} options={{ title: 'Problem' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
