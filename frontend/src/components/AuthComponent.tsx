import { useState } from "react"
import { supabase } from "../supabase"

interface AuthComponentProps {
  onAuthSuccess: (user: any) => void
  onLogout: () => void
  currentUser: any
}

export default function AuthComponent({ onAuthSuccess, onLogout, currentUser }: AuthComponentProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const [userRole, setUserRole] = useState<"farmer" | "rent_owner">("farmer")

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    if (isSignUp) {
      // Sign up
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        alert("Sign up error: " + error.message)
        setLoading(false)
        return
      }

      // Save user role
      if (data.user) {
        const { error: roleError } = await supabase.from("user_roles").insert([
          {
            user_id: data.user.id,
            role: userRole,
          }
        ])

        if (roleError) {
          console.error("Role error:", roleError)
        }
      }

      alert("Sign up successful! Check your email for confirmation.")
      setEmail("")
      setPassword("")
      setIsSignUp(false)
    } else {
      // Sign in
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        alert("Sign in error: " + error.message)
        setLoading(false)
        return
      }

      if (data.user) {
        onAuthSuccess(data.user)
        setEmail("")
        setPassword("")
      }
    }

    setLoading(false)
  }

  if (currentUser) {
    return (
      <div style={{ background: "#e3f2fd", padding: 12, borderRadius: 8, maxWidth: 500, margin: "12px auto", textAlign: "center" }}>
        <p style={{ margin: "0 0 8px 0" }}>Welcome, <strong>{currentUser.email}</strong></p>
        <button
          onClick={onLogout}
          style={{
            padding: 8,
            background: "#d32f2f",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    )
  }

  return (
    <div style={{ background: "white", padding: 16, borderRadius: 8, maxWidth: 400, margin: "12px auto" }}>
      <h3 style={{ textAlign: "center", margin: "0 0 16px 0" }}>
        {isSignUp ? "Create Account" : "Login"}
      </h3>

      <form onSubmit={handleAuth}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
        />

        {isSignUp && (
          <select
            value={userRole}
            onChange={(e) => setUserRole(e.target.value as "farmer" | "rent_owner")}
            style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
          >
            <option value="farmer">Farmer</option>
            <option value="rent_owner">Rent Owner (Landlord)</option>
          </select>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: 10,
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: 4,
            cursor: loading ? "not-allowed" : "pointer",
            marginBottom: 8
          }}
        >
          {loading ? "Processing..." : isSignUp ? "Sign Up" : "Sign In"}
        </button>

        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          style={{
            width: "100%",
            padding: 10,
            background: "transparent",
            color: "#1976d2",
            border: "1px solid #1976d2",
            borderRadius: 4,
            cursor: "pointer"
          }}
        >
          {isSignUp ? "Already have an account? Sign In" : "Need an account? Sign Up"}
        </button>
      </form>
    </div>
  )
}
