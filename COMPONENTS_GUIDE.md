# New Components Documentation

This document describes the new components added to AgroProject for multi-gateway payments, user authentication, and profile management.

## Components Overview

### 1. AuthComponent.tsx
**Location:** `src/components/AuthComponent.tsx`

Enhanced authentication component for login and registration.

#### Features
- User signup with email and password
- Role selection (Farmer or Rent Owner)
- User login
- Session management
- Automatic role saving

#### Props
```typescript
interface AuthComponentProps {
  onAuthSuccess: (user: any) => void      // Called after successful login
  onLogout: () => void                    // Called on logout
  currentUser: any                        // Current user object or null
}
```

#### Usage Example
```typescript
import AuthComponent from "./components/AuthComponent"

<AuthComponent 
  onAuthSuccess={(user) => {
    setUser(user)
    console.log("User logged in:", user.email)
  }}
  onLogout={() => {
    setUser(null)
  }}
  currentUser={user}
/>
```

#### UI Sections
- **Login Form**: Email, password, sign-in button
- **Sign Up Form**: Email, password, role selector, sign-up button
- **User Info Display**: Shows logged-in user email with logout button

---

### 2. FarmerForm.tsx
**Location:** `src/components/FarmerForm.tsx`

Form component for farmers to create and manage their profile.

#### Features
- Full name, email, phone input
- Farm location, size (acres), crop type
- Profile photo/DP upload with preview
- Direct Supabase integration
- Form validation
- Success feedback

#### Props
```typescript
interface FarmerFormProps {
  onSaved?: () => void  // Optional callback after successful save
}
```

#### Database Table: `farmers`
```
id (uuid, primary key)
name (text, required)
email (text, unique, required)
phone (text, required)
farm_location (text, optional)
farm_size (decimal, optional)
crop_type (text, optional)
profile_photo (text, base64 encoded)
created_at (timestamp)
updated_at (timestamp)
```

#### Usage Example
```typescript
import FarmerForm from "./components/FarmerForm"

<FarmerForm onSaved={() => {
  console.log("Farmer profile saved!")
  refreshFarmerList()
}} />
```

#### Photo Upload
- Accepts: JPG, PNG, GIF, WebP
- Stored as: Base64 encoded data URL
- Max display size: 160x160px
- Preview shown before save

---

### 3. PaymentComponent.tsx
**Location:** `src/components/PaymentComponent.tsx`

Multi-gateway payment processing component supporting Razorpay, Stripe, and PayPal.

#### Features
- Three payment gateways: Razorpay, Stripe, PayPal
- Amount and description input
- Secure payment processing
- Payment status tracking
- Database record creation

#### Props
```typescript
interface PaymentComponentProps {
  amount: number                          // Payment amount in INR/USD
  description: string                     // Payment description
  userId: string                          // Current user ID
  onPaymentSuccess: (paymentId: string) => void  // Success callback
  onPaymentCancel?: () => void           // Cancel callback
}
```

#### Database Table: `payments`
```
id (uuid, primary key)
payment_id (text, unique)
user_id (text)
amount (decimal)
currency (text, default 'INR')
gateway (text: 'razorpay'|'stripe'|'paypal')
description (text)
razorpay_payment_id (text, optional)
stripe_token (text, optional)
paypal_order_id (text, optional)
status (text: 'pending'|'completed'|'failed')
created_at (timestamp)
updated_at (timestamp)
```

#### Usage Example
```typescript
import PaymentComponent from "./components/PaymentComponent"

const [showPayment, setShowPayment] = useState(false)

<PaymentComponent
  amount={5000}
  description="Equipment Rental - Tractor"
  userId={user.id}
  onPaymentSuccess={(paymentId) => {
    console.log("Payment successful:", paymentId)
    setShowPayment(false)
  }}
  onPaymentCancel={() => setShowPayment(false)}
/>
```

### 3.1 Razorpay Integration

**Environment Variable:**
```env
VITE_RAZORPAY_KEY=rzp_test_xxxxxxxxxx
```

**Test Credentials:**
- Card: 4111 1111 1111 1111
- Expiry: Any future date (MM/YY)
- CVV: Any 3 digits
- Mobile: 9876543210
- OTP: 000000

**What Happens:**
1. Click "Razorpay" button
2. Checkout modal opens
3. Complete payment details
4. Razorpay processes payment
5. Payment recorded in Supabase with `razorpay_payment_id`

**Documentation:** https://razorpay.com/docs/

### 3.2 Stripe Integration

**Environment Variables:**
```env
VITE_STRIPE_PUBLIC_KEY=pk_test_xxxxxxxxxx
VITE_STRIPE_SECRET_KEY=sk_test_xxxxxxxxxx  # Keep server-side only!
```

**Test Card Details:**
- Visa: 4242 4242 4242 4242
- Mastercard: 5555 5555 5555 4444
- Amex: 3782 822463 10005
- Expiry: Any future date
- CVV: Any 3 digits

**What Happens:**
1. Click "Stripe" button
2. Form shows for card details
3. Enter test card information
4. Click "Pay with Stripe"
5. Payment recorded with `stripe_token`

