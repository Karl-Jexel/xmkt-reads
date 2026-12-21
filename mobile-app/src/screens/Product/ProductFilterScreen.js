import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Slider,
  Switch,
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/colors';

export default function ProductFilterScreen({ onFiltersChange, onClose }) {
  const [priceRange, setPriceRange] = useState([1, 10000]);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedRating, setSelectedRating] = useState(null);

  const categories = [
    'All Categories',
    'Electronics',
    'Accessories',
    'Books',
    'Sports',
    'Home & Kitchen',
  ];

  const ratings = [5, 4, 3, 2, 1];

  const handleClearFilters = () => {
    setPriceRange([1, 10000]);
    setSelectedCategory('All Categories');
    setSelectedRating(null);
    onFiltersChange({ priceRange: [1, 10000], category: 'All Categories', rating: null });
  };

  const handleApplyFilters = () => {
    onFiltersChange({ priceRange, category: selectedCategory, rating: selectedRating });
    onClose?.();
  };

  const renderStars = (count) => {
    return '⭐'.repeat(count) + '☆'.repeat(5 - count);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Filters</Text>
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.closeBtn}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.filterContent} showsVerticalScrollIndicator={false}>
        {/* Price Range */}
        <View style={styles.filterSection}>
          <Text style={styles.sectionTitle}>Price Range</Text>
          <View style={styles.priceInputs}>
            <Text style={styles.priceLabel}>Min: ${priceRange[0]}</Text>
            <Text style={styles.priceLabel}>Max: ${priceRange[1]}</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={1}
            maximumValue={10000}
            minimumTrackTintColor={COLORS.primary}
            maximumTrackTintColor={COLORS.border}
            value={priceRange[0]}
            onValueChange={(value) => setPriceRange([value, priceRange[1]])}
          />
          <Slider
            style={styles.slider}
            minimumValue={1}
            maximumValue={10000}
            minimumTrackTintColor={COLORS.primary}
            maximumTrackTintColor={COLORS.border}
            value={priceRange[1]}
            onValueChange={(value) => setPriceRange([priceRange[0], value])}
          />
        </View>

        {/* Category Filter */}
        <View style={styles.filterSection}>
          <Text style={styles.sectionTitle}>Category</Text>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryButton,
                selectedCategory === cat && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.categoryTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Rating Filter */}
        <View style={styles.filterSection}>
          <Text style={styles.sectionTitle}>Filter by Rating</Text>
          {ratings.map((rating) => (
            <TouchableOpacity
              key={rating}
              style={[
                styles.ratingOption,
                selectedRating === rating && styles.ratingOptionActive,
              ]}
              onPress={() => setSelectedRating(rating)}
            >
              <Text style={styles.ratingStars}>{renderStars(rating)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.clearButton} onPress={handleClearFilters}>
          <Text style={styles.clearButtonText}>Clear All Filters</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton} onPress={handleApplyFilters}>
          <Text style={styles.applyButtonText}>Apply Filters</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.textWhite,
    borderTopLeftRadius: BORDER_RADIUS.xlarge,
    borderTopRightRadius: BORDER_RADIUS.xlarge,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  closeBtn: {
    fontSize: 24,
    color: COLORS.textGrayLight,
  },
  filterContent: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  filterSection: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textDark,
    marginBottom: SPACING.md,
  },
  priceInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  priceLabel: {
    fontSize: 14,
    color: COLORS.textGray,
    fontWeight: '500',
  },
  slider: {
    width: '100%',
    height: 40,
    marginBottom: SPACING.md,
  },
  categoryButton: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.backgroundLight,
    borderRadius: BORDER_RADIUS.medium,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textDark,
    textAlign: 'center',
  },
  categoryTextActive: {
    color: COLORS.textWhite,
  },
  ratingOption: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.backgroundLight,
    borderRadius: BORDER_RADIUS.medium,
    borderWidth: 2,
    borderColor: COLORS.backgroundLight,
  },
  ratingOptionActive: {
    backgroundColor: COLORS.textWhite,
    borderColor: COLORS.primary,
  },
  ratingStars: {
    fontSize: 18,
    textAlign: 'center',
    letterSpacing: 2,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    gap: SPACING.md,
  },
  clearButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
  },
  clearButtonText: {
    color: COLORS.textWhite,
    fontWeight: '600',
    fontSize: 14,
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
  },
  applyButtonText: {
    color: COLORS.textWhite,
    fontWeight: '600',
    fontSize: 14,
  },
});
