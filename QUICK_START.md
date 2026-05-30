# AgroProject - Quick Start Guide

## What's Been Implemented

✅ **Authentication System**
- Signup with email/password and role selection
- Farmer and Rent Owner roles
- Secure login/logout

✅ **User Profiles**
- Farmer profile with farm details
- Rent Owner profile for equipment management
- Profile photo uploads (DP) for both

✅ **3 Payment Gateways**
- **Razorpay** - Best for India (UPI, Cards, Wallet)
- **Stripe** - Global (Credit/Debit Cards)
- **PayPal** - Global (PayPal accounts)

✅ **Database Integration**
- Supabase for all data storage
- Secure profile and payment records

---

## 5-Minute Quick Start

### Step 1: Install & Configure
```bash
cd c:\Users\Sreenivas\Desktop\AgroProject\frontend

# Copy environment template
copy .env.example .env.local

# Edit .env.local with your API keys
```

### Step 2: Add Your Payment Keys

Edit `.env.local`:

**Razorpay (Optional - but recommended for India)**
```
VITE_RAZORPAY_KEY=rzp_test_YOUR_KEY_HERE
```
Get from: https://dashboard.razorpay.com

**Stripe (Optional)**
```
VITE_STRIPE_PUBLIC_KEY=pk_test_YOUR_KEY_HERE
```
Get from: https://dashboard.stripe.com

**PayPal (Optional)**
```
VITE_PAYPAL_CLIENT_ID=YOUR_CLIENT_ID_HERE
```
Get from: https://developer.paypal.com

### Step 3: Run the Application
```bash
npm run dev
```

Visit: `http://localhost:5173`

---

## User Flow

### 1. New Farmer User
```
Home Page (unauthenticated)
  ↓
Click "Sign Up"
  ↓
Enter email, password, select "Farmer"
  ↓
Create Farmer Profile (name, email, phone, farm details)
  ↓
Upload Profile Photo (DP)
  ↓
Farmer Dashboard - Browse & Book Equipment
```

### 2. New Rent Owner User
```
Home Page
  ↓
Click "Sign Up"
  ↓
Enter email, password, select "Rent Owner"
  ↓
Create Rent Owner Profile (name, email, phone, address)
  ↓
Upload Profile Photo
  ↓
Rent Owner Dashboard - List Equipment for Rental
```

### 3. Make Payment
```
After Equipment Booking
  ↓
Select Payment Method:
  - Razorpay (India users)
  - Stripe (Global)
  - PayPal (Global)
  ↓
Complete Payment
  ↓
Confirm Booking
  ↓
Payment Recorded in Database
```

---

## File Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── AuthComponent.tsx      ← NEW: Login/Signup
│   │   ├── FarmerForm.tsx          ← NEW: Farmer Profile
│   │   ├── PaymentComponent.tsx    ← NEW: Multi-gateway Payments
│   │   ├── RentOwnerForm.tsx       ← Existing: Rent Owner
│   │   └── RentOwnerList.tsx       ← Existing: List View
│   ├── App.tsx                     ← UPDATED: Tab navigation
│   ├── supabase.ts                 ← Config
│   └── main.tsx
├── .env.example                    ← NEW: Template
├── .env.local                      ← CREATE: Your config
└── package.json
```

---

## Component Locations & Features

### AuthComponent (`src/components/AuthComponent.tsx`)
- **Login**: Email + Password
- **Signup**: Email + Password + Role Select
- **Logout**: Session management

### FarmerForm (`src/components/FarmerForm.tsx`)
- Name, Email, Phone (required)
- Farm Location, Size, Crop Type (optional)
- Profile Photo Upload
- Direct Supabase saving

### PaymentComponent (`src/components/PaymentComponent.tsx`)
- Razorpay: Opens checkout modal
- Stripe: Enter card details inline
- PayPal: Redirect to PayPal

---

## Database Setup

Create these tables in Supabase:

### farmers table
```sql
CREATE TABLE farmers (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  farm_location TEXT,
  farm_size DECIMAL,
  crop_type TEXT,
  profile_photo TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### rent_owners table
```sql
CREATE TABLE rent_owners (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  id_photo TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### payments table
```sql
CREATE TABLE payments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  payment_id TEXT UNIQUE NOT NULL,
  user_id TEXT NOT NULL,
  amount DECIMAL NOT NULL,
  currency TEXT DEFAULT 'INR',
  gateway TEXT NOT NULL,
  description TEXT,
  razorpay_payment_id TEXT,
  stripe_token TEXT,
  paypal_order_id TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### user_roles table
```sql
CREATE TABLE user_roles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users(id),
  role TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## Test Payment Credentials

### Razorpay Test Card
- Number: `4111 1111 1111 1111`
- Expiry: `12/25`
- CVV: `123`

### Stripe Test Card
- Visa: `4242 4242 4242 4242`
- Expiry: `12/25`
- CVV: `123`

### PayPal
- Use Sandbox accounts created in PayPal developer panel

---

## Commands Reference

```bash
# Start development
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Preview production build
npm run preview
```

---

## Common Issues & Solutions

### "Environment variables not loading"
- Check `.env.local` file exists (not `.env`)
- Restart dev server after editing `.env.local`
- Verify VITE_* prefix for all variables

### "Payment gateway not showing"
- Verify API key in `.env.local`
- Check browser console for errors
- Clear cache and reload

### "Database errors"
- Ensure tables exist in Supabase
- Check Supabase URL and key in `.env.local`
- Verify RLS policies allow inserts

### "Photo upload fails"
- Check file size (max 5MB)
- Use JPG/PNG format
- Verify Supabase connection

---

## Next Steps

1. **Setup Supabase** - Create tables (see Database Setup above)
2. **Get API Keys** - For payment gateways you want to use
3. **Update .env.local** - Add your configuration
4. **Run Application** - `npm run dev`
5. **Test Features** - Signup, create profiles, make test payments

---

## Documentation Files

- **PAYMENT_SETUP_GUIDE.md** - Detailed payment gateway setup
- **COMPONENTS_GUIDE.md** - Component API documentation
- **This file** - Quick start guide

---

## Support Resources

- **Razorpay**: https://razorpay.com/docs
- **Stripe**: https://stripe.com/docs
- **PayPal**: https://developer.paypal.com/docs
- **Supabase**: https://supabase.com/docs
- **React**: https://react.dev

---

## Key Features Summary

| Feature | Status | Notes |
|---------|--------|-------|
| User Auth | ✅ Ready | Email/password, role-based |
| Farmer Profile | ✅ Ready | With photo upload |
| Rent Owner Profile | ✅ Ready | With equipment management |
| Razorpay | ✅ Ready | For India |
| Stripe | ✅ Ready | Global |
| PayPal | ⚠️ Needs Backend | Requires server endpoints |
| Equipment Booking | ✅ Ready | Existing functionality |
| Feedback System | ✅ Ready | In-app feedback |

---

## What's New in This Version

- ✨ Multi-gateway payment support
- 📸 Profile photo uploads
- 🧑‍💼 Separate Farmer & Rent Owner profiles
- 🔐 Enhanced authentication system
- 💳 Three payment options
- 📊 Payment tracking in database
- 🎨 Improved UI with tab navigation
- 📱 Mobile responsive design

---

**Happy Coding!** 🚀

For more details, see:
- `PAYMENT_SETUP_GUIDE.md` for detailed payment setup
- `COMPONENTS_GUIDE.md` for component documentation

---

**Created:** May 25, 2026  
**Version:** 1.0.0
