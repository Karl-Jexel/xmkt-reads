import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  ScrollView,
  Image,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { clearAuthSession } from '../services/authStorage';
import { setAuthToken } from '../services/productService';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../theme/colors';

export default function MobileHeader({ cartItems = 0, navigation, onSearchPress }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await clearAuthSession();
    setAuthToken(null);
    dispatch(logout());
    setUserMenuOpen(false);
    setMenuOpen(false);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearchPress?.(searchQuery);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navigateTo = (screen) => {
    navigation?.navigate(screen);
    setMenuOpen(false);
    setUserMenuOpen(false);
  };

  return (
    <View style={styles.container}>
      {/* Main Header */}
      <View style={styles.header}>
        {/* Logo */}
        <TouchableOpacity onPress={() => navigateTo('Home')} style={styles.logoContainer}>
          <Text style={styles.logo}>📚</Text>
          <Text style={styles.logoText}>XMKT</Text>
        </TouchableOpacity>

        {/* Center: Search (Desktop-like, hidden on small screens) */}
        <View style={styles.centerActions}>
          <TouchableOpacity
            style={styles.searchBar}
            onPress={() => setSearchOpen(true)}
          >
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchPlaceholder}>Search products...</Text>
          </TouchableOpacity>
        </View>

        {/* Right Actions */}
        <View style={styles.rightActions}>
          {/* Search Icon (Mobile) */}
          <TouchableOpacity
            style={styles.actionIcon}
            onPress={() => setSearchOpen(true)}
          >
            <Text style={styles.iconText}>🔍</Text>
          </TouchableOpacity>

          {/* Cart Icon */}
          {user && (
            <TouchableOpacity
              style={styles.actionIcon}
              onPress={() => navigateTo('Cart')}
            >
              <Text style={styles.iconText}>🛒</Text>
              {cartItems > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cartItems}</Text>
                </View>
              )}
            </TouchableOpacity>
          )}

          {/* User Menu */}
          {user ? (
            <TouchableOpacity
              style={styles.actionIcon}
              onPress={() => setUserMenuOpen(!userMenuOpen)}
            >
              <Text style={styles.iconText}>👤</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.actionIcon}
              onPress={() => navigateTo('Login')}
            >
              <Text style={styles.iconText}>🔐</Text>
            </TouchableOpacity>
          )}

          {/* Menu Toggle */}
          <TouchableOpacity
            style={styles.menuToggle}
            onPress={() => setMenuOpen(!menuOpen)}
          >
            <Text style={styles.menuIcon}>{menuOpen ? '✕' : '☰'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* User Dropdown Menu */}
      {userMenuOpen && user && (
        <View style={styles.userDropdown}>
          {/* User Info */}
          <View style={styles.userInfo}>
            <View style={styles.userAvatar}>
              <Text style={styles.avatarText}>{user.name?.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Menu Items */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              navigateTo('Profile');
              setUserMenuOpen(false);
            }}
          >
            <Text style={styles.menuItemIcon}>👤</Text>
            <Text style={styles.menuItemText}>Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              navigateTo('Orders');
              setUserMenuOpen(false);
            }}
          >
            <Text style={styles.menuItemIcon}>📦</Text>
            <Text style={styles.menuItemText}>My Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              navigateTo('Reviews');
              setUserMenuOpen(false);
            }}
          >
            <Text style={styles.menuItemIcon}>⭐</Text>
            <Text style={styles.menuItemText}>My Reviews</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={[styles.menuItem, styles.logoutItem]}
            onPress={handleLogout}
          >
            <Text style={styles.menuItemIcon}>🚪</Text>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Navigation Menu */}
      {menuOpen && (
        <View style={styles.navMenu}>
          <TouchableOpacity
            style={styles.navMenuItem}
            onPress={() => navigateTo('Home')}
          >
            <Text style={styles.navMenuIcon}>🏠</Text>
            <Text style={styles.navMenuText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navMenuItem}
            onPress={() => navigateTo('Products')}
          >
            <Text style={styles.navMenuIcon}>🛍️</Text>
            <Text style={styles.navMenuText}>Store</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navMenuItem}
            onPress={() => {
              alert('About Us - Coming Soon');
              setMenuOpen(false);
            }}
          >
            <Text style={styles.navMenuIcon}>ℹ️</Text>
            <Text style={styles.navMenuText}>About Us</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Search Modal */}
      <Modal
        visible={searchOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setSearchOpen(false)}
      >
        <View style={styles.searchModal}>
          <View style={styles.searchModalContent}>
            <View style={styles.searchInputContainer}>
              <TextInput
                style={styles.searchModalInput}
                placeholder="Search products..."
                placeholderTextColor={COLORS.textGrayLight}
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoFocus
              />
              <TouchableOpacity
                style={styles.searchCloseBtn}
                onPress={() => setSearchOpen(false)}
              >
                <Text style={styles.searchCloseBtnText}>✕</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.searchButton}
              onPress={handleSearch}
            >
              <Text style={styles.searchButtonText}>Search</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.primaryDark} 100%)`,
    ...SHADOWS.medium,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flex: 1,
  },
  logo: {
    fontSize: 24,
  },
  logoText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    letterSpacing: 1,
  },
  centerActions: {
    flex: 2,
    marginHorizontal: SPACING.lg,
    display: 'none', // Hidden on mobile
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: BORDER_RADIUS.rounded,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchPlaceholder: {
    color: COLORS.textGrayLight,
    fontSize: 12,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    flex: 1,
    justifyContent: 'flex-end',
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    position: 'relative',
  },
  iconText: {
    fontSize: 20,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ef4444',
    borderRadius: BORDER_RADIUS.rounded,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  badgeText: {
    color: COLORS.textWhite,
    fontSize: 10,
    fontWeight: 'bold',
  },
  menuToggle: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  menuIcon: {
    fontSize: 20,
    color: COLORS.textWhite,
    fontWeight: 'bold',
  },
  userDropdown: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.rounded,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: COLORS.textWhite,
    fontSize: 20,
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: SPACING.xs,
  },
  userEmail: {
    color: COLORS.textGrayLight,
    fontSize: 12,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.medium,
    marginBottom: SPACING.sm,
  },
  menuItemIcon: {
    fontSize: 18,
  },
  menuItemText: {
    color: COLORS.textWhite,
    fontSize: 14,
    fontWeight: '500',
  },
  logoutItem: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  logoutText: {
    color: '#fca5a5',
    fontWeight: '600',
  },
  navMenu: {
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  navMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.medium,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  navMenuIcon: {
    fontSize: 20,
  },
  navMenuText: {
    color: COLORS.textWhite,
    fontSize: 15,
    fontWeight: '600',
  },
  searchModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-start',
    paddingTop: SPACING.xl,
  },
  searchModalContent: {
    backgroundColor: COLORS.background,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.large,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    ...SHADOWS.large,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },
  searchModalInput: {
    flex: 1,
    backgroundColor: COLORS.textWhite,
    borderRadius: BORDER_RADIUS.medium,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    color: COLORS.textDark,
    fontSize: 16,
  },
  searchCloseBtn: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.medium,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchCloseBtnText: {
    color: COLORS.textWhite,
    fontSize: 18,
  },
  searchButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
  },
  searchButtonText: {
    color: COLORS.textWhite,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
