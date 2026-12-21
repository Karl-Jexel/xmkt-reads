import React, { useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import store from './src/store/store';
import LoginScreenBranded from './src/screens/Auth/LoginScreenBranded';
import RegisterScreenBranded from './src/screens/Auth/RegisterScreenBranded';
import HomeScreen from './src/screens/Home/HomeScreen';
import ProductListScreen from './src/screens/Product/ProductListScreen';
import ProductDetailsScreen from './src/screens/Product/ProductDetailsScreen';
import CartScreen from './src/screens/Cart/CartScreen';
import CheckoutScreen from './src/screens/Order/CheckoutScreen';
import OrderConfirmationScreen from './src/screens/Order/OrderConfirmationScreen';
import ProfileScreen from './src/screens/Profile/ProfileScreen';
import OrderHistoryScreen from './src/screens/Order/OrderHistoryScreen';
import AdminProductScreen from './src/screens/Admin/AdminProductScreen';
import AdminEditProductScreen from './src/screens/Admin/AdminEditProductScreen';
import ReviewScreen from './src/screens/Reviews/ReviewScreen';
import { COLORS } from './src/theme/colors';
import { setAuthToken } from './src/services/productService';
import { getAuthSession } from './src/services/authStorage';
import { loginSuccess } from './src/store/slices/authSlice';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AuthStack() {
  const [showRegister, setShowRegister] = useState(false);

  if (showRegister) {
    return (
      <RegisterScreenBranded 
        onRegisterSuccess={() => {
          setShowRegister(false);
        }}
        onLoginPress={() => setShowRegister(false)}
      />
    );
  }

  return (
    <LoginScreenBranded 
      onRegisterPress={() => setShowRegister(true)}
    />
  );
}

function CartStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.textWhite,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="CartMain" 
        component={CartScreen}
        options={{ title: 'Shopping Cart', headerBackVisible: false }}
      />
      <Stack.Screen 
        name="Checkout" 
        component={CheckoutScreen}
        options={{ title: 'Checkout' }}
      />
      <Stack.Screen 
        name="OrderConfirm" 
        component={OrderConfirmationScreen}
        options={{ title: 'Order Confirmation', headerBackVisible: false }}
      />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.textWhite,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="ProfileMain" 
        component={ProfileScreen}
        options={{ title: 'My Profile', headerBackVisible: false }}
      />
      <Stack.Screen 
        name="Orders" 
        component={OrderHistoryScreen}
        options={{ title: 'My Orders' }}
      />
      <Stack.Screen 
        name="AdminProducts" 
        component={AdminProductScreen}
        options={{ title: 'Manage Products' }}
      />
      <Stack.Screen 
        name="AdminEditProduct" 
        component={AdminEditProductScreen}
        options={{ title: 'Edit Product' }}
      />
    </Stack.Navigator>
  );
}

function ProductStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: COLORS.primary },
        headerTintColor: COLORS.textWhite,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="ProductList" 
        component={ProductListScreen}
        options={{ title: 'Products' }}
      />
      <Stack.Screen 
        name="ProductDetails" 
        component={ProductDetailsScreen}
        options={({ route }) => ({
          title: route.params?.product?.name || 'Product Details',
        })}
      />
      <Stack.Screen 
        name="ReviewScreen" 
        component={ReviewScreen}
        options={{ title: 'Write a Review' }}
      />
    </Stack.Navigator>
  );
}

function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textGrayLight,
        tabBarStyle: {
          backgroundColor: COLORS.textWhite,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>,
        }}
      />
      <Tab.Screen 
        name="Products" 
        component={ProductStack}
        options={{
          tabBarLabel: 'Store',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🛍️</Text>,
        }}
      />
      <Tab.Screen 
        name="Cart" 
        component={CartStack}
        options={{
          tabBarLabel: 'Cart',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🛒</Text>,
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileStack}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>👤</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

function AppContent() {
  const dispatch = useDispatch();
  const { isAuthenticated, token } = useSelector(state => state.auth);
  const [isHydratingSession, setIsHydratingSession] = React.useState(true);

  React.useEffect(() => {
    const hydrateSession = async () => {
      try {
        const session = await getAuthSession();
        if (session?.token && session?.user) {
          setAuthToken(session.token);
          dispatch(loginSuccess({ token: session.token, user: session.user }));
        }
      } finally {
        setIsHydratingSession(false);
      }
    };

    hydrateSession();
  }, [dispatch]);

  React.useEffect(() => {
    setAuthToken(token);
  }, [token]);

  if (isHydratingSession) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