**Documentation:** https://stripe.com/docs/payments

### 3.3 PayPal Integration

**Environment Variable:**
```env
VITE_PAYPAL_CLIENT_ID=AYzxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Test Accounts (Sandbox):**
- Business Account: For receiving payments
- Personal Account: For making payments

**What Happens:**
1. Click "PayPal" button
2. PayPal modal/redirect opens
3. Login to PayPal account
4. Approve payment
5. Return to application
6. Payment recorded with `paypal_order_id`

**Backend Required:**
You need backend endpoints for PayPal:

```typescript
// POST /api/create-paypal-order
{
  "amount": "5000",
  "description": "Equipment Rental",
  "paymentId": "uuid",
  "userId": "user-id"
}
// Response: { "id": "order_id" }

// POST /api/capture-paypal-order
{
  "orderId": "order_id",
  "paymentId": "uuid",
  "userId": "user-id",
  "amount": 5000,
  "description": "Equipment Rental"
}
// Response: { "success": true }
```

**Documentation:** https://developer.paypal.com/docs/

---

## Integration Example

Here's how to add payments to your equipment booking:

```typescript
import PaymentComponent from "./components/PaymentComponent"

export default function BookingForm() {
  const [showPayment, setShowPayment] = useState(false)
  const [bookingCost, setBookingCost] = useState(0)

  return (
    <div>
      <h2>Book Equipment</h2>
      {/* ... booking form fields ... */}
      
      <p>Total Cost: ₹{bookingCost}</p>
      
      <button onClick={() => setShowPayment(true)}>
        Proceed to Payment
      </button>

      {showPayment && (
        <PaymentComponent
          amount={bookingCost}
          description="Equipment Rental Booking"
          userId={user.id}
          onPaymentSuccess={(paymentId) => {
            console.log("Payment success:", paymentId)
            // Save booking to database
            saveBooking()
            setShowPayment(false)
          }}
          onPaymentCancel={() => setShowPayment(false)}
        />
      )}
    </div>
  )
}
```

---

## State Management

### Farmer Profile
```typescript
const [farmerName, setFarmerName] = useState("")
const [farmLocation, setFarmLocation] = useState("")
const [profilePhoto, setProfilePhoto] = useState<string | null>(null)
const [loading, setLoading] = useState(false)
```

### Payment
```typescript
const [selectedGateway, setSelectedGateway] = useState<"razorpay" | "stripe" | "paypal" | null>(null)
const [paymentAmount, setPaymentAmount] = useState(0)
const [cardDetails, setCardDetails] = useState({ 
  cardNumber: "", 
  expiryDate: "", 
  cvv: "" 
})
```

---

## Error Handling

### FarmerForm Errors
- Missing required fields → Alert user
- Database insert error → Display error message
- Photo upload issue → Show validation message

### PaymentComponent Errors
- Script loading failed → "Failed to load payment provider"
- Invalid card details → "Please fill in all card details"
- Payment processing failed → "Payment error: [error message]"
- Network error → "Error with [gateway]: [error message]"

---

## Styling

All components use inline styles for maximum portability:

```typescript
// Common style patterns
const containerStyle = {
  background: darkMode ? "#1f1f1f" : "white",
  padding: 12,
  borderRadius: 8,
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
}

const buttonStyle = {
  padding: 10,
  background: "#1976d2",
  color: "white",
  border: "none",
  borderRadius: 4,
  cursor: "pointer"
}

const inputStyle = {
  width: "100%",
  padding: 8,
  marginBottom: 8,
  boxSizing: "border-box" as const,
  borderRadius: 4,
  border: "1px solid #ccc"
}
```

---

## Testing

### Test FarmerForm
1. Fill all required fields
2. Upload a JPG/PNG image
3. Preview image appears
4. Click "Save Farmer Profile"
5. Check Supabase table `farmers` for new record

### Test Payments
1. Enter test amount (e.g., 100)
2. Click "Razorpay" → Complete checkout with test card
3. Verify payment in Supabase `payments` table
4. Status should be "completed"

---

## Security Notes

⚠️ **Important:**
- Never expose Stripe Secret Key in frontend
- Never expose PayPal secret in frontend
- Validate all payments server-side
- Use HTTPS only in production
- Implement webhook callbacks for payment verification
- Add rate limiting to payment endpoints
- Sanitize all user inputs

---

## Performance Tips

1. **Lazy Load Payment Scripts**
   - Razorpay script loads only when needed
   - PayPal script loads on demand

2. **Image Optimization**
   - Convert images to base64 (handled by File API)
   - Set reasonable preview sizes (160x160)
   - Limit file size validation

3. **Database Queries**
   - Use indexes on `email`, `user_id`, `payment_id`
   - Implement pagination for large lists
   - Cache frequently accessed data

---

## Future Enhancements

- [ ] Add email notifications for payments
- [ ] Implement refund functionality
- [ ] Add payment retry logic
- [ ] Support subscription payments
- [ ] Add payment history charts
- [ ] Implement webhook for real-time updates
- [ ] Add dispute resolution system

---

**Last Updated:** May 25, 2026  
**Version:** 1.0.0
