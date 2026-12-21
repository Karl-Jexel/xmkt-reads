import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { clearAuthSession } from '../../services/authStorage';
import { setAuthToken } from '../../services/productService';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/colors';

const ProfileScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(true);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: async () => {
          await clearAuthSession();
          setAuthToken(null);
          dispatch(logout());
        },
      },
    ]);
  };

  const handleDeactivateAccount = () => {
    Alert.alert('Deactivate Account', 'This action cannot be undone. Are you sure?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Deactivate',
        onPress: async () => {
          // Call deactivateAccount API
          await clearAuthSession();
          setAuthToken(null);
          dispatch(logout());
        },
      },
    ]);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.headerSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.first_name?.charAt(0).toUpperCase() || 'U'}
              </Text>
            </View>
          </View>
          <Text style={styles.userName}>
            {user?.first_name} {user?.last_name}
          </Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          {isAdmin && <View style={styles.adminBadge}>
            <Text style={styles.adminBadgeText}>Admin</Text>
          </View>}
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Reviews</Text>
          </View>
        </View>

        {/* Account Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Orders')}
          >
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>📦</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>My Orders</Text>
                <Text style={styles.menuSubtitle}>View purchase history</Text>
              </View>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>⭐</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>My Reviews</Text>
                <Text style={styles.menuSubtitle}>Manage your reviews</Text>
              </View>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>❤️</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Wishlist</Text>
                <Text style={styles.menuSubtitle}>3 items saved</Text>
              </View>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>📍</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Addresses</Text>
                <Text style={styles.menuSubtitle}>Manage delivery addresses</Text>
              </View>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Admin Section */}
        {isAdmin && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Admin Panel</Text>

            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => navigation.navigate('AdminProducts')}
            >
              <View style={styles.menuContent}>
                <Text style={styles.menuIcon}>🏪</Text>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>Manage Products</Text>
                  <Text style={styles.menuSubtitle}>Add/edit/delete products</Text>
                </View>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuContent}>
                <Text style={styles.menuIcon}>📊</Text>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>Dashboard</Text>
                  <Text style={styles.menuSubtitle}>View analytics</Text>
                </View>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuContent}>
                <Text style={styles.menuIcon}>📋</Text>
                <View style={styles.menuText}>
                  <Text style={styles.menuTitle}>All Orders</Text>
                  <Text style={styles.menuSubtitle}>Manage customer orders</Text>
                </View>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>

          <View style={styles.menuItem}>
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>🔔</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Notifications</Text>
                <Text style={styles.menuSubtitle}>Push notifications</Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#767577', true: COLORS.primary }}
            />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>📧</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Email Updates</Text>
                <Text style={styles.menuSubtitle}>Promotional emails</Text>
              </View>
            </View>
            <Switch
              value={emailUpdates}
              onValueChange={setEmailUpdates}
              trackColor={{ false: '#767577', true: COLORS.primary }}
            />
          </View>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>🔒</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>Change Password</Text>
                <Text style={styles.menuSubtitle}>Update your password</Text>
              </View>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>ℹ️</Text>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>About</Text>
                <Text style={styles.menuSubtitle}>App version 1.0.0</Text>
              </View>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.menuItem, styles.dangerItem]}
            onPress={handleLogout}
          >
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>🚪</Text>
              <View style={styles.menuText}>
                <Text style={[styles.menuTitle, styles.dangerText]}>Logout</Text>
              </View>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.dangerItem]}
            onPress={handleDeactivateAccount}
          >
            <View style={styles.menuContent}>
              <Text style={styles.menuIcon}>⚠️</Text>
              <View style={styles.menuText}>
                <Text style={[styles.menuTitle, styles.dangerText]}>Deactivate Account</Text>
                <Text style={styles.menuSubtitle}>Permanently delete account</Text>
              </View>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  headerSection: {
    backgroundColor: '#fff',
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  avatarContainer: {
    marginBottom: SPACING.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: TYPOGRAPHY.size.xxxl,
    fontWeight: '700',
    color: '#fff',
  },
  userName: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  userEmail: {
    fontSize: TYPOGRAPHY.size.md,
    color: '#666',
    marginBottom: SPACING.md,
  },
  adminBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
  },
  adminBadgeText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    gap: SPACING.md,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  statNumber: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: SPACING.md,
    marginHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS[2],
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  menuContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    fontSize: TYPOGRAPHY.size.xl,
    marginRight: SPACING.md,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  menuSubtitle: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#999',
  },
  menuArrow: {
    fontSize: TYPOGRAPHY.size.lg,
    color: COLORS.primary,
    fontWeight: '600',
  },
  dangerItem: {
    borderBottomColor: '#f0f0f0',
  },
  dangerText: {
    color: '#ef4444',
  },
});

export default ProfileScreen;
