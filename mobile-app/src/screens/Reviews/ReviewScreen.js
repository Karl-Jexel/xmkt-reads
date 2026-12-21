import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
  ActivityIndicator,
  FlatList,
  Modal,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as ImagePicker from 'expo-image-picker';
import { Formik } from 'formik';
import * as yup from 'yup';
import {
  createReviewStart,
  createReviewSuccess,
  createReviewFailure,
} from '../../store/slices/reviewSlice';
import { reviewService } from '../../services/productService';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/colors';

const ReviewSchema = yup.object().shape({
  rating: yup.number().required('Please select a rating').min(1).max(5),
  title: yup.string().required('Review title is required').min(3),
  comment: yup.string().required('Please write a review').min(10),
});

const ReviewScreen = ({ route, navigation }) => {
  const { product, orderId } = route.params || {};
  const dispatch = useDispatch();
  const isLoading = useSelector((state) => state.reviews.isLoading);

  const [selectedImages, setSelectedImages] = useState([]);
  const [showRatingPicker, setShowRatingPicker] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Denied', 'We need camera roll permissions');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultiple: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const newImages = result.assets.map((asset) => ({
        uri: asset.uri,
        name: asset.fileName || `image-${Date.now()}`,
      }));
      setSelectedImages([...selectedImages, ...newImages]);
    }
  };

  const removeImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmitReview = async (values) => {
    try {
      if (!orderId) {
        Alert.alert('Cannot submit review', 'This backend requires a delivered order ID before posting a review.');
        return;
      }

      dispatch(createReviewStart());

      const reviewData = {
        product: product?._id,
        orderId,
        rating: selectedRating,
        comment: values.comment,
      };
      const { data } = await reviewService.createReview(reviewData, selectedImages);
      const createdReview = data?.data;
      dispatch(createReviewSuccess(createdReview));
      Alert.alert('Success', data?.message || 'Review submitted successfully');
      navigation.goBack();
    } catch (error) {
      const message = error?.response?.data?.message || error.message || 'Failed to submit review';
      dispatch(createReviewFailure(message));
      Alert.alert('Error', message);
    }
  };

  const StarRating = ({ value, onPress }) => (
    <View style={styles.starRow}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity key={star} onPress={() => onPress(star)}>
          <Text
            style={[
              styles.star,
              {
                fontSize: TYPOGRAPHY.size.xxxl,
                color: star <= value ? '#FFD700' : '#ddd',
              },
            ]}
          >
            ⭐
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Write a Review</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Product Info (if available) */}
        {product && (
          <View style={styles.productInfo}>
            {product.image && (
              <Image
                source={{ uri: product.image }}
                style={styles.productImage}
              />
            )}
            <View style={styles.productDetails}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>
                Rs. {product.price?.toLocaleString('en-PK')}
              </Text>
            </View>
          </View>
        )}

        {/* Rating Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Rating</Text>
          <StarRating value={selectedRating} onPress={setSelectedRating} />
          <Text style={styles.ratingText}>
            {selectedRating > 0
              ? ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][selectedRating - 1]
              : 'Please rate this product'}
          </Text>
        </View>

        {/* Review Form */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Review</Text>

          <Formik
            initialValues={{
              rating: selectedRating,
              title: '',
              comment: '',
            }}
            validationSchema={ReviewSchema}
            onSubmit={handleSubmitReview}
          >
            {({ values, errors, touched, handleChange, handleSubmit }) => (
              <View>
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Review Title</Text>
                  <TextInput
                    style={[
                      styles.input,
                      touched.title && errors.title && styles.inputError,
                    ]}
                    placeholder="Summarize your experience"
                    value={values.title}
                    onChangeText={handleChange('title')}
                    placeholderTextColor="#ccc"
                  />
                  {touched.title && errors.title && (
                    <Text style={styles.errorText}>{errors.title}</Text>
                  )}
                </View>

                <View style={styles.formGroup}>
                  <Text style={styles.label}>Your Review</Text>
                  <TextInput
                    style={[
                      styles.input,
                      styles.textArea,
                      touched.comment && errors.comment && styles.inputError,
                    ]}
                    placeholder="Share your detailed experience with this product..."
                    value={values.comment}
                    onChangeText={handleChange('comment')}
                    multiline
                    numberOfLines={5}
                    placeholderTextColor="#ccc"
                  />
                  {touched.comment && errors.comment && (
                    <Text style={styles.errorText}>{errors.comment}</Text>
                  )}
                </View>

                {/* Images Section */}
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Add Photos ({selectedImages.length}/5)</Text>

                  {selectedImages.length > 0 && (
                    <FlatList
                      data={selectedImages}
                      renderItem={({ item, index }) => (
                        <View style={styles.imageWrapper}>
                          <Image
                            source={{ uri: item.uri }}
                            style={styles.reviewImage}
                          />
                          <TouchableOpacity
                            style={styles.removeImageBtn}
                            onPress={() => removeImage(index)}
                          >
                            <Text style={styles.removeImageText}>✕</Text>
                          </TouchableOpacity>
                        </View>
                      )}
                      keyExtractor={(_, i) => i.toString()}
                      numColumns={3}
                      scrollEnabled={false}
                      columnWrapperStyle={{ gap: SPACING.sm }}
                    />
                  )}

                  {selectedImages.length < 5 && (
                    <TouchableOpacity
                      style={styles.addImageBtn}
                      onPress={pickImage}
                    >
                      <Text style={styles.addImageIcon}>📸</Text>
                      <Text style={styles.addImageText}>Add Photo</Text>
                    </TouchableOpacity>
                  )}
                </View>

                {/* Helpful Hints */}
                <View style={styles.hintsBox}>
                  <Text style={styles.hintsTitle}>Tips for a helpful review:</Text>
                  <Text style={styles.hint}>✓ Be honest and objective</Text>
                  <Text style={styles.hint}>✓ Focus on product quality and performance</Text>
                  <Text style={styles.hint}>✓ Include relevant photos</Text>
                  <Text style={styles.hint}>
                    ✓ Avoid mentioning delivery or customer service
                  </Text>
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={handleSubmit}
                  disabled={isLoading || selectedRating === 0}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={styles.submitBtnText}>Submit Review</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </Formik>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    fontSize: TYPOGRAPHY.size.md,
    color: COLORS.primary,
    fontWeight: '600',
  },
  title: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  productInfo: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    gap: SPACING.md,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS[1],
    backgroundColor: '#f0f0f0',
  },
  productDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  productName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  productPrice: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: COLORS.primary,
  },
  section: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.md,
  },
  starRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.md,
    justifyContent: 'center',
  },
  star: {
    marginHorizontal: SPACING.sm,
  },
  ratingText: {
    textAlign: 'center',
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  formGroup: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d0d0d0',
    borderRadius: BORDER_RADIUS[1],
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: TYPOGRAPHY.size.md,
    color: '#1a1a1a',
    backgroundColor: '#fff',
  },
  textArea: {
    textAlignVertical: 'top',
    paddingTop: SPACING.md,
    height: 120,
  },
  inputError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: '#ef4444',
    marginTop: SPACING.xs,
  },
  imageWrapper: {
    position: 'relative',
    marginBottom: SPACING.sm,
  },
  reviewImage: {
    width: '100%',
    height: 100,
    borderRadius: BORDER_RADIUS[1],
    backgroundColor: '#f0f0f0',
  },
  removeImageBtn: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    backgroundColor: '#ef4444',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeImageText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.md,
  },
  addImageBtn: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS[1],
    paddingVertical: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  addImageIcon: {
    fontSize: TYPOGRAPHY.size.xxxl,
    marginBottom: SPACING.sm,
  },
  addImageText: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: COLORS.primary,
  },
  hintsBox: {
    backgroundColor: '#f0f7ff',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[1],
    marginBottom: SPACING.md,
  },
  hintsTitle: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  hint: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
    marginBottom: SPACING.xs,
    lineHeight: 18,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[2],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
  },
});

export default ReviewScreen;
