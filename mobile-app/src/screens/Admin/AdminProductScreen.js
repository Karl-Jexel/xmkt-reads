import React, { useEffect, useState } from 'react';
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
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as ImagePicker from 'expo-image-picker';
import { Formik } from 'formik';
import * as yup from 'yup';
import {
  deleteProductStart,
  deleteProductSuccess,
  deleteProductFailure,
  fetchStart,
  fetchSuccess,
  fetchFailure,
  createProductStart,
  createProductSuccess,
  createProductFailure,
} from '../../store/slices/productSlice';
import { productService } from '../../services/productService';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/colors';

const ProductSchema = yup.object().shape({
  name: yup.string().required('Product name is required').min(3),
  description: yup.string().required('Description is required').min(10),
  price: yup.number().required('Price is required').positive(),
  stock: yup.number().required('Stock is required').positive().integer(),
  category: yup.string().required('Category is required'),
});

const AdminProductScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const isLoading = useSelector((state) => state.products.isLoading);
  const [selectedImages, setSelectedImages] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [categories, setCategories] = useState([
    'Electronics',
    'Accessories',
    'Books',
    'Sports',
    'Home & Kitchen',
  ]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    dispatch(fetchStart());
    try {
      const { data } = await productService.getProducts(1, 100);
      dispatch(fetchSuccess(data));
    } catch (error) {
      dispatch(fetchFailure(error?.response?.data?.message || error.message || 'Failed to load products'));
    }
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Denied', 'We need camera roll permissions');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultiple: true,
      aspect: [4, 3],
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

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Denied', 'We need camera permissions');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setSelectedImages([
        ...selectedImages,
        {
          uri: result.assets[0].uri,
          name: `camera-${Date.now()}`,
        },
      ]);
    }
  };

  const removeImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmitProduct = async (values) => {
    if (selectedImages.length === 0) {
      Alert.alert('Add Images', 'Please add at least one product image');
      return;
    }

    try {
      dispatch(createProductStart());
      
      // In real app, convert images to base64 or FormData
      const productData = {
        name: values.name,
        description: values.description,
        price: parseFloat(values.price),
        stock: parseInt(values.stock),
        category: values.category,
        images: selectedImages.map(img => img.uri),
      };

      const { data } = await productService.createProduct(productData, selectedImages);
      dispatch(createProductSuccess(data?.product || data?.data || productData));
      Alert.alert('Success', data?.message || 'Product created successfully');
      setSelectedImages([]);
      setShowForm(false);
      loadProducts();
    } catch (error) {
      const message = error?.response?.data?.message || error.message || 'Failed to create product';
      dispatch(createProductFailure(message));
      Alert.alert('Error', message);
    }
  };

  const handleDeleteProduct = (productId) => {
    Alert.alert('Delete Product', 'Are you sure?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            dispatch(deleteProductStart());
            await productService.deleteProduct(productId);
            dispatch(deleteProductSuccess(productId));
            Alert.alert('Success', 'Product deleted');
          } catch (error) {
            const message = error?.response?.data?.message || error.message || 'Failed to delete product';
            dispatch(deleteProductFailure(message));
            Alert.alert('Error', message);
          }
        },
      },
    ]);
  };

  const renderProductItem = ({ item }) => (
    <View style={styles.productCard}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productCategory}>{item.category}</Text>
        <Text style={styles.productPrice}>Rs. {item.price.toLocaleString('en-PK')}</Text>
        <Text style={styles.productStock}>Stock: {item.stock}</Text>
      </View>
      <View style={styles.productActions}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate('AdminEditProduct', { product: item })}
        >
          <Text style={styles.editBtnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => handleDeleteProduct(item._id)}
        >
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (showForm) {
    return (
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.formHeader}>
            <TouchableOpacity onPress={() => setShowForm(false)}>
              <Text style={styles.backButton}>← Back</Text>
            </TouchableOpacity>
            <Text style={styles.formTitle}>Add New Product</Text>
            <View style={{ width: 40 }} />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Product Images</Text>
            
            <View style={styles.imageUploadArea}>
              <FlatList
                data={selectedImages}
                renderItem={({ item, index }) => (
                  <View style={styles.imageWrapper}>
                    <Image source={{ uri: item.uri }} style={styles.previewImage} />
                    <TouchableOpacity
                      style={styles.removeImageBtn}
                      onPress={() => removeImage(index)}
                    >
                      <Text style={styles.removeImageText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                )}
                keyExtractor={(_, i) => i.toString()}
                numColumns={2}
                scrollEnabled={false}
              />
            </View>

            <View style={styles.imageButtonGroup}>
              <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
                <Text style={styles.imageBtnText}>📷 From Gallery</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.imageBtn} onPress={takePhoto}>
                <Text style={styles.imageBtnText}>📸 Take Photo</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Product Details</Text>

            <Formik
              initialValues={{
                name: '',
                description: '',
                price: '',
                stock: '',
                category: 'Electronics',
              }}
              validationSchema={ProductSchema}
              onSubmit={handleSubmitProduct}
            >
              {({ values, errors, touched, handleChange, handleSubmit }) => (
                <View>
                  <View style={styles.formGroup}>
                    <Text style={styles.label}>Product Name</Text>
                    <TextInput
                      style={[styles.input, touched.name && errors.name && styles.inputError]}
                      placeholder="Enter product name"
                      value={values.name}
                      onChangeText={handleChange('name')}
                    />
                    {touched.name && errors.name && (
                      <Text style={styles.errorText}>{errors.name}</Text>
                    )}
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={styles.label}>Description</Text>
                    <TextInput
                      style={[
                        styles.input,
                        styles.textArea,
                        touched.description && errors.description && styles.inputError,
                      ]}
                      placeholder="Enter product description"
                      value={values.description}
                      onChangeText={handleChange('description')}
                      multiline
                      numberOfLines={4}
                    />
                    {touched.description && errors.description && (
                      <Text style={styles.errorText}>{errors.description}</Text>
                    )}
                  </View>

                  <View style={styles.row}>
                    <View style={[styles.formGroup, styles.halfField]}>
                      <Text style={styles.label}>Price (Rs.)</Text>
                      <TextInput
                        style={[styles.input, touched.price && errors.price && styles.inputError]}
                        placeholder="0"
                        keyboardType="decimal-pad"
                        value={values.price}
                        onChangeText={handleChange('price')}
                      />
                      {touched.price && errors.price && (
                        <Text style={styles.errorText}>{errors.price}</Text>
                      )}
                    </View>
                    <View style={[styles.formGroup, styles.halfField]}>
                      <Text style={styles.label}>Stock</Text>
                      <TextInput
                        style={[styles.input, touched.stock && errors.stock && styles.inputError]}
                        placeholder="0"
                        keyboardType="number-pad"
                        value={values.stock}
                        onChangeText={handleChange('stock')}
                      />
                      {touched.stock && errors.stock && (
                        <Text style={styles.errorText}>{errors.stock}</Text>
                      )}
                    </View>
                  </View>

                  <View style={styles.formGroup}>
                    <Text style={styles.label}>Category</Text>
                    <View style={styles.categoryGroup}>
                      {categories.map((cat) => (
                        <TouchableOpacity
                          key={cat}
                          style={[
                            styles.categoryBtn,
                            values.category === cat && styles.categoryBtnActive,
                          ]}
                          onPress={() => handleChange('category')(cat)}
                        >
                          <Text
                            style={[
                              styles.categoryBtnText,
                              values.category === cat && styles.categoryBtnTextActive,
                            ]}
                          >
                            {cat}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.submitBtn}
                    onPress={handleSubmit}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text style={styles.submitBtnText}>Create Product</Text>
                    )}
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Manage Products</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setShowForm(true)}
        >
          <Text style={styles.addBtnText}>+ Add Product</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderProductItem}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyText}>No products yet</Text>
            </View>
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
  title: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  addBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS[1],
  },
  addBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: TYPOGRAPHY.size.sm,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS[2],
    padding: SPACING.md,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...SHADOWS.small,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.xs,
  },
  productCategory: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  productPrice: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  productStock: {
    fontSize: TYPOGRAPHY.size.sm,
    color: '#666',
  },
  productActions: {
    gap: SPACING.sm,
  },
  editBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS[1],
  },
  editBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: TYPOGRAPHY.size.sm,
  },
  deleteBtn: {
    backgroundColor: '#ef4444',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS[1],
  },
  deleteBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: TYPOGRAPHY.size.sm,
  },
  formHeader: {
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
  formTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  section: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: SPACING.md,
  },
  imageUploadArea: {
    marginBottom: SPACING.md,
  },
  imageWrapper: {
    flex: 1,
    margin: SPACING.sm,
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: 150,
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
  imageButtonGroup: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  imageBtn: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[1],
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageBtnText: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: COLORS.primary,
  },
  formGroup: {
    marginBottom: SPACING.md,
  },
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  halfField: {
    flex: 1,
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
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    textAlignVertical: 'top',
    paddingTop: SPACING.md,
    height: 100,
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
  categoryGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginBottom: SPACING.sm,
  },
  categoryBtnActive: {
    backgroundColor: COLORS.primary,
  },
  categoryBtnText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: '600',
    color: '#666',
  },
  categoryBtnTextActive: {
    color: '#fff',
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[2],
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.md,
    color: '#666',
  },
});

export default AdminProductScreen;
