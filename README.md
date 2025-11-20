# Arogya Medicare - Medical Store Website

A comprehensive medical store website built with React and Vite, providing a complete online pharmacy experience with authentication, product catalog, shopping cart, and contact functionality.

## 🌟 Features

### Core Functionality
- **User Authentication**: Secure login/logout system with demo credentials
- **Home Page**: Hero section, featured products, health tips, and services overview
- **About Page**: Comprehensive company information, mission, vision, and values
- **Products Page**: Complete product catalog with search, filter, and cart functionality
- **Contact Page**: Contact form, store information, and additional services
- **Shopping Cart**: Add, remove, update quantities, and manage cart items

### User Experience
- **Responsive Design**: Mobile-first approach with seamless tablet and desktop experience
- **Protected Routes**: Products page requires authentication
- **Real-time Cart Updates**: Live cart counter and instant feedback
- **Form Validation**: Comprehensive form validation with error handling
- **Loading States**: Visual feedback during API operations

### Medical Store Specific Features
- **Prescription Requirements**: Clear indication of prescription-only medicines
- **Product Categories**: Organized by medical categories (Pain Relief, Vitamins, etc.)
- **Stock Management**: Real-time stock status display
- **Product Details**: Comprehensive information including manufacturer, expiry dates
- **Emergency Contact**: 24/7 emergency contact information
- **Health Services**: Vaccination, health screenings, and delivery services

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Navigate to the project directory:
   ```bash
   cd medical-store
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:3000`

## 🔐 Demo Credentials

The application includes demo authentication with the following credentials:

### Admin User
- **Email**: admin@arogyamedicare.com
- **Password**: admin123
- **Permissions**: Full access to all features

### Regular User
- **Email**: user@arogyamedicare.com
- **Password**: user123
- **Permissions**: Standard user access

## 📱 Pages Overview

### 1. Home Page (`/`)
- **Hero Section**: Welcome message and call-to-action
- **Services**: Why choose Arogya Medicare
- **Featured Products**: Top 6 products (for authenticated users)
- **Health Tips**: Wellness and medication safety information
- **Call to Action**: Contact encouragement

### 2. About Page (`/about`)
- **Company Story**: History and mission
- **Values & Vision**: Core principles and future goals
- **Services Overview**: Detailed service descriptions
- **Why Choose Us**: Competitive advantages

### 3. Products Page (`/products`) - Protected Route
- **Product Catalog**: Complete medication and health product listing
- **Search Functionality**: Search by name, description, or category
- **Category Filter**: Filter by medical categories
- **Shopping Cart**: Add items, manage quantities, view total
- **Product Details**: Comprehensive product information
- **Stock Status**: Real-time availability

### 4. Contact Page (`/contact`)
- **Contact Information**: Address, phone, email, hours
- **Contact Form**: Multi-field form with subject categories
- **Emergency Information**: 24/7 emergency contact
- **Additional Services**: Vaccination, screening, delivery info
- **Store Location**: Interactive map placeholder

### 5. Login Page (`/login`)
- **Authentication Form**: Email and password login
- **Demo Credentials**: Easy access to test accounts
- **Form Validation**: Error handling and loading states
- **Redirect Logic**: Automatic redirection after login

## 🛠 Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **State Management**: React Context API
- **Styling**: CSS3 with CSS Variables
- **Icons**: Emoji-based icons for broad compatibility

## 📁 Project Structure

```
src/
├── components/         # Reusable components
│   ├── Header.jsx     # Navigation header
│   ├── Footer.jsx     # Site footer
│   └── ProtectedRoute.jsx  # Route protection
├── pages/             # Page components
│   ├── Home.jsx       # Landing page
│   ├── About.jsx      # About us page
│   ├── Products.jsx   # Product catalog
│   ├── Contact.jsx    # Contact page
│   └── Login.jsx      # Authentication
├── context/           # React Context providers
│   ├── AuthContext.jsx    # Authentication state
│   └── CartContext.jsx    # Shopping cart state
├── data/              # Static data
│   └── products.js    # Product catalog data
├── styles/            # CSS files
│   ├── index.css      # Global styles
│   └── App.css        # Component-specific styles
└── App.jsx            # Main application component
```

## 🛒 Shopping Cart Features

- **Add to Cart**: One-click product addition
- **Quantity Management**: Increase/decrease item quantities
- **Remove Items**: Delete items from cart
- **Persistent Storage**: Cart persists across browser sessions
- **Real-time Totals**: Automatic price calculations
- **Cart Modal**: Overlay shopping cart interface
- **Empty State**: Graceful handling of empty cart

## 🔧 Configuration

### Environment Variables
The application uses local storage for data persistence and doesn't require external APIs for the demo.

### Customization
- **Colors**: Edit CSS variables in `src/styles/index.css`
- **Products**: Modify product data in `src/data/products.js`
- **Branding**: Update logo and company information in components

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px and above

Key responsive features:
- Mobile-first CSS approach
- Flexible grid layouts
- Collapsible navigation menu
- Touch-friendly interface elements
- Optimized form layouts

## 🧪 Testing the Application

### Manual Testing Checklist

1. **Authentication Flow**
   - [ ] Login with demo credentials
   - [ ] Access protected routes
   - [ ] Logout functionality

2. **Navigation**
   - [ ] All menu links work correctly
   - [ ] Mobile menu toggles properly
   - [ ] Protected route redirects

3. **Products Page**
   - [ ] Search functionality works
   - [ ] Category filtering works
   - [ ] Add to cart functionality
   - [ ] Cart modal displays correctly

4. **Contact Form**
   - [ ] Form validation works
   - [ ] Form submission feedback
   - [ ] All form fields function properly

5. **Responsive Design**
   - [ ] Mobile layout works
   - [ ] Tablet layout works
   - [ ] Desktop layout works

## 🔮 Future Enhancements

Potential improvements for a production version:
- **Backend Integration**: Real user authentication and product management
- **Payment Processing**: Stripe/PayPal integration for checkout
- **Prescription Upload**: File upload for prescription verification
- **Order History**: User order tracking and history
- **Inventory Management**: Real-time stock updates
- **Email Notifications**: Order confirmations and updates
- **Advanced Search**: Filters by price, brand, symptoms
- **User Reviews**: Product ratings and reviews system

## 🤝 Contributing

This is a demo project showcasing medical store website functionality. For real-world implementation, consider:
- Adding proper backend authentication
- Implementing secure payment processing
- Adding medical prescription verification
- Including proper error boundaries
- Adding comprehensive testing suite

## 📄 License

This project is created for demonstration purposes. Feel free to use it as a starting point for your own medical store website.

## 🆘 Support

For questions or issues:
- Review the demo credentials section
- Check the browser console for any errors
- Ensure all dependencies are properly installed
- Verify Node.js version compatibility

---

**Note**: This is a demonstration website. In a real medical store application, ensure compliance with healthcare regulations, secure patient data handling, and proper prescription verification processes.