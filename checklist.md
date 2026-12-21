        ITCP318 Integrative Programming and Technology 


        # ITCP239 Programming Language - Design and Implementation (REACT NATIVE)

        ## PROJECT OVERVIEW
        **Single Expo Codebase, Multi-Platform**:
        - One React Native/Expo project
        - Admin dashboard: `npx expo start --web` → browser
        - Customer mobile app: `npx expo start --android` (or iOS)
        - One backend API serves both
        - Same code, platform-specific UI/features using conditionals + responsive design
        - Reuse 90% of backend code

        ## BACKEND CHANGES NEEDED

        ### 1. Authentication & Security
        - [x] JWT tokens (already have)
        - [ ] Update User model to include pushToken field
        - [ ] Endpoint: POST /api/auth/register-token (save/update push token)
        - [ ] Endpoint: DELETE /api/auth/remove-token (remove stale tokens)
        - [ ] Migrate tokens to expo-secure-store format (optional - keep in SQLite initially)

        ### 2. Push Notifications
        - [ ] Install: firebase-admin, expo-server-sdk
        - [ ] Create notification service in backend
        - [ ] Endpoint: POST /api/notifications/send-promo (send promotions)
        - [ ] Endpoint: POST /api/notifications/order-update (send transaction updates)
        - [ ] Store notification history in database
        - [ ] Queue system for reliable delivery (optional)

        ### 3. Search & Filters (Already have, verify)
        - [x] Search endpoint (existing)
        - [x] Price range filter (existing)
        - [x] Category filter (existing)
        - [ ] Verify response format works for mobile

        ### 4. Review/Rating System (Already have, verify)
        - [x] POST /api/reviews (existing)
        - [x] PUT /api/reviews/:id (existing)
        - [ ] Add verified purchase check

        ### 5. Cart & Orders (Already have, keep as-is)
        - [x] Order creation
        - [x] Order status updates
        - [x] Order details endpoint

        ---

        ## REACT NATIVE PROJECT STRUCTURE

        ### Dependencies to Install
        **"expo": "^51.0.0"** (or latest)
        - expo-camera (MP1 - camera)
        - expo-image-picker (photo upload)
        - expo-sqlite (MP4 - cart storage)
        - expo-secure-store (MP2 - JWT tokens)
        - expo-notifications (Term test - push notifications)
        - expo-constants (config management)
        - @react-navigation/native @react-navigation/drawer @react-navigation/bottom-tabs
        - redux react-redux @reduxjs/toolkit (Quiz 3)
        - axios (API calls)
        - formik yup (form validation)
        - react-native-stripe-sdk (MP4 - checkout/payment)

        ### Project Structure
        ```
        mobile-app/
        ├── app.json
        ├── App.tsx (root with navigation setup)
        ├── eas.json (Expo build config)
        ├── navigation/
        │   ├── DrawerNavigator.tsx
        │   ├── BottomTabNavigator.tsx
        │   └── LinkingConfiguration.ts
        ├── src/
        │   ├── screens/
        │   │   ├── Home/
        │   │   │   ├── HomeScreen.tsx
        │   │   │   ├── SearchScreen.tsx
        │   │   │   ├── FilterScreen.tsx
        │   │   ├── Product/
        │   │   │   ├── ProductDetailsScreen.tsx
        │   │   ├── User/
        │   │   │   ├── LoginScreen.tsx
        │   │   │   ├── RegisterScreen.tsx
        │   │   │   ├── ProfileScreen.tsx
        │   │   │   ├── EditProfileScreen.tsx
        │   │   ├── Cart/
        │   │   │   ├── CartScreen.tsx
        │   │   │   ├── CheckoutScreen.tsx
        │   │   │   ├── PaymentScreen.tsx
        │   │   ├── Order/
        │   │   │   ├── OrderListScreen.tsx
        │   │   │   ├── OrderDetailsScreen.tsx
        │   │   ├── Review/
        │   │   │   ├── ReviewListScreen.tsx
        │   │   │   ├── AddReviewScreen.tsx
        │   │   ├── Admin/
        │   │   │   ├── AdminDashboardScreen.tsx
        │   │   │   ├── OrdersManagementScreen.tsx
        │   │   │   ├── UpdateOrderStatusScreen.tsx
        │   │   ├── Notifications/
        │   │   │   └── NotificationDetailsScreen.tsx
        │   ├── components/
        │   │   ├── ProductCard.tsx
        │   │   ├── ReviewCard.tsx
        │   │   ├── ImageGallery.tsx
        │   │   ├── Camera/CameraModule.tsx
        │   │   ├── Common/
        │   │   │   ├── Loader.tsx
        │   │   │   ├── Button.tsx
        │   │   │   ├── Input.tsx
        │   ├── store/ (Redux)
        │   │   ├── store.ts
        │   │   ├── slices/
        │   │   │   ├── authSlice.ts
        │   │   │   ├── productSlice.ts
        │   │   │   ├── cartSlice.ts
        │   │   │   ├── orderSlice.ts
        │   │   │   ├── reviewSlice.ts
        │   │   │   ├── notificationSlice.ts
        │   ├── services/
        │   │   ├── api.ts (axios instance)
        │   │   ├── auth.ts
        │   │   ├── product.ts
        │   │   ├── order.ts
        │   │   ├── review.ts
        │   │   ├── notification.ts (firebase messaging)
        │   │   ├── storage/
        │   │   │   ├── cartStorage.ts (SQLite)
        │   │   │   ├── tokenStorage.ts (expo-secure-store)
        │   ├── utils/
        │   │   ├── validation.ts (Yup schemas)
        │   │   ├── helpers.ts
        │   │   ├── constants.ts
        │   ├── styles/
        │   │   ├── colors.ts
        │   │   ├── spacing.ts
        │   │   ├── typography.ts
        │   ├── types/
        │   │   ├── index.ts (TypeScript types)
        │   ├── hooks/
        │   │   ├── useAuth.ts
        │   │   ├── useCart.ts
        │   │   ├── useNotifications.ts
        ├── __tests__/ (unit tests)
        └── .env.example
        ```

        ---

        ## MILESTONE BREAKDOWN (Aligned with Requirements)

        ### MP1: Product/Service CRUD & Camera (20 pts)
        - [x] API endpoints work (backend)
        - [ ] Display products list with pagination (Quiz 3 - 15pts)
        - [ ] Product details screen + image gallery
        - [ ] Admin: add product with camera/photo upload (10pts)
        - [ ] Admin: edit/delete product (5pts)
        - [ ] Photo picker and camera integration (5pts)

        ### MP2: User Functions (20 pts)
        - [ ] User registration (5pts)
        - [ ] Username/Password login (5pts)
        - [ ] JWT token storage in expo-secure-store (5pts)
        - [ ] Update profile with photo upload (5pts)

        ### MP3: Review Ratings (20 pts)
        - [ ] Display reviews on product details
        - [ ] Add review/rating (verified purchase check)
        - [ ] Update own review (5pts)
        - [ ] Delete review (admin only) (5pts)

        ### MP4: SQLite Cart (20 pts)
        - [ ] Save cart to SQLite before checkout (10pts)
        - [ ] Load cart on app open (5pts)
        - [ ] Delete cart after checkout (5pts)     

        ### TERM TEST - Transactions & Notifications (35 pts)
        - [ ] Complete transaction (10pts)
        - [ ] Admin update order status (5pts)
        - [ ] Send push notification on status update (10pts)
        - [ ] Click notification → view order details (10pts)

        ### QUIZ 1: Search & Filters (15 pts)
        - [ ] Search products (5pts)
        - [ ] Filter by price range (5pts)
        - [ ] Filter by category + price range (5pts)

        ### QUIZ 2: Promotions Notifications (15 pts)
        - [ ] Send push notifications for promos/discounts (10pts)
        - [ ] View notification details (5pts)

        ### QUIZ 3: Redux Implementation (15 pts)
        - [ ] Redux for orders (5pts)
        - [ ] Redux for products (5pts)
        - [ ] Redux for reviews (5pts)

        ### UNIT 1: UI Design with Drawer (20 pts)
        - [ ] Drawer navigation setup
        - [ ] Responsive design
        - [ ] Custom styling (10pts)

        ### UNIT 2: Backend JWT & Push Token Management (20 pts)
        - [ ] JWT stored in expo-secure-store or SQLite (10pts)
        - [ ] Save notification token on user model (5pts)
        - [ ] Update/remove stale tokens (5pts)

        ### TERM TEST LEC (30 pts)
        - [ ] App complexity & features (10pts)
        - [ ] Program execution (no errors) (10pts)
        - [ ] Code quality & contribution (10pts)

        ---

        ## PRIORITY ORDER

        1. **Week 1-2**: Backend setup (push tokens, notification endpoints)
        2. **Week 2-3**: Project scaffolding, Navigation setup, Auth screens
        3. **Week 3-4**: Home, Product list, Product details, Search/filter
        4. **Week 4-5**: Cart (SQLite), Checkout, Payment integration
        5. **Week 5-6**: Redux integration, Reviews, Orders
        6. **Week 6-7**: Admin dashboard, Order management, Notifications
        7. **Week 7-8**: Polish, testing, deployment

        ---

        ## NEXT STEPS

        [ ] Set up Node backend for push notifications  
        [ ] Create React Native project with Expo
        [ ] Install all dependencies
        [ ] Set up Redux store
        [ ] Build authentication flow
        [ ] Implement SQLite cart storage
        [ ] Integrate Firebase Cloud Messaging
        [ ] Build UI screens

        ---