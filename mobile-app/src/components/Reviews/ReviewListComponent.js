import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProductReviewsStart,
  fetchProductReviewsSuccess,
  fetchProductReviewsFailure,
} from '../../store/slices/reviewSlice';
import { reviewService } from '../../services/productService';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../../theme/colors';

const ReviewListComponent = ({ productId, onWriteReview }) => {
  const dispatch = useDispatch();
  const { productReviews, isLoading, averageRating } = useSelector(
    (state) => state.reviews
  );
  const [displayCount, setDisplayCount] = useState(3);

  useEffect(() => {
    if (productId) {
      loadReviews();
    }
  }, [productId, dispatch]);

  const loadReviews = async () => {
    dispatch(fetchProductReviewsStart());
    try {
      const { data } = await reviewService.getProductReviews(productId);
      dispatch(
        fetchProductReviewsSuccess({
          reviews: data?.reviews || [],
          averageRating: data?.averageRating || null,
        })
      );
    } catch (err) {
      dispatch(
        fetchProductReviewsFailure(
          err?.response?.data?.message || err.message || 'Failed to load reviews'
        )
      );
    }
  };

  const mockReviews = [
    {
      _id: '1',
      user: { _id: 'u1', first_name: 'Ahmed', last_name: 'Khan', avatar: null },
      rating: 5,
      title: 'Excellent Product!',
      comment:
        'Amazing quality and fast delivery. Highly recommended for everyone who needs this product.',
      images: [],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    },
    {
      _id: '2',
      user: { _id: 'u2', first_name: 'Fatima', last_name: 'Ahmed', avatar: null },
      rating: 4,
      title: 'Good Value',
      comment:
        'Good product. Arrived on time. Packaging could be better but overall satisfied with the purchase.',
      images: [],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
    {
      _id: '3',
      user: { _id: 'u3', first_name: 'Ali', last_name: 'Hassan', avatar: null },
      rating: 5,
      title: 'Perfect!',
      comment:
        'Exactly what I was looking for. Quality matches the description. Will buy again!',
      images: [],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
    {
      _id: '4',
      user: { _id: 'u4', first_name: 'Zara', last_name: 'Ali', avatar: null },
      rating: 3,
      title: 'Average',
      comment:
        'It works fine but nothing special. Expected more for the price but still acceptable.',
      images: [],
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    },
  ];

  const displayedReviews = productReviews.length > 0 ? productReviews : mockReviews;
  const visibleReviews = displayedReviews.slice(0, displayCount);
  const totalRating =
    displayedReviews.length > 0
      ? (
          displayedReviews.reduce((sum, r) => sum + r.rating, 0) /
          displayedReviews.length
        ).toFixed(1)
      : 4.25;

  const getRatingPercentage = (rating) => {
    const count = displayedReviews.filter((r) => r.rating === rating).length;
    return Math.round((count / displayedReviews.length) * 100);
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now - d);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 1) return 'Today';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const ReviewCard = ({ review }) => (
    <View style={styles.reviewCard}>
      {/* User Info & Rating */}
      <View style={styles.reviewHeader}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {review.user.first_name[0]}{review.user.last_name[0]}
            </Text>
          </View>
          <View style={styles.userDetails}>
            <Text style={styles.userName}>
              {review.user.first_name} {review.user.last_name}
            </Text>
            <View style={styles.ratingDateRow}>
              <View style={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Text key={i} style={styles.star}>
                    {i < review.rating ? '⭐' : '☆'}
                  </Text>
                ))}
              </View>
              <Text style={styles.date}>{formatDate(review.createdAt)}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Review Title & Comment */}
      <Text style={styles.reviewTitle}>{review.title}</Text>
      <Text style={styles.reviewComment} numberOfLines={3}>
        {review.comment}
      </Text>

      {/* Review Images */}
      {review.images && review.images.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.imagesContainer}
        >
          {review.images.map((image, idx) => (
            <Image
              key={idx}
              source={{ uri: image }}
              style={styles.reviewImage}
            />
          ))}
        </ScrollView>
      )}

      {/* Helpful Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionIcon}>👍</Text>
          <Text style={styles.actionText}>Helpful</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionIcon}>📝</Text>
          <Text style={styles.actionText}>Report</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Rating Summary */}
      <View style={styles.ratingSummary}>
        <View style={styles.ratingOverall}>
          <Text style={styles.overallRating}>{totalRating}</Text>
          <View style={styles.stars}>
            {[...Array(5)].map((_, i) => (
              <Text key={i} style={styles.star}>
                {i < Math.round(totalRating) ? '⭐' : '☆'}
              </Text>
            ))}
          </View>
          <Text style={styles.reviewCount}>
            {displayedReviews.length} reviews
          </Text>
        </View>

        {/* Rating Distribution */}
        <View style={styles.ratingDistribution}>
          {[5, 4, 3, 2, 1].map((rating) => (
            <View key={rating} style={styles.ratingRow}>
              <Text style={styles.ratingLabel}>{rating}★</Text>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${getRatingPercentage(rating)}%`,
                    },
                  ]}
                />
              </View>
              <Text style={styles.percentage}>
                {getRatingPercentage(rating)}%
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Write Review Button */}
      <TouchableOpacity
        style={styles.writeReviewBtn}
        onPress={onWriteReview}
      >
        <Text style={styles.writeReviewIcon}>✍️</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.writeReviewTitle}>Write a Review</Text>
          <Text style={styles.writeReviewSubtitle}>Share your experience</Text>
        </View>
        <Text style={styles.arrowIcon}>→</Text>
      </TouchableOpacity>

      {/* Reviews List */}
      <View style={styles.reviewsHeader}>
        <Text style={styles.reviewsTitle}>Customer Reviews</Text>
        {displayedReviews.length > 3 && (
          <TouchableOpacity>
            <Text style={styles.sortText}>Newest ↓</Text>
          </TouchableOpacity>
        )}
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color={COLORS.primary} />
      ) : displayedReviews.length === 0 ? (
        <View style={styles.noReviews}>
          <Text style={styles.noReviewsIcon}>📝</Text>
          <Text style={styles.noReviewsText}>No reviews yet</Text>
          <Text style={styles.noReviewsSubtext}>
            Be the first to review this product
          </Text>
        </View>
      ) : (
        <FlatList
          data={visibleReviews}
          renderItem={({ item }) => <ReviewCard review={item} />}
          keyExtractor={(item) => item._id}
          scrollEnabled={false}
          nestedScrollEnabled={true}
        />
      )}

      {/* Load More Button */}
      {displayedReviews.length > displayCount && (
        <TouchableOpacity
          style={styles.loadMoreBtn}
          onPress={() => setDisplayCount(displayCount + 3)}
        >
          <Text style={styles.loadMoreText}>
            Load More Reviews ({displayCount} of {displayedReviews.length})
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: SPACING.md,
  },
  ratingSummary: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  ratingOverall: {
    alignItems: 'center',
    width: '30%',
  },
  overallRating: {
    fontSize: TYPOGRAPHY.size.xxl,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  stars: {
    flexDirection: 'row',
    marginVertical: SPACING.xs,
  },
  star: {
    fontSize: TYPOGRAPHY.size.sm,
    marginHorizontal: 2,
  },
  reviewCount: {
    fontSize: TYPOGRAPHY.size.xs,
    color: '#666',
    fontWeight: '500',
  },
  ratingDistribution: {
    flex: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  ratingLabel: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: '600',
    width: 30,
    color: '#666',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
  },
  progressFill: {
    height: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 3,
  },
  percentage: {
    fontSize: TYPOGRAPHY.size.xs,
    width: 35,
    textAlign: 'right',
    color: '#666',
  },
  writeReviewBtn: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: BORDER_RADIUS[1],
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
  },
  writeReviewIcon: {
    fontSize: TYPOGRAPHY.size.xl,
    marginRight: SPACING.md,
  },
  writeReviewTitle: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  writeReviewSubtitle: {
    fontSize: TYPOGRAPHY.size.xs,
    color: '#666',
    marginTop: 2,
  },
  arrowIcon: {
    fontSize: TYPOGRAPHY.size.md,
    color: COLORS.primary,
    marginLeft: SPACING.md,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  reviewsTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  sortText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  noReviews: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  noReviewsIcon: {
    fontSize: TYPOGRAPHY.size.xxl,
    marginBottom: SPACING.md,
  },
  noReviewsText: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  noReviewsSubtext: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
  },
  reviewCard: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  userInfo: {
    flex: 1,
    flexDirection: 'row',
    gap: SPACING.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '700',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  ratingDateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: TYPOGRAPHY.size.xs,
    color: '#999',
  },
  reviewTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  reviewComment: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#555',
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  imagesContainer: {
    marginBottom: SPACING.md,
  },
  reviewImage: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS[1],
    marginRight: SPACING.sm,
  },
  actionRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    backgroundColor: '#f9f9f9',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS[1],
  },
  actionIcon: {
    fontSize: TYPOGRAPHY.size.md,
  },
  actionText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: '#666',
    fontWeight: '600',
  },
  loadMoreBtn: {
    backgroundColor: '#f9f9f9',
    paddingVertical: SPACING.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[1],
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  loadMoreText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default ReviewListComponent;
