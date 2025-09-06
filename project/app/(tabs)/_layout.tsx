import { Tabs } from 'expo-router';
import { Home, MessageCircle, Heart, FileText, User, BookOpen } from 'lucide-react-native';
import { View } from 'react-native';

const TabIcon = ({ icon: Icon, color, size, focused }: { icon: any, color: string, size: number, focused: boolean }) => (
  <View style={{ 
    alignItems: 'center', 
    justifyContent: 'center',
    opacity: focused ? 1 : 0.6,
  }}>
    <Icon color={color} size={size} strokeWidth={2} />
  </View>
);

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#0F172A',
          borderTopWidth: 1,
          borderTopColor: '#1E293B',
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.3,
          shadowRadius: 12,
          elevation: 20,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontFamily: 'Inter-SemiBold',
          marginTop: 4,
        },
        tabBarItemStyle: {
          paddingVertical: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
            <TabIcon icon={Home} color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
            <TabIcon icon={MessageCircle} color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="health"
        options={{
          title: 'Health',
          tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
            <TabIcon icon={Heart} color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="assess"
        options={{
          title: 'Assess',
          tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
            <TabIcon icon={FileText} color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: 'Learn',
          tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
            <TabIcon icon={BookOpen} color={color} size={size} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => (
            <TabIcon icon={User} color={color} size={size} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}