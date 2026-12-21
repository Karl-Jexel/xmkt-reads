# Mobile App Testing Checklist

## ✅ Setup
- [ ] Run `npm install` to ensure all dependencies are installed
- [ ] Run `npm start` to start Expo development server
- [ ] Open Expo Go app on your phone or start iOS/Android simulator
- [ ] Scan QR code or navigate to localhost:8081

---

## 🔐 Authentication Flow

### Login Screen
- [ ] App loads with LoginScreenBranded (not authenticated)
- [ ] Can toggle between Login and Register views
- [ ] Email/password fields accept input
- [ ] Submit button triggers Redux `loginStart` action
- [ ] After successful login, navigates to AppTabs (bottom tabs)

### Register Screen
- [ ] Register form loads with email, password, name fields
- [ ] Form validation works (required fields, email format)
- [ ] Submit button triggers Redux `registerStart` action
- [ ] Can toggle back to Login view
- [ ] After successful registration, auto-logs in and shows AppTabs

---

## 🏠 Home Screen (Tab)
- [ ] Home tab appears in bottom navigation (🏠)
- [ ] Displays featured products or banner
- [ ] Can navigate to Product Details by tapping a product
- [ ] Bottom navigation is visible and sticky

---

## 🛍️ Store / Products Tab

### Product List Screen
- [ ] Products tab loads with ProductStack navigation
- [ ] Displays list of products in format: image, name, price, category
- [ ] Search/filter functionality available (if implemented)
- [ ] Tap on product navigates to ProductDetailsScreen
- [ ] Back button returns to product list

### Product Details Screen
- [ ] Product image displays at top
- [ ] Product name, price, rating, stock status visible
- [ ] Description section content displays
- [ ] Quantity selector works (+/- buttons)
- [ ] "Add to Cart" button is clickable
- [ ] **NEW:** Reviews section displays at bottom
  - [ ] Shows overall rating (e.g., 4.25⭐)
  - [ ] Shows rating distribution (5⭐: 50%, 4⭐: 25%, etc.)
  - [ ] Shows list of up to 3 reviews with users, titles, comments
  - [ ] "Share Your Experience" / "Write a Review" button visible
  - [ ] "Load More Reviews" button appears if >3 reviews
  - [ ] Tapping "Write a Review" navigates to ReviewScreen

### Review Screen (NEW)
- [ ] Screen title: "Write a Review"
- [ ] Product info card shows at top (image, name, price)
- [ ] **Star rating picker** - Can tap 1-5 stars
  - [ ] Selected rating displays text (Poor/Fair/Good/Very Good/Excellent)
  - [ ] Stars highlight in gold when selected
- [ ] **Review form fields:**
  - [ ] Review Title input (shows error if <3 chars)
  - [ ] Review Comment input (shows error if <10 chars)
- [ ] **Photo upload section:**
  - [ ] "Add Photo" button opens image picker (gallery/camera)
  - [ ] Can select multiple images (up to 5)
  - [ ] Image previews display in 3-column grid
  - [ ] Remove (✕) button visible on each image
  - [ ] Counter shows "Add Photos (2/5)"
- [ ] **Tips box** showing best practices is visible
- [ ] "Submit Review" button
  - [ ] Disabled if no rating selected
  - [ ] Shows loading state when submitted
  - [ ] Display success alert after submission
  - [ ] Navigate back to ProductDetails after submission

---

## 🛒 Cart Tab

### Cart Screen
- [ ] Cart tab shows in bottom navigation (🛒)
- [ ] Initially empty or shows products added to cart
- [ ] Each item shows:
  - [ ] Product image
  - [ ] Product name and price
  - [ ] Quantity controls (+/- buttons)
  - [ ] Remove button
- [ ] Cart totals display:
  - [ ] Subtotal = sum of (price × quantity)
  - [ ] Tax = 10% of subtotal
  - [ ] Shipping = Rs. 500 (if items in cart)
  - [ ] **Total = Subtotal + Tax + Shipping**
- [ ] "Proceed to Checkout" button navigates to CheckoutScreen
- [ ] "Clear Cart" button shows confirmation dialog before clearing

### Checkout Screen
- [ ] Progress bar shows: Cart → Shipping → Payment
- [ ] Order summary section shows:
  - [ ] All items with quantities
  - [ ] Subtotal, Tax, Shipping, Total
- [ ] Shipping form with Formik validation:
  - [ ] First Name, Last Name, Email, Phone fields
  - [ ] Street Address, City, Province/State, Postal Code, Country
  - [ ] All fields required (shows red error text if empty)
  - [ ] Email format validation
  - [ ] Auto-populates from user profile if logged in
- [ ] "Continue to Payment" button
  - [ ] Validates form before proceeding
  - [ ] Navigates to OrderConfirmationScreen on success

### Order Confirmation Screen
- [ ] Success checkmark icon displays
- [ ] Order number auto-generated (e.g., "ORD-1710873600000")
- [ ] Order details show:
  - [ ] Order date
  - [ ] Shipping address from checkout form
  - [ ] All ordered items with quantities
  - [ ] Order total breakdown
