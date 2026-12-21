import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useSelector } from 'react-redux';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/colors';

const OrderConfirmationScreen = ({ route, navigation }) => {
  const { order } = route.params;
  const orderLoading = useSelector((state) => state.orders.isLoading);

  useEffect(() => {
    // Simulate order creation
    const timer = setTimeout(() => {
      // Order created successfully
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const total = order.totalPrice;
  const orderNumber = Math.random().toString(36).substring(2, 9).toUpperCase();

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Success Header */}
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Text style={styles.icon}>✓</Text>
          </View>
          <Text style={styles.successTitle}>Order Placed Successfully!</Text>
          <Text style={styles.successSubtitle}>
            Thank you for your purchase
          </Text>
        </View>

        {/* Order Number */}
        <View style={styles.orderNumberBox}>
          <Text style={styles.orderNumberLabel}>Order Number</Text>
          <Text style={styles.orderNumber}>#{orderNumber}</Text>
          <Text style={styles.orderDate}>
            {new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        </View>

        {/* Shipping Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping Address</Text>
          <View style={styles.addressBox}>
            <Text style={styles.addressName}>
              {order.shippingInfo.firstName} {order.shippingInfo.lastName}
            </Text>
            <Text style={styles.addressLine}>{order.shippingInfo.address}</Text>
            <Text style={styles.addressLine}>
              {order.shippingInfo.city}, {order.shippingInfo.province} {order.shippingInfo.postalCode}
            </Text>
            <Text style={styles.addressLine}>{order.shippingInfo.country}</Text>
            <Text style={styles.addressPhone}>Phone: {order.shippingInfo.phone}</Text>
            <Text style={styles.addressEmail}>Email: {order.shippingInfo.email}</Text>
          </View>
        </View>

        {/* Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Items</Text>
          {order.orderItems.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemQuantity}>
                  Quantity: {item.quantity} × Rs. {item.price.toLocaleString('en-PK')}
                </Text>
              </View>
              <Text style={styles.itemTotal}>
                Rs. {(item.price * item.quantity).toLocaleString('en-PK')}
              </Text>
            </View>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Subtotal</Text>
              <Text style={styles.value}>
                Rs. {order.itemsPrice.toLocaleString('en-PK')}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Tax</Text>
              <Text style={styles.value}>
                Rs. {order.taxPrice.toLocaleString('en-PK')}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Shipping</Text>
              <Text style={styles.value}>
                Rs. {order.shippingPrice.toLocaleString('en-PK')}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>
                Rs. {total.toLocaleString('en-PK')}
              </Text>
            </View>
          </View>
        </View>

        {/* Payment Info */}
        <View style={styles.section}>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Payment Method</Text>
            <Text style={styles.infoValue}>
              {order.paymentInfo.method === 'card' ? 'Credit/Debit Card' : 'Cash on Delivery'}
            </Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Estimated Delivery</Text>
            <Text style={styles.infoValue}>3-5 Business Days</Text>
          </View>
        </View>

        {/* Status Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Status</Text>
          <View style={styles.timeline}>
            <View style={styles.timelineItem}>
              <View style={[styles.timelineDot, styles.timelineDotActive]}>
                <Text style={styles.timelineIcon}>✓</Text>
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Order Placed</Text>
                <Text style={styles.timelineTime}>Today</Text>
              </View>
            </View>
            <View style={styles.timelineConnector} />

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot}>
                <Text style={styles.timelineIcon}>📦</Text>
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Processing</Text>
                <Text style={styles.timelineTime}>Expected tomorrow</Text>
              </View>
            </View>
            <View style={styles.timelineConnector} />

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot}>
                <Text style={styles.timelineIcon}>🚚</Text>
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Shipped</Text>
                <Text style={styles.timelineTime}>In 2-3 days</Text>
              </View>
            </View>
            <View style={styles.timelineConnector} />

            <View style={styles.timelineItem}>
              <View style={styles.timelineDot}>
                <Text style={styles.timelineIcon}>🎉</Text>
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTitle}>Delivered</Text>
                <Text style={styles.timelineTime}>In 5-7 days</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Back to Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Orders')}
        >
          <Text style={styles.secondaryButtonText}>View Orders</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  content: {
    flex: 1,
    padding: SPACING.md,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#d4edda',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  icon: {
    fontSize: 48,
    color: '#28a745',
    fontWeight: '700',
  },
  successTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: TYPOGRAPHY.size.md,
    color: '#666',
    textAlign: 'center',
  },
  orderNumberBox: {
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS[2],
    padding: SPACING.md,
    marginBottom: SPACING.md,
    alignItems: 'center',
    ...SHADOWS.small,
  },
  orderNumberLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
    marginBottom: SPACING.xs,
  },
  orderNumber: {
    fontSize: TYPOGRAPHY.size.xxl,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  orderDate: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#999',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS[2],
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.md,
  },
  addressBox: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: '#f9f9f9',
    borderRadius: BORDER_RADIUS[1],
  },
  addressName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  addressLine: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
    marginBottom: SPACING.xs,
    lineHeight: 18,
  },
  addressPhone: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
    marginTop: SPACING.sm,
  },
  addressEmail: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.primary,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  itemQuantity: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
  },
  itemTotal: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
  summaryBox: {
    backgroundColor: '#f9f9f9',
    borderRadius: BORDER_RADIUS[1],
    padding: SPACING.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  label: {
    fontSize: TYPOGRAPHY.size.md,
    color: '#666',
    fontWeight: '500',
  },
  value: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  totalRow: {
    paddingTopMargin: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    marginTop: SPACING.sm,
  },
  totalLabel: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  totalValue: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
  infoBox: {
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
    marginBottom: SPACING.xs,
  },
  infoValue: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  timeline: {
    paddingLeft: SPACING.md,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
  },
  timelineDot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
    marginTop: -SPACING.sm,
  },
  timelineDotActive: {
    backgroundColor: '#d4edda',
  },
  timelineIcon: {
    fontSize: 20,
  },
  timelineContent: {
    flex: 1,
    paddingTop: SPACING.sm,
  },
  timelineTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  timelineTime: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#999',
  },
  timelineConnector: {
    width: 2,
    height: 20,
    backgroundColor: '#f0f0f0',
    marginLeft: 18,
    marginBottom: SPACING.xs,
  },
  footer: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    paddingTop: SPACING.md,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[2],
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[2],
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
  },
});

export default OrderConfirmationScreen;
