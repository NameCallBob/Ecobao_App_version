import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';
import HomePage from './pages/HomePage';
import StorePage from './pages/StorePage';
import AccountPage from './pages/AccountPage';
import BrowsePage from './pages/BrowsePage';
import NotifyPage from './pages/NotifyPage';
import CartPage from './pages/cart/CartPage';
import OrderPages from './pages/OrderPages';
import { ROUTES } from './navigation/routes';
import { colors, darkColors, spacing } from './theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Tab 圖示對照(統一 Ionicons,active 用實心 / inactive 用線框)
const TAB_ICONS = {
  [ROUTES.HOME]: { active: 'home', inactive: 'home-outline' },
  [ROUTES.BROWSE]: { active: 'compass', inactive: 'compass-outline' },
  [ROUTES.CART]: { active: 'cart', inactive: 'cart-outline' },
  [ROUTES.NOTIFY]: { active: 'notifications', inactive: 'notifications-outline' },
  [ROUTES.ACCOUNT]: { active: 'person', inactive: 'person-outline' },
};

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primaryLight,
        tabBarInactiveTintColor: darkColors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.forest,
          borderTopColor: colors.forestDeep,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: 62,
          paddingTop: spacing.xs,
          paddingBottom: spacing.sm,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size, focused }) => {
          const set = TAB_ICONS[route.name] || TAB_ICONS[ROUTES.HOME];
          return <Icon name={focused ? set.active : set.inactive} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name={ROUTES.HOME} component={HomePage} options={{ tabBarLabel: '首頁' }} />
      <Tab.Screen name={ROUTES.BROWSE} component={BrowsePage} options={{ tabBarLabel: '瀏覽' }} />
      <Tab.Screen name={ROUTES.CART} component={CartPage} options={{ tabBarLabel: '購物車' }} />
      <Tab.Screen name={ROUTES.NOTIFY} component={NotifyPage} options={{ tabBarLabel: '通知' }} />
      <Tab.Screen name={ROUTES.ACCOUNT} component={AccountPage} options={{ tabBarLabel: '我的' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: colors.forest },
              headerTintColor: colors.textInverse,
              headerTitleStyle: { fontWeight: '700' },
            }}
          >
            <Stack.Screen name={ROUTES.HOME} component={BottomTabs} options={{ headerShown: false }} />
            <Stack.Screen name={ROUTES.STORE} component={StorePage} options={{ title: '店家' }} />
            <Stack.Screen name={ROUTES.ORDERS} component={OrderPages} options={{ title: '我的訂單' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
