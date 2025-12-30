import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { COLORS } from '../../constants/Colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.text.secondary,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: COLORS.white,
        },
        headerTintColor: COLORS.text.primary,
        headerTitleStyle: {
          fontWeight: '700',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Beranda',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name={"home" as React.ComponentProps<typeof Ionicons>['name']} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="balita"
        options={{
          title: 'Balita',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name={"people-outline" as React.ComponentProps<typeof Ionicons>['name']} size={size} color={color} />
          ),
        }}
      />
      {/* keep explore route but hide its tab button so it's not shown in the navbar */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarButton: () => null,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="ibu-hamil"
        options={{
          title: 'Ibu Hamil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name={"woman" as React.ComponentProps<typeof Ionicons>['name']} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="lansia"
        options={{
          title: 'Lansia',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name={"people" as React.ComponentProps<typeof Ionicons>['name']} size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}