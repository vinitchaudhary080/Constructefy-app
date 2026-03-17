import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, Text, View } from 'react-native';

import { ROUTES } from '@/constants/routes';
import { shellColors } from '@/constants/shell';
import { ChatsScreen } from '@/screens/ChatsScreen';
import { HomeScreen } from '@/screens/HomeScreen';
import { NotificationsScreen } from '@/screens/NotificationsScreen';
import { SearchScreen } from '@/screens/SearchScreen';
import type { MainTabParamList } from '@/types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

const getIconName = (routeName: keyof MainTabParamList, focused: boolean) => {
  switch (routeName) {
    case ROUTES.HomeTab:
      return focused ? 'home' : 'home-outline';
    case ROUTES.SearchTab:
      return focused ? 'search' : 'search-outline';
    case ROUTES.NotificationsTab:
      return focused ? 'notifications' : 'notifications-outline';
    case ROUTES.ChatsTab:
      return focused ? 'chatbubble' : 'chatbubble-outline';
    default:
      return 'ellipse-outline';
  }
};

export const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={ROUTES.HomeTab}
      screenOptions={({ route }) => ({
        headerShown: false,
        sceneStyle: {
          backgroundColor: shellColors.background,
        },
        tabBarActiveTintColor: shellColors.accent,
        tabBarInactiveTintColor: shellColors.iconMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ color, focused, size }) => {
          const iconName = getIconName(route.name, focused);

          if (route.name === ROUTES.NotificationsTab) {
            return (
              <View>
                <Ionicons color={color} name={iconName} size={size} />
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>2</Text>
                </View>
              </View>
            );
          }

          return <Ionicons color={color} name={iconName} size={size} />;
        },
      })}
    >
      <Tab.Screen
        component={HomeScreen}
        name={ROUTES.HomeTab}
        options={{
          title: 'Home',
        }}
      />
      <Tab.Screen
        component={SearchScreen}
        name={ROUTES.SearchTab}
        options={{
          title: 'Search',
        }}
      />
      <Tab.Screen
        component={NotificationsScreen}
        name={ROUTES.NotificationsTab}
        options={{
          title: 'Notifications',
        }}
      />
      <Tab.Screen
        component={ChatsScreen}
        name={ROUTES.ChatsTab}
        options={{
          title: 'Chats',
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    backgroundColor: shellColors.badge,
    borderRadius: 999,
    height: 16,
    justifyContent: 'center',
    minWidth: 16,
    paddingHorizontal: 4,
    position: 'absolute',
    right: -8,
    top: -4,
  },
  badgeText: {
    color: shellColors.text,
    fontSize: 10,
    fontWeight: '700',
  },
  tabBar: {
    backgroundColor: shellColors.tabBar,
    borderTopColor: shellColors.border,
    borderTopWidth: 1,
    height: 78,
    paddingBottom: 10,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
});
