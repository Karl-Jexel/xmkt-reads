import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchStart, fetchSuccess, fetchFailure } from '../../store/slices/productSlice';
import { productService } from '../../services/productService';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS, TYPOGRAPHY } from '../../theme/colors';
import MobileHeader from '../../components/MobileHeader';

export default function ProductListScreen({ navigation }) {
  const dispatch = useDispatch();
  const { products = [], isLoading } = useSelector((state) => state.products);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    dispatch(fetchStart());
    try {
      const { data } = await productService.getProducts(1, 30);
      dispatch(fetchSuccess(data));
    } catch (err) {
      dispatch(fetchFailure(err?.response?.data?.message || err.message || 'Failed to load products'));
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProducts();
    setRefreshing(false);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderProductCard = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetails', { product: item })}
    >
      <Image
        source={{ uri: item.images?.[0]?.url || 'https://via.placeholder.com/200' }}
        style={styles.productImage}
      />
      <View style={styles.productContent}>
        <Text style={styles.productName} numberOfLines={2}>
          {item.name}
        </Text>

        <View style={styles.ratingRow}>
          <Text style={styles.rating}>⭐ {item.ratings || 'N/A'}</Text>
          <Text style={styles.reviews}>({item.numOfReviews})</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>Rs. {item.price?.toLocaleString('en-PK')}</Text>
          <View
            style={[
              styles.stockBadge,
              {
                backgroundColor: item.stock > 0 ? '#e8f5e9' : '#ffebee',
              },
            ]}
          >
            <Text
              style={[
                styles.stockText,
                {
                  color: item.stock > 0 ? '#2e7d32' : '#c62828',
                },
              ]}
            >
              {item.stock > 0 ? `In Stock` : 'Out'}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (isLoading && products.length === 0) {
    return (
      <View style={styles.container}>
        <MobileHeader navigation={navigation} />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MobileHeader navigation={navigation} />
      <View style={styles.searchWrapper}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔎</Text>
          <Text
            style={styles.searchPlaceholder}
            onPress={() => navigation.navigate('Home')}
          >
            Search in products...
          </Text>
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        renderItem={renderProductCard}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyState={
          !isLoading && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyText}>No products found</Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    paddingBottom: 100,
  },
  searchWrapper: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
  },
  searchBox: {
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS.medium,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    ...SHADOWS.small,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchPlaceholder: {
    color: '#777',
    fontSize: 14,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
    gap: SPACING.md,
  },
  productCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS.medium,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  productImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#f5f5f5',
  },
  productContent: {
    padding: SPACING.md,
  },
  productName: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
    lineHeight: 18,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  rating: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: '600',
    color: '#ffa500',
  },
  reviews: {
    fontSize: TYPOGRAPHY.size.xs,
    color: '#999',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
  stockBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.small,
  },
  stockText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: '600',
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.md,
    color: '#999',
  },
});
