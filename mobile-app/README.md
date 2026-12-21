# XMKT Mobile App

React Native mobile application built with Expo supporting both Android/iOS and web platforms.

## Project Structure

- **src/screens** - Application screens organized by feature
- **src/components** - Reusable UI components (Web, Mobile, Shared)
- **src/services** - API calls and external service integrations
- **src/store** - Redux store and slices
- **src/hooks** - Custom React hooks
- **src/utils** - Utility functions and constants
- **src/styles** - Global styling and theme
- **src/types** - TypeScript type definitions

## Getting Started

### 1. Install Dependencies

```bash
cd mobile-app
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env
```

Edit `.env` and update:
- `EXPO_PUBLIC_API_URL` - Your backend API URL (e.g., http://localhost:5000/api)
- `EXPO_PUBLIC_FIREBASE_PROJECT_ID` - Firebase project ID
- `EXPO_PUBLIC_FIREBASE_API_KEY` - Firebase API key
- `STRIPE_PUBLISHABLE_KEY` - Stripe public key

### 3. Run the Project

**Web (Admin Dashboard)**
```bash
npm run web
```

**Android**
```bash
npm run android
```
Or with Expo CLI:
```bash
expo start --android
```

**iOS**
```bash
npm run ios
```

## Available Scripts

- `npm start` - Start Expo dev server
- `npm run web` - Run on web
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run build` - Build for iOS and Android
- `npm run submit` - Submit builds to app stores
- `npm test` - Run tests

## Features (In Development)

### MP1: Product Management
- [x] Product list with pagination
- [ ] Product details page
- [ ] Product search and filters
- [ ] Admin: Add/Edit/Delete products
- [ ] Photo upload/camera integration

### MP2: User Management
- [ ] User registration
- [ ] Login/Logout
- [ ] Profile management
- [ ] JWT token storage

### MP3: Reviews & Ratings
- [ ] Display reviews
- [ ] Add/Edit reviews
- [ ] Rating system

### MP4: Cart & SQLite
- [x] Redux cart state
- [ ] SQLite local storage
- [ ] Persist cart on app reload

### TERM TEST: Orders & Notifications
- [ ] Order creation
- [ ] Order status tracking
- [ ] Push notifications
- [ ] Notification handling

### QUIZ 1: Search & Filters
- [ ] Product search
- [ ] Price range filter
- [ ] Category filter

### QUIZ 2: Promotions
- [ ] Promo notifications
- [ ] Notification history

### QUIZ 3: Redux
- [x] Redux store setup
- [ ] Implement Redux in screens

### UNIT 1: UI Design
- [ ] Drawer navigation
- [ ] Bottom tab navigation
- [ ] Responsive design

### UNIT 2: Backend Integration
- [ ] JWT token management
- [ ] Push token registration
- [ ] Notification endpoints

## Project Dependencies

### Core
- React 18.2.0
- React Native 0.73.2
- Expo 51.0.0

### Navigation
- @react-navigation/native
- @react-navigation/drawer
- @react-navigation/bottom-tabs
- @react-navigation/stack

### State Management
- Redux & React-Redux
- @reduxjs/toolkit

### Storage
- expo-sqlite
- expo-secure-store

### Features
- expo-camera
- expo-image-picker
- expo-notifications
- stripe-react-native

### Utilities
- axios
- formik & yup
- react-native-web

## Next Steps

1. ✅ Project scaffolding
2. 🔲 Install dependencies: `npm install`
3. 🔲 Set up environment variables
4. 🔲 Create login/register screens
5. 🔲 Build home/product screens
6. 🔲 Implement cart functionality
7. 🔲 Set up push notifications
8. 🔲 Admin dashboard screens
9. 🔲 Testing & deployment

## Notes

- Use TypeScript for type safety
- Screen-specific styles go in individual screen files
- Shared components in `src/components/Shared`
- Web-only components in `src/components/Web`
- Mobile-only components in `src/components/Mobile`
- Use Redux hooks from `@hooks/index` for state management

## Backend Requirements

Ensure your Node.js backend has these endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/register-token` (for push notifications)
- `DELETE /api/auth/remove-token`
- `GET /api/products` with pagination, search, filters
- `POST /api/orders`
- `PUT /api/orders/:id`
- `POST /api/reviews`
- `PUT /api/reviews/:id`
- `POST /api/notifications/send-promo`
- `POST /api/notifications/send-order-update`

See your backend documentation for full API details.
