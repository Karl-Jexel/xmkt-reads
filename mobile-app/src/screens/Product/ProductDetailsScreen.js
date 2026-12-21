import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import ReviewListComponent from '../../components/Reviews/ReviewListComponent';
import { createThemeStyles, COLORS, SPACING, BORDER_RADIUS, SHADOWS, TYPOGRAPHY } from '../../theme/theme';

export default function ProductDetailsScreen({ route, navigation }) {
  const { product: initialProduct } = route.params || {};
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    navigation?.setOptions({
      title: initialProduct?.name || 'Product Details',
    });
  }, [initialProduct, navigation]);

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      dispatch(addToCart({
        id: initialProduct._id || initialProduct.id,
        name: initialProduct.name,
        price: initialProduct.price,
        image: initialProduct.images?.[0]?.url,
        quantity,
      }));
      
      // Show success message
      alert(`Added ${quantity} ${quantity > 1 ? 'items' : 'item'} to cart!`);
      setQuantity(1);
    } catch (error) {
      alert('Failed to add to cart');
    } finally {
      setIsAdding(false);
    }
  };

  const handleQuantityChange = (type) => {
    if (type === 'increase') {
      if (quantity < initialProduct.stock) {
        setQuantity(quantity + 1);
      }
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (!initialProduct) {
    return (
      <View style={styles.centerContainer}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Product Image */}
      <Image
        source={{ uri: initialProduct.images?.[0]?.url || 'https://via.placeholder.com/400' }}
        style={styles.mainImage}
      />

      {/* Product Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{initialProduct.name}</Text>

        {/* Rating */}
        <View style={styles.ratingSection}>
          <Text style={styles.rating}>⭐ {initialProduct.ratings || 'N/A'}</Text>
          <Text style={styles.reviews}>({initialProduct.numOfReviews} reviews)</Text>
          <Text style={styles.seller}> • Seller: {initialProduct.seller}</Text>
        </View>

        {/* Price */}
        <Text style={styles.price}>${initialProduct.price}</Text>

        {/* Stock Status */}
        <View style={styles.stockContainer}>
          <Text style={[
            styles.stock,
            { color: initialProduct.stock > 0 ? '#4caf50' : '#d32f2f' }
          ]}>
            {initialProduct.stock > 0 ? `✓ In Stock (${initialProduct.stock})` : '✗ Out of Stock'}
          </Text>
        </View>

        {/* Category & Seller */}
        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Category</Text>
            <Text style={styles.detailValue}>{initialProduct.category}</Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionSection}>
          <Text style={styles.descriptionTitle}>Description</Text>
          <Text style={styles.description}>{initialProduct.description}</Text>
        </View>

        {/* Quantity Selector */}
        {initialProduct.stock > 0 && (
          <View style={styles.quantitySection}>
            <Text style={styles.quantityLabel}>Quantity</Text>
            <View style={styles.quantityControl}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleQuantityChange('decrease')}
                disabled={quantity === 1}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantityValue}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleQuantityChange('increase')}
                disabled={quantity === initialProduct.stock}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Add to Cart Button */}
        <TouchableOpacity
          style={[
            styles.addButton,
            { opacity: initialProduct.stock > 0 ? 1 : 0.5 }
          ]}
          onPress={handleAddToCart}
          disabled={initialProduct.stock === 0 || isAdding}
        >
          {isAdding ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.addButtonText}>🛒 Add to Cart</Text>
          )}
        </TouchableOpacity>

        {/* Reviews Section */}
        <ReviewListComponent 
          productId={initialProduct._id || initialProduct.id}
          onWriteReview={() => {
            navigation.navigate('ReviewScreen', { product: initialProduct });
          }}
        />
      </View>
    </ScrollView>
  );
}

const themeStyles = createThemeStyles();

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundLight,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundLight,
  },
  mainImage: {
    width: '100%',
    height: 300,
    backgroundColor: COLORS.background,
  },
  infoContainer: {
    padding: SPACING.lg,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.md,
  },
  ratingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
  },
  reviews: {
    fontSize: 14,
    color: COLORS.textGrayLight,
  },
  seller: {
    fontSize: 12,
    color: COLORS.textGray,
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.md,
  },
  stockContainer: {
    marginBottom: SPACING.lg,
  },
  stock: {
    fontSize: 14,
    fontWeight: '500',
  },
  detailsRow: {
    flexDirection: 'row',
    marginBottom: SPACING.xl,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: COLORS.textGrayLight,
    marginBottom: SPACING.xs,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textDark,
  },
  descriptionSection: {
    marginBottom: SPACING.xl,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textDark,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: 14,
    color: COLORS.textGray,
    lineHeight: 21,
  },
  quantitySection: {
    marginBottom: SPACING.xl,
  },
  quantityLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textDark,
    marginBottom: SPACING.md,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundLight,
    borderRadius: BORDER_RADIUS.medium,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    width: 140,
  },
  quantityButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.medium,
  },
  quantityButtonText: {
    fontSize: 18,
    color: COLORS.textWhite,
    fontWeight: 'bold',
  },
  quantityValue: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    ...SHADOWS.medium,
  },
  addButtonText: {
    color: COLORS.textWhite,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
