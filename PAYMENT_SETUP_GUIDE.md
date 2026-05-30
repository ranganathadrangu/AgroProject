# AgroProject - Setup Guide for Payment Gateways & User Profiles

This guide walks you through setting up the AgroProject application with support for multiple user profiles (Farmer & Rent Owner), profile photos, and three major payment gateways.

## Features Implemented

✅ **User Authentication**
- Farmer Profile Creation & Management
- Rent Owner Profile Creation & Management
- Photo/DP Upload Capability

✅ **Multiple Payment Gateways**
- Razorpay (UPI, Cards, Wallet) - Best for India
- Stripe (Cards, Apple Pay) - Global
- PayPal (PayPal Account) - Global

✅ **User Profiles with Photo Upload**
- Farmer profiles with farm details
- Rent Owner profiles with equipment management
- Profile photo uploads for all users

## Prerequisites

1. Node.js 16+ installed
2. npm or yarn package manager
3. A Supabase account (already configured)
4. Payment gateway accounts (create these as needed)

## Step 1: Project Setup

Your project already has the necessary packages installed:
```bash
npm install razorpay @paypal/checkout-server-sdk stripe uuid
```

## Step 2: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Fill in your configuration values:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_RAZORPAY_KEY=your_razorpay_test_key
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
```

## Step 3: Payment Gateway Setup

### Option A: Razorpay (Recommended for India)

1. Go to https://razorpay.com
2. Sign up and create account
3. Navigate to Settings → API Keys
4. Copy the TEST Key ID
5. Paste into `VITE_RAZORPAY_KEY` in `.env.local`
6. In `PaymentComponent.tsx`, Razorpay is pre-configured

**Test Card Details:**
- Card Number: 4111 1111 1111 1111
- Expiry: Any future date (e.g., 12/25)
- CVV: Any 3 digits (e.g., 123)

### Option B: Stripe (Global)

1. Go to https://stripe.com
2. Sign up and create account
3. Go to Developers → API Keys
4. Copy the Publishable Key (starts with `pk_`)
5. Paste into `VITE_STRIPE_PUBLIC_KEY`
6. Keep the Secret Key secure (don't expose in frontend)

**Test Card Details:**
- Card Number: 4242 4242 4242 4242
- Expiry: Any future date
- CVV: Any 3 digits

### Option C: PayPal (Global)

1. Go to https://developer.paypal.com
2. Sign in or create account
3. Go to Apps & Credentials
4. Create a new app
5. Copy the Client ID
6. Paste into `VITE_PAYPAL_CLIENT_ID`

**Test Account:**
- Create a business and personal test account in Sandbox
- Use personal account to complete payments

## Step 4: Supabase Database Setup

Create the following tables in your Supabase database:

### Table: `farmers`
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
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Table: `rent_owners`
```sql
CREATE TABLE rent_owners (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  id_photo TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Table: `user_roles`
```sql
CREATE TABLE user_roles (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users(id),
  role TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Table: `payments`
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
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## Step 5: Using the New Features

### Login/Registration
1. Users can signup with email and password
2. Select their role (Farmer or Rent Owner)
3. Create their profile in respective tabs

### Farmer Profile Tab (👨‍🌾)
- Add farm details (location, size, crop type)
- Upload profile photo (DP)
- View saved information

### Rent Owner Tab (🏠)
- Add rental equipment
- Upload equipment photos
- Manage equipment list

### Payments Tab (💳)
1. Enter payment amount
2. Add payment description
3. Choose payment gateway:
   - **Razorpay** - Click button to open checkout
   - **Stripe** - Enter card details directly
   - **PayPal** - Redirect to PayPal

## Step 6: Backend API Endpoints (For Production)

You'll need to create backend endpoints for PayPal payment processing:

### Create PayPal Order
```
POST /api/create-paypal-order
Body: {
  amount: string,
  description: string,
  paymentId: string,
  userId: string
}
Response: { id: string }
```

### Capture PayPal Order
```
POST /api/capture-paypal-order
Body: {
  orderId: string,
  paymentId: string,
  userId: string,
  amount: number,
  description: string
}
Response: { success: boolean }
```

## File Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── AuthComponent.tsx       # Login/Signup component
│   │   ├── FarmerForm.tsx          # Farmer profile form
│   │   ├── RentOwnerForm.tsx       # Rent owner profile form (existing)
│   │   ├── RentOwnerList.tsx       # Rent owner list (existing)
│   │   └── PaymentComponent.tsx    # Multi-gateway payment component
│   ├── App.tsx                     # Main app with tab navigation
│   ├── supabase.ts                 # Supabase configuration
│   └── ...
├── .env.example                    # Environment variables template
├── .env.local                      # Your actual env vars (not in git)
└── ...
```

## Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173` (or displayed URL)

## Testing Checklist

- [ ] User can signup as Farmer
- [ ] User can signup as Rent Owner
- [ ] Farmer can create profile with photo
- [ ] Rent Owner can create profile with photo
- [ ] Can make test payment via Razorpay
- [ ] Can make test payment via Stripe
- [ ] Can make test payment via PayPal
- [ ] Payments are recorded in Supabase database
- [ ] Equipment booking works with payment option

## Troubleshooting

### "Payment gateway not loading"
- Check if API keys in `.env.local` are correct
- Clear browser cache and reload
- Check browser console for errors

### "Photo upload not working"
- Verify Supabase URL is correct
- Check file size (limit to 5MB)
- Ensure CORS is configured in Supabase

### "Database errors"
- Ensure all tables exist in Supabase
- Check table names match exactly (case-sensitive)
- Verify RLS (Row Level Security) policies if enabled

### "Payment not completing"
- Verify environment variables are loaded (`console.log(import.meta.env)`)
- Check PayPal/Razorpay/Stripe test account credentials
- Look at browser Network tab for failed requests

## Next Steps

1. **Set up backend server** for secure payment processing
2. **Implement email notifications** for bookings and payments
3. **Add payment success/failure emails**
4. **Create admin dashboard** for managing all users
5. **Implement reviews/ratings** system
6. **Add notification system** for bookings

## Support & Documentation

- **Razorpay Docs**: https://razorpay.com/docs/
- **Stripe Docs**: https://stripe.com/docs
- **PayPal Docs**: https://developer.paypal.com/docs/
- **Supabase Docs**: https://supabase.com/docs/

## Security Notes

⚠️ **Important for Production:**
- Never commit `.env.local` to git
- Use `.env.example` for template only
- Implement proper backend payment validation
- Use webhook callbacks for payment verification
- Enable HTTPS only
- Implement rate limiting
- Add CSRF protection
- Validate all user inputs

---

**Created:** May 25, 2026  
**Last Updated:** May 25, 2026