- [ ] Timeline shows:
  - [ ] ✓ Order Placed (completed, first step)
  - [ ] ⏳ Processing (in progress)
  - [ ] ⏳ Shipped (upcoming)
  - [ ] ⏳ Delivered (upcoming)
- [ ] Buttons:
  - [ ] "Back to Home" navigates to HomeScreen
  - [ ] "View Orders" navigates to OrderHistoryScreen

---

## 👤 Profile Tab

### Profile Screen
- [ ] Profile tab shows in bottom navigation (👤)
- [ ] User info displays at top:
  - [ ] Avatar with initials (e.g., "AK" for Ahmed Khan)
  - [ ] Full name
  - [ ] Email address
- [ ] Quick stats show:
  - [ ] Orders count (e.g., "12 Orders")
  - [ ] Average rating (e.g., "4.8 Rating")
  - [ ] Reviews count (e.g., "8 Reviews")
- [ ] Account section shows menu items:
  - [ ] "My Orders" 📦 with arrow
  - [ ] "My Reviews" ⭐ with arrow
  - [ ] "Wishlist" 💕 with arrow
  - [ ] "Addresses" 📍 with arrow
- [ ] **Admin Panel** (visible only if user.role === 'admin'):
  - [ ] "Manage Products" menu item with arrow
  - [ ] "Admin Dashboard" menu item (if implemented)
  - [ ] "All Orders" menu item
- [ ] Settings section:
  - [ ] Notifications toggle switch (on/off)
  - [ ] Email Updates toggle switch (on/off)
  - [ ] "Change Password" button
  - [ ] "About" button
- [ ] Danger zone:
  - [ ] "Logout" button (red) - shows confirmation dialog
  - [ ] "Deactivate Account" button (red) - shows confirmation dialog
- [ ] Tapping "My Orders" navigates to OrderHistoryScreen

### Order History Screen
- [ ] Screen title: "My Orders"
- [ ] Pull-to-refresh functionality works
- [ ] If no orders:
  - [ ] "No Orders Yet" message displays
  - [ ] "Go Shopping" button navigates to Store tab
- [ ] If orders exist, each order card shows:
  - [ ] Order number (e.g., "ORD-xyz123")
  - [ ] Order date (formatted)
  - [ ] Status badge with color:
    - [ ] Green for "Delivered"
    - [ ] Blue for "Shipped"
    - [ ] Yellow for "Processing"
    - [ ] Red for "Cancelled"
  - [ ] Item count (e.g., "2 items")
  - [ ] Total price (e.g., "Rs. 5,400")
  - [ ] "View Details" button
  - [ ] "Cancel Order" button (only for non-delivered orders)
- [ ] Tapping "View Details" shows order details (mock data)
- [ ] Tapping "Cancel Order" shows confirmation dialog

---

## 🛠️ Admin Screens (Only if user.role === 'admin')

### Manage Products Screen
- [ ] Screen title: "Manage Products"
- [ ] Toggle between "Product List" and "Add Product" views
- [ ] **List View:**
  - [ ] Shows all products in table-like format
  - [ ] Columns: Image, Name, Category, Price, Stock
  - [ ] Each product has Edit button ✏️ and Delete button 🗑️
  - [ ] Tapping Edit navigates to AdminEditProductScreen
  - [ ] Tapping Delete shows confirmation dialog
- [ ] **Add Product View:**
  - [ ] Photo picker section:
    - [ ] "Gallery" button opens image picker (multiple select)
    - [ ] "Camera" button opens camera (single photo)
    - [ ] Image preview grid shows selected images in 3 columns
    - [ ] Remove (✕) button overlays each image
    - [ ] Counter shows "Add Photos (3/10)"
  - [ ] Form fields (with Formik validation):
    - [ ] Product Name (required, min 3 chars)
    - [ ] Description (required, min 10 chars)
    - [ ] Price (required, positive number)
    - [ ] Stock (required, positive integer)
    - [ ] Category (selectable pills: Electronics, Accessories, Books, Sports, Home & Kitchen)
  - [ ] "Submit" button
    - [ ] Shows loading state when submitting
    - [ ] Success alert after creation
  - [ ] Form validation shows error messages (red text) for invalid fields

### Edit Product Screen
- [ ] Screen title: "Edit Product"
- [ ] Form pre-populates with existing product data:
  - [ ] Product name, description, price, stock
  - [ ] Category pre-selected
  - [ ] Existing images display with "Existing" badge
- [ ] Can add new images:
  - [ ] Photo picker works same as Add screen
  - [ ] New images don't have "Existing" badge
  - [ ] Can mix existing and new images
- [ ] Can remove:
  - [ ] Existing images (shows badge)
  - [ ] New images (no badge)
- [ ] "Update" button
  - [ ] Shows loading state
  - [ ] Success alert after update
  - [ ] Navigates back to product list

---

## 📱 Navigation Flow

- [ ] Bottom navigation tabs visible in all app screens
- [ ] Tab switching doesn't lose screen state (try: add to cart → switch tabs → back to cart)
- [ ] Back button works correctly within stacks
- [ ] HeaderBackVisible false on root screens (Home, Cart, Profile, Products)
- [ ] All screens have proper stack navigation headers

