import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { Formik } from 'formik';
import * as yup from 'yup';
import { createOrderStart, createOrderSuccess, createOrderFailure } from '../../store/slices/orderSlice';
import { orderService } from '../../services/productService';
import { clearCart } from '../../store/slices/cartSlice';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/colors';

const CheckoutSchema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone number is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  province: yup.string().required('Province is required'),
  postalCode: yup.string().required('Postal code is required'),
  country: yup.string().required('Country is required'),
});

const CheckoutScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items || []);
  const authUser = useSelector((state) => state.auth.user);
  const orderLoading = useSelector((state) => state.orders.isLoading);
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + tax + shipping;

  const handleSubmitOrder = async (values) => {
    try {
      // Prepare order data
      const orderData = {
        orderItems: cartItems.map(item => ({
          product: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        shippingInfo: {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          phone: values.phone,
          address: values.address,
          city: values.city,
          province: values.province,
          postalCode: values.postalCode,
          country: values.country,
        },
        itemsPrice: subtotal,
        taxPrice: tax,
        shippingPrice: shipping,
        totalPrice: total,
        paymentInfo: {
          method: paymentMethod,
          status: 'pending',
        },
      };

      dispatch(createOrderStart());
      const { data } = await orderService.createOrder(orderData);
      const createdOrder = data?.order || data?.data || orderData;
      dispatch(createOrderSuccess(createdOrder));
      dispatch(clearCart());
      navigation.navigate('OrderConfirm', { order: createdOrder });
    } catch (error) {
      const message = error?.response?.data?.message || error.message || 'Failed to create order';
      dispatch(createOrderFailure(message));
      Alert.alert('Error', message);
    }
  };

  if (cartItems.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No items in cart</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Back to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Checkout Progress */}
        <View style={styles.progressBar}>
          <View style={styles.progressDot}>
            <Text style={styles.progressText}>🛒</Text>
          </View>
          <View style={styles.progressLine} />
          <View style={[styles.progressDot, styles.progressActive]}>
            <Text style={styles.progressText}>📍</Text>
          </View>
          <View style={styles.progressLine} />
          <View style={styles.progressDot}>
            <Text style={styles.progressText}>💳</Text>
          </View>
        </View>

        {/* Shipping Address Form */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping Address</Text>

          <Formik
            initialValues={{
              firstName: authUser?.first_name || '',
              lastName: authUser?.last_name || '',
              email: authUser?.email || '',
              phone: '',
              address: '',
              city: '',
              province: '',
              postalCode: '',
              country: 'Pakistan',
            }}
            validationSchema={CheckoutSchema}
            onSubmit={handleSubmitOrder}
          >
            {({ values, errors, touched, handleChange, handleSubmit }) => (
              <View>
                {/* Name Fields */}
                <View style={styles.row}>
                  <View style={styles.halfField}>
                    <Text style={styles.label}>First Name</Text>
                    <TextInput
                      style={[styles.input, touched.firstName && errors.firstName && styles.inputError]}
                      placeholder="First Name"
                      value={values.firstName}
                      onChangeText={handleChange('firstName')}
                      editable={!orderLoading}
                    />
                    {touched.firstName && errors.firstName && (
                      <Text style={styles.errorText}>{errors.firstName}</Text>
                    )}
                  </View>
                  <View style={styles.halfField}>
                    <Text style={styles.label}>Last Name</Text>
                    <TextInput
                      style={[styles.input, touched.lastName && errors.lastName && styles.inputError]}
                      placeholder="Last Name"
                      value={values.lastName}
                      onChangeText={handleChange('lastName')}
                      editable={!orderLoading}
                    />
                    {touched.lastName && errors.lastName && (
                      <Text style={styles.errorText}>{errors.lastName}</Text>
                    )}
                  </View>
                </View>

                {/* Email & Phone */}
                <View style={styles.row}>
                  <View style={styles.halfField}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                      style={[styles.input, touched.email && errors.email && styles.inputError]}
                      placeholder="email@example.com"
                      value={values.email}
                      onChangeText={handleChange('email')}
                      keyboardType="email-address"
                      editable={!orderLoading}
                    />
                    {touched.email && errors.email && (
                      <Text style={styles.errorText}>{errors.email}</Text>
                    )}
                  </View>
                  <View style={styles.halfField}>
                    <Text style={styles.label}>Phone</Text>
                    <TextInput
                      style={[styles.input, touched.phone && errors.phone && styles.inputError]}
                      placeholder="+923001234567"
                      value={values.phone}
                      onChangeText={handleChange('phone')}
                      keyboardType="phone-pad"
                      editable={!orderLoading}
                    />
                    {touched.phone && errors.phone && (
                      <Text style={styles.errorText}>{errors.phone}</Text>
                    )}
                  </View>
                </View>

                {/* Address */}
                <View style={styles.fullField}>
                  <Text style={styles.label}>Address</Text>
                  <TextInput
                    style={[styles.input, styles.textArea, touched.address && errors.address && styles.inputError]}
                    placeholder="Street address"
                    value={values.address}
                    onChangeText={handleChange('address')}
                    multiline
                    numberOfLines={3}
                    editable={!orderLoading}
                  />
                  {touched.address && errors.address && (
                    <Text style={styles.errorText}>{errors.address}</Text>
                  )}
                </View>

                {/* City, Province, Postal Code */}
                <View style={styles.row}>
                  <View style={styles.thirdField}>
                    <Text style={styles.label}>City</Text>
                    <TextInput
                      style={[styles.input, touched.city && errors.city && styles.inputError]}
                      placeholder="City"
                      value={values.city}
                      onChangeText={handleChange('city')}
                      editable={!orderLoading}
                    />
                    {touched.city && errors.city && (
                      <Text style={styles.errorText}>{errors.city}</Text>
                    )}
                  </View>
                  <View style={styles.thirdField}>
                    <Text style={styles.label}>Province</Text>
                    <TextInput
                      style={[styles.input, touched.province && errors.province && styles.inputError]}
                      placeholder="Province"
                      value={values.province}
                      onChangeText={handleChange('province')}
                      editable={!orderLoading}
                    />
                    {touched.province && errors.province && (
                      <Text style={styles.errorText}>{errors.province}</Text>
                    )}
                  </View>
                  <View style={styles.thirdField}>
                    <Text style={styles.label}>Postal Code</Text>
                    <TextInput
                      style={[styles.input, touched.postalCode && errors.postalCode && styles.inputError]}
                      placeholder="12345"
                      value={values.postalCode}
                      onChangeText={handleChange('postalCode')}
                      editable={!orderLoading}
                    />
                    {touched.postalCode && errors.postalCode && (
                      <Text style={styles.errorText}>{errors.postalCode}</Text>
                    )}
                  </View>
                </View>

                {/* Country */}
                <View style={styles.fullField}>
                  <Text style={styles.label}>Country</Text>
                  <TextInput
                    style={styles.input}
                    value={values.country}
                    editable={false}
                  />
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                  style={[styles.submitButton, orderLoading && styles.submitButtonDisabled]}
                  onPress={handleSubmit}
                  disabled={orderLoading}
                >
                  {orderLoading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text style={styles.submitButtonText}>Continue to Payment</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}
          </Formik>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>

          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Subtotal</Text>
              <Text style={styles.value}>Rs. {subtotal.toLocaleString('en-PK')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Tax (10%)</Text>
              <Text style={styles.value}>Rs. {tax.toLocaleString('en-PK')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Shipping</Text>
              <Text style={styles.value}>Rs. {shipping.toLocaleString('en-PK')}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>Rs. {total.toLocaleString('en-PK')}</Text>
            </View>
          </View>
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
  content: {
    flex: 1,
    padding: SPACING.md,
  },
  progressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
    justifyContent: 'center',
  },
  progressDot: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressActive: {
    backgroundColor: COLORS.primary,
  },
  progressText: {
    fontSize: TYPOGRAPHY.size.xl,
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#f0f0f0',
    marginHorizontal: SPACING.sm,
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
  row: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  halfField: {
    flex: 1,
  },
  thirdField: {
    flex: 1,
  },
  fullField: {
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
    backgroundColor: '#f9f9f9',
  },
  inputError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  textArea: {
    textAlignVertical: 'top',
    paddingTop: SPACING.md,
  },
  errorText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: '#ef4444',
    marginTop: SPACING.xs,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[2],
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '700',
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
  totalRow: {
    paddingTopMargin: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    marginTop: SPACING.sm,
  },
  value: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: '600',
    color: '#1a1a1a',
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: TYPOGRAPHY.size.lg,
    color: '#666',
    marginBottom: SPACING.md,
  },
  backButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS[2],
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default CheckoutScreen;
