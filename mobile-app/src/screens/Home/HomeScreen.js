import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';
import MobileHeader from '../../components/MobileHeader';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS, TYPOGRAPHY } from '../../theme/colors';

export default function HomeScreen({ navigation }) {
  const { items } = useSelector((state) => state.cart);

  const quickActions = [
    {
      id: 1,
      title: 'Shop Now',
      description: 'Browse products',
      icon: '🛍️',
      action: () => navigation?.navigate('Products'),
    },
    {
      id: 2,
      title: 'My Cart',
      description: `${items?.length || 0} items`,
      icon: '🛒',
      action: () => navigation?.navigate('Cart'),
    },
    {
      id: 3,
      title: 'My Orders',
      description: 'Track orders',
      icon: '📦',
      action: () => navigation?.navigate('Profile'),
    },
    {
      id: 4,
      title: 'Account',
      description: 'Profile settings',
      icon: '👤',
      action: () => navigation?.navigate('Profile'),
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <MobileHeader
        navigation={navigation}
        cartItems={items?.length || 0}
        onSearchPress={(query) => {
          console.log('Search for:', query);
        }}
      />

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome Back! 👋</Text>
          <Text style={styles.welcomeSubtitle}>
            Ready to explore our amazing products?
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.actionCard}
                onPress={action.action}
              >
                <Text style={styles.actionIcon}>{action.icon}</Text>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionDescription}>{action.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Deals 🔥</Text>
            <TouchableOpacity onPress={() => navigation?.navigate('Products')}>
              <Text style={styles.seeAllLink}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dealCard}>
            <Text style={styles.dealDiscount}>50% OFF</Text>
            <Text style={styles.dealTitle}>Summer Collection</Text>
            <Text style={styles.dealDescription}>
              Limited time offer on selected items
            </Text>
            <TouchableOpacity
              style={styles.dealButton}
              onPress={() => navigation?.navigate('Products')}
            >
              <Text style={styles.dealButtonText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Choose Us?</Text>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>✓</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Fast Delivery</Text>
              <Text style={styles.infoDescription}>
                Get your products within 2-3 business days
              </Text>
            </View>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>✓</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Secure Payment</Text>
              <Text style={styles.infoDescription}>
                100% secure and encrypted transactions
              </Text>
            </View>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoIcon}>✓</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Easy Returns</Text>
              <Text style={styles.infoDescription}>
                30-day money-back guarantee
              </Text>
            </View>
          </View>
        </View>

        {/* Newsletter Section */}
        <View style={styles.newsletterSection}>
          <Text style={styles.newsletterTitle}>Subscribe to Our Newsletter</Text>
          <Text style={styles.newsletterDescription}>
            Get exclusive deals and updates in your inbox
          </Text>
          <TouchableOpacity style={styles.subscribeButton}>
            <Text style={styles.subscribeButtonText}>Subscribe Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  content: {
    flex: 1,
    paddingBottom: SPACING.lg,
  },
  welcomeSection: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  seeAllLink: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS.medium,
    padding: SPACING.md,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  actionDescription: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  dealCard: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.medium,
    padding: SPACING.lg,
  },
  dealDiscount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: SPACING.xs,
  },
  dealTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: SPACING.xs,
  },
  dealDescription: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginBottom: SPACING.md,
  },
  dealButton: {
    backgroundColor: '#fff',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.small,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  dealButtonText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.medium,
    marginBottom: SPACING.md,
    gap: SPACING.md,
  },
  infoIcon: {
    fontSize: 20,
    color: COLORS.primary,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  infoDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  newsletterSection: {
    marginHorizontal: SPACING.md,
    backgroundColor: '#ff6b6b',
    borderRadius: BORDER_RADIUS.medium,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  newsletterTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  newsletterDescription: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  subscribeButton: {
    backgroundColor: '#fff',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.small,
  },
  subscribeButtonText: {
    color: '#ff6b6b',
    fontWeight: '700',
    fontSize: 12,
    textAlign: 'center',
  },
});
