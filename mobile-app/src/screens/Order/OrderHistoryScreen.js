import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchMyOrdersStart,
  fetchMyOrdersSuccess,
  fetchMyOrdersFailure,
  cancelOrderSuccess,
  cancelOrderFailure,
} from '../../store/slices/orderSlice';
import { orderService } from '../../services/productService';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/colors';

const OrderHistoryScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.orders);
  const isLoading = useSelector((state) => state.orders.isLoading);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const fetchMyOrders = async () => {
    dispatch(fetchMyOrdersStart());
    try {
      const { data } = await orderService.getMyOrders();
      dispatch(fetchMyOrdersSuccess(data?.orders || []));
    } catch (err) {
      dispatch(fetchMyOrdersFailure(err?.response?.data?.message || err.message || 'Failed to fetch orders'));
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchMyOrders().finally(() => setRefreshing(false));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return { bg: '#d4edda', color: '#28a745' };
      case 'Shipped':
        return { bg: '#cfe2ff', color: '#0d6efd' };
      case 'Processing':
        return { bg: '#fff3cd', color: '#856404' };
      case 'Cancelled':
        return { bg: '#f8d7da', color: '#721c24' };
      default:
        return { bg: '#e2e3e5', color: '#383d41' };
    }
  };

  const renderOrderItem = ({ item }) => {
    const statusColor = getStatusColor(item.orderStatus);
    const orderDate = new Date(item.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    return (
      <TouchableOpacity
        style={styles.orderCard}
        onPress={() => navigation.navigate('OrderDetails', { order: item })}
      >
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderNumber}>{item.orderNumber}</Text>
            <Text style={styles.orderDate}>{orderDate}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusColor.bg }]}>
            <Text style={[styles.statusText, { color: statusColor.color }]}>
              {item.orderStatus}
            </Text>
          </View>
        </View>

        <View style={styles.orderBody}>
          <View style={styles.orderInfo}>
            <Text style={styles.infoLabel}>Items</Text>
            <Text style={styles.infoValue}>{item.itemCount}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.orderInfo}>
            <Text style={styles.infoLabel}>Total</Text>
            <Text style={styles.priceValue}>
              Rs. {item.totalPrice.toLocaleString('en-PK')}
            </Text>
          </View>
        </View>

        <View style={styles.orderFooter}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('OrderDetails', { order: item })}
          >
            <Text style={styles.actionButtonText}>View Details</Text>
          </TouchableOpacity>
          {item.orderStatus !== 'Delivered' && item.orderStatus !== 'Cancelled' && (
            <TouchableOpacity
              style={[styles.actionButton, styles.cancelButton]}
              onPress={() => {
                Alert.alert(
                  'Cancel Order',
                  'Are you sure you want to cancel this order?',
                  [
                    { text: 'No', onPress: () => {} },
                    {
                      text: 'Yes, Cancel',
                      onPress: async () => {
                        try {
                          const { data } = await orderService.cancelOrder(item._id);
                          dispatch(cancelOrderSuccess(data?.order || item));
                          Alert.alert('Success', data?.message || 'Order cancelled successfully');
                        } catch (error) {
                          const message =
                            error?.response?.data?.message || error.message || 'Failed to cancel order';
                          dispatch(cancelOrderFailure(message));
                          Alert.alert('Error', message);
                        }
                      },
                    },
                  ]
                );
              }}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyTitle}>No Orders Yet</Text>
      <Text style={styles.emptyText}>
        Start shopping to place your first order
      </Text>
      <TouchableOpacity
        style={styles.shopButton}
        onPress={() => navigation.navigate('Products')}
      >
        <Text style={styles.shopButtonText}>Go Shopping</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {isLoading && orders.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrderItem}
          keyExtractor={(item) => item._id}
          scrollEnabled={true}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={renderEmptyState}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.primary}
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS[2],
    marginBottom: SPACING.md,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  orderNumber: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  orderDate: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#999',
  },
  statusBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 20,
  },
  statusText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '600',
  },
  orderBody: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    justifyContent: 'space-around',
  },
  orderInfo: {
    alignItems: 'center',
    flex: 1,
  },
  divider: {
    width: 1,
    backgroundColor: '#f0f0f0',
    marginHorizontal: SPACING.md,
  },
  infoLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#999',
    marginBottom: SPACING.xs,
  },
  infoValue: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  priceValue: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
  orderFooter: {
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },
  actionButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS[1],
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  cancelButtonText: {
    color: '#ef4444',
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.md,
    color: '#666',
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  shopButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[2],
  },
  shopButtonText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
  },
});

export default OrderHistoryScreen;