---

## 🔄 Redux Integration

### Cart Slice
- [ ] Add to cart: Item appears in cart with quantity 1
- [ ] Add duplicate: Quantity increases, no duplicate item
- [ ] Update quantity: +/- buttons change quantity
- [ ] Remove item: Item disappears from cart
- [ ] Clear cart: All items removed
- [ ] Cart persists when switching tabs

### Auth Slice
- [ ] Login success: user data stored, isAuthenticated = true
- [ ] Register success: user data stored, isAuthenticated = true
- [ ] Logout: isAuthenticated = false, user cleared, shows LoginScreen
- [ ] User profile data available (name, email, role, avatar)

### Order Slice  
- [ ] Create order: Checkout form → OrderConfirmationScreen
- [ ] Order data contains: items, address, date, status
- [ ] Fetch orders: OrderHistoryScreen loads user's orders
- [ ] Status tracking: Orders show correct status (Delivered/Shipped/Processing/Cancelled)

### Review Slice
- [ ] Create review: ReviewScreen → success alert → back to ProductDetails
- [ ] Fetch product reviews: ReviewListComponent shows reviews on ProductDetails
- [ ] Average rating: Calculated correctly from reviews
- [ ] Rating distribution: Percentages calculated correctly

---

## 🖼️ Image Handling

### Image Picker (AdminProductScreen, ReviewScreen)
- [ ] **Gallery picker:**
  - [ ] Open gallery on device
  - [ ] Can select single image
  - [ ] Can select multiple images (multiSelect=true)
  - [ ] Images appear in preview grid
  - [ ] Image quality compresses to 0.8
- [ ] **Camera picker:**
  - [ ] Open camera on device
  - [ ] Can take photo
  - [ ] Photo appears in preview
  - [ ] Can allow editing before confirming
- [ ] **Permissions:**
  - [ ] First launch requests permission
  - [ ] Permission grant works
  - [ ] Permission deny shows alert

---

## 🎨 UI/UX Verification

- [ ] All screens use consistent theme colors (primary = #007AFF or configured)
- [ ] Text sizes consistent with TYPOGRAPHY tokens
- [ ] Spacing consistent with SPACING tokens (xs, sm, md, lg, xl)
- [ ] Border radius consistent with BORDER_RADIUS tokens
- [ ] Buttons have consistent styling
- [ ] Forms show error states (red border, red text)
- [ ] Loading states show ActivityIndicator
- [ ] Success alerts appear with proper messaging
- [ ] Confirmation dialogs appear for destructive actions
- [ ] All text is readable (sufficient contrast)
- [ ] No layout overflow on small screens

---

## 🔗 Deep Navigation (Advanced)

- [ ] HomeScreen → ProductList → ProductDetails → ReviewScreen works
- [ ] ProfileScreen → OrderHistory → view order details works
- [ ] ProfileScreen (admin) → Manage Products → Edit Product works
- [ ] CartStack → Checkout → OrderConfirmation works
- [ ] Can go back through all stack levels

---

## 🐛 Error Handling

- [ ] Form submission without required fields shows validation errors
- [ ] Network errors (if API called) show error alert
- [ ] Image picker cancellation doesn't crash app
- [ ] Logout confirmation cancel doesn't logout
- [ ] Delete confirmation cancel doesn't delete

---

## 📊 Performance

- [ ] App launches and renders Home within 3-5 seconds
- [ ] Tab switching is instant (no lag)
- [ ] ScrollView has no jank when scrolling quickly
- [ ] Image loading is smooth
- [ ] No console errors or warnings

---

## ✨ Features Implemented

| Feature | Status | Notes |
|---------|--------|-------|
| Product List | ✅ DONE | Using ProductListScreen |
| Product Details | ✅ DONE | With images, description, quantity |
| Reviews (View) | ✅ NEW | ReviewListComponent in ProductDetails |
| Reviews (Submit) | ✅ NEW | ReviewScreen with photo upload |
| Shopping Cart | ✅ DONE | Redux carthook, add/remove/quantity |
| Checkout | ✅ DONE | Shipping form with validation |
| Order Confirmation | ✅ DONE | Timeline and order details |
| Order History | ✅ DONE | User's orders with status |
| User Profile | ✅ DONE | Info, stats, menu, logout |
| Admin Products | ✅ DONE | CRUD with photo picker |
| Admin Edit Product | ✅ DONE | Edit form, image management |
| Image Picker | ✅ DONE | Gallery + Camera in admin & review |
| Form Validation | ✅ DONE | Formik + Yup on checkout & admin |
| Redux Integration | ✅ DONE | All slices connected |
| Navigation | ✅ DONE | Stack + Tab navigation wired |

---

## 🚀 Next Steps (Optional)

- [ ] Connect to real backend API (replace mock data)
- [ ] Implement payment processing (Stripe)
- [ ] Add wishlist functionality
- [ ] Add admin dashboard/analytics
- [ ] Implement push notifications
- [ ] Add SQLite local caching
- [ ] Deploy to TestFlight/Play Store

---

**Last Updated:** March 21, 2026  
**App Status:** MVP Complete - Ready for Testing
