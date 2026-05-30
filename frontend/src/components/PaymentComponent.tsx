import { useState } from "react"
import { supabase } from "../supabase"
import { v4 as uuidv4 } from "uuid"

interface PaymentComponentProps {
  amount: number
  description: string
  userId: string
  onPaymentSuccess: (paymentId: string) => void
  onPaymentCancel?: () => void
}

declare global {
  interface Window {
    Razorpay: any
    paypal: any
  }
}

export default function PaymentComponent({ 
  amount, 
  description, 
  userId, 
  onPaymentSuccess,
  onPaymentCancel 
}: PaymentComponentProps) {
  const [selectedGateway, setSelectedGateway] = useState<"razorpay" | "stripe" | "paypal" | null>(null)
  const [loading, setLoading] = useState(false)
  const [cardDetails, setCardDetails] = useState({ cardNumber: "", expiryDate: "", cvv: "" })

  // Load Razorpay Script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true)
        return
      }
      const script = document.createElement("script")
      script.src = "https://checkout.razorpay.com/v1/checkout.js"
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.head.appendChild(script)
    })
  }

  // Load PayPal Script
  const loadPayPalScript = () => {
    return new Promise((resolve) => {
      if (window.paypal) {
        resolve(true)
        return
      }
      const script = document.createElement("script")
      script.src = `https://www.paypal.com/sdk/js?client-id=${import.meta.env.VITE_PAYPAL_CLIENT_ID}`
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.head.appendChild(script)
    })
  }

  // Handle Razorpay Payment
  async function handleRazorpayPayment() {
    const scriptLoaded = await loadRazorpayScript()
    if (!scriptLoaded) {
      alert("Failed to load Razorpay. Please try again.")
      return
    }

    setLoading(true)

    const paymentId = uuidv4()

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: Math.round(amount * 100), // Amount in paise
      currency: "INR",
      name: "AgroProject",
      description: description,
      order_id: paymentId,
      handler: async function (response: any) {
        // Save payment to database
        const { error } = await supabase.from("payments").insert([
          {
            payment_id: paymentId,
            user_id: userId,
            amount: amount,
            currency: "INR",
            gateway: "razorpay",
            description: description,
            razorpay_payment_id: response.razorpay_payment_id,
            status: "completed"
          }
        ])

        if (!error) {
          alert("Payment successful!")
          onPaymentSuccess(paymentId)
        } else {
          alert("Error saving payment: " + error.message)
        }
        setLoading(false)
      },
      prefill: {
        contact: userId,
      },
      theme: {
        color: "#1976d2"
      }
    }

    const razorpay = new window.Razorpay(options)
    razorpay.open()
  }

  // Handle Stripe Payment
  async function handleStripePayment() {
    if (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv) {
      alert("Please fill in all card details")
      return
    }

    setLoading(true)
    const paymentId = uuidv4()

    try {
      // This is a simplified implementation. In production, use Stripe SDK
      const { error } = await supabase.from("payments").insert([
        {
          payment_id: paymentId,
          user_id: userId,
          amount: amount,
          currency: "USD",
          gateway: "stripe",
          description: description,
          stripe_token: `card_${cardDetails.cardNumber.slice(-4)}`,
          status: "pending"
        }
      ])

      if (!error) {
        alert("Payment processing... (In production, use Stripe SDK for full integration)")
        onPaymentSuccess(paymentId)
      }
    } catch (err) {
      alert("Payment error: " + (err instanceof Error ? err.message : "Unknown error"))
    }
    setLoading(false)
  }

  // Handle PayPal Payment
  async function handlePayPalPayment() {
    const scriptLoaded = await loadPayPalScript()
    if (!scriptLoaded) {
      alert("Failed to load PayPal. Please try again.")
      return
    }

    setLoading(true)
    const paymentId = uuidv4()

    try {
      // Create PayPal order
      const response = await fetch("/api/create-paypal-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amount.toString(),
          description: description,
          paymentId: paymentId,
          userId: userId
        })
      })

      const order = await response.json()

      // Render PayPal buttons
      if (window.paypal) {
        window.paypal.Buttons({
          createOrder: function () {
            return order.id
          },
          onApprove: async function (data: any) {
            const captureResponse = await fetch("/api/capture-paypal-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: data.orderID,
                paymentId: paymentId,
                userId: userId,
                amount: amount,
                description: description
              })
            })

            const captureData = await captureResponse.json()
            
            if (captureData.success) {
              alert("PayPal payment successful!")
              onPaymentSuccess(paymentId)
            }
          },
          onError: function () {
            alert("PayPal payment failed. Please try again.")
          }
        }).render("#paypal-button-container")
      }
    } catch (err) {
      alert("Error with PayPal: " + (err instanceof Error ? err.message : "Unknown error"))
    }
    setLoading(false)
  }

  const handlePaymentGatewaySelect = (gateway: "razorpay" | "stripe" | "paypal") => {
    setSelectedGateway(gateway)
    if (gateway === "razorpay") {
      handleRazorpayPayment()
    } else if (gateway === "paypal") {
      handlePayPalPayment()
    }
  }

  return (
    <div style={{ background: "#f5f5f5", padding: 16, borderRadius: 8, maxWidth: 600, margin: "12px auto" }}>
      <h3 style={{ marginTop: 0 }}>Payment for {description}</h3>
      <p style={{ fontSize: 18, fontWeight: "bold", color: "#1976d2" }}>
        Amount: ₹{amount.toFixed(2)}
      </p>

      {!selectedGateway ? (
        <div>
          <p style={{ marginBottom: 12, color: "#666" }}>Select a payment method:</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
            <button
              onClick={() => handlePaymentGatewaySelect("razorpay")}
              disabled={loading}
              style={{
                padding: 12,
                background: "#3395ff",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "bold"
              }}
            >
              💳 Razorpay
            </button>

            <button
              onClick={() => setSelectedGateway("stripe")}
              disabled={loading}
              style={{
                padding: 12,
                background: "#6366f1",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "bold"
              }}
            >
              💳 Stripe
            </button>

            <button
              onClick={() => handlePaymentGatewaySelect("paypal")}
              disabled={loading}
              style={{
                padding: 12,
                background: "#0070ba",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "bold"
              }}
            >
              🅿️ PayPal
            </button>
          </div>
        </div>
      ) : selectedGateway === "stripe" ? (
        <div style={{ background: "white", padding: 12, borderRadius: 6, marginBottom: 12 }}>
          <h4>Stripe Card Payment</h4>
          
          <input
            type="text"
            placeholder="Card Number (4532-XXXX-XXXX-5678)"
            value={cardDetails.cardNumber}
            onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
            style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
          />

          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            <input
              type="text"
              placeholder="MM/YY"
              value={cardDetails.expiryDate}
              onChange={(e) => setCardDetails({ ...cardDetails, expiryDate: e.target.value })}
              style={{ flex: 1, padding: 8, boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
            />
            <input
              type="text"
              placeholder="CVV"
              value={cardDetails.cvv}
              onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
              style={{ flex: 1, padding: 8, boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
            />
          </div>

          <button
            onClick={handleStripePayment}
            disabled={loading}
            style={{
              width: "100%",
              padding: 10,
              background: "#6366f1",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: loading ? "not-allowed" : "pointer",
              marginBottom: 8
            }}
          >
            {loading ? "Processing..." : "Pay with Stripe"}
          </button>

          <button
            onClick={() => setSelectedGateway(null)}
            disabled={loading}
            style={{
              width: "100%",
              padding: 10,
              background: "transparent",
              color: "#6366f1",
              border: "1px solid #6366f1",
              borderRadius: 4,
              cursor: "pointer"
            }}
          >
            Back
          </button>
        </div>
      ) : selectedGateway === "paypal" ? (
        <div style={{ background: "white", padding: 12, borderRadius: 6, marginBottom: 12 }}>
          <div id="paypal-button-container" style={{ marginBottom: 12 }}></div>
          <button
            onClick={() => setSelectedGateway(null)}
            style={{
              width: "100%",
              padding: 10,
              background: "transparent",
              color: "#0070ba",
              border: "1px solid #0070ba",
              borderRadius: 4,
              cursor: "pointer"
            }}
          >
            Back
          </button>
        </div>
      ) : null}

      {onPaymentCancel && (
        <button
          onClick={onPaymentCancel}
          disabled={loading}
          style={{
            width: "100%",
            padding: 10,
            background: "#f44336",
            color: "white",
            border: "none",
            borderRadius: 4,
            cursor: loading ? "not-allowed" : "pointer",
            marginTop: 8
          }}
        >
          Cancel
        </button>
      )}

      <p style={{ fontSize: 12, color: "#999", marginTop: 12, marginBottom: 0 }}>
        ⚠️ Note: This is a demo. In production, use official Stripe SDK and proper backend integration.
      </p>
    </div>
  )
}
