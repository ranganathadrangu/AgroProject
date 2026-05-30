import { useState, useEffect } from "react"
import { supabase } from "./supabase"
import RentOwnerForm from "./components/RentOwnerForm"
import RentOwnerList from "./components/RentOwnerList"
import PaymentComponent from "./components/PaymentComponent"

function App() {
  const [bookings, setBookings] = useState<any[]>([])
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [selectedFrom, setSelectedFrom] = useState("")
  const [selectedTo, setSelectedTo] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [bookingCost, setBookingCost] = useState(0)
  const [bookingPlace, setBookingPlace] = useState("")
  const [showPaymentScreen, setShowPaymentScreen] = useState(false)
  const [pendingBooking, setPendingBooking] = useState<any>(null)
  const [authChannel, setAuthChannel] = useState<"email" | "phone">("email")
  const [useOtp, setUseOtp] = useState(false)
  const [loginPhone, setLoginPhone] = useState("")
  const [otpCode, setOtpCode] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [authMessage, setAuthMessage] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState("")
  const [darkMode, setDarkMode] = useState(false)
  const [role, setRole] = useState("")
  const [ownerItems, setOwnerItems] = useState<any[]>([])
  const [itemName, setItemName] = useState("")
  const [itemPrice, setItemPrice] = useState("")
  const [itemPlace, setItemPlace] = useState("")
  const [ownerPhone, setOwnerPhone] = useState("")
  const [itemPhoto, setItemPhoto] = useState<File | null>(null)
  const [itemPhotoPreview, setItemPhotoPreview] = useState("")
  const [showOwnerEditForm, setShowOwnerEditForm] = useState(false)
  const [ownerEditIndex, setOwnerEditIndex] = useState<number | null>(null)
  const [ownerEditName, setOwnerEditName] = useState("")
  const [ownerEditPrice, setOwnerEditPrice] = useState("")
  const [ownerEditPlace, setOwnerEditPlace] = useState("")
  const [ownerEditPhone, setOwnerEditPhone] = useState("")
  const [ownerEditPhotoPreview, setOwnerEditPhotoPreview] = useState("")

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [user, setUser] = useState<any>(null)
  const location = "Davangere, Karnataka"
  const supportEmail = "ranganathadrangu@gmail.com"
  const supportPhone = "+91 7483392370"

  const [editIndex, setEditIndex] =
    useState<number | null>(null)

  const [editName, setEditName] = useState("")
  const [editPhone, setEditPhone] = useState("")

  const [loading, setLoading] = useState(false)
  const [showRentOwners, setShowRentOwners] = useState(false)

  const [time, setTime] = useState(
    new Date().toLocaleTimeString()
  )

  const [showFeedbackPanel, setShowFeedbackPanel] = useState(false)
  const [feedbackMessage, setFeedbackMessage] = useState("")
  const [feedbackTitle, setFeedbackTitle] = useState("")
  const [feedbackRating, setFeedbackRating] = useState("5")
  const [allFeedbacks, setAllFeedbacks] = useState<any[]>([])

  const [reviews] = useState([
    {
      name: "Ramesh",
      message: "Very useful tractor rental service"
    },

    {
      name: "Suresh",
      message: "Easy booking and good equipment"
    }
  ])

  const equipments = [
    {
      id: 1,
      name: " Orchar_Tractor",
      price: "₹2000/day",
      image:
        "/orchar.jpg"
    },

    {
      id: 2,
      name: "Harvester",
      price: "₹5000/day",
      image:
        "/harvester.jpg"
    },

    {
      id: 3,
      name: "Rotavator",
      price: "₹1500/day",
      image:
        "/Rotavator.jpg"
    },

    {
      id: 4,
      name: "Water Tanker",
      price: "₹1000/day",
      image:
        "/images (4).jpg"
    },
    {
      id: 5,
      name: "Agricultural Sprayer",
      price: "₹2000/day",
      image:
        "/agricultural-garden-sprayer.jpg"
    },
    {
      id: 6,
      name: "Cultivator",
      price: "₹4000/day",
      image:
        "/Culevater.jpg"
    },

    {
      id: 7,
      name: "Grader Blader",
      price: "₹6000/day",
      image:
        "/GRADER_BLADES.jpg"
    },
      {
      id: 8,
      name: "Disc Harrow",
      price: "₹2000/day",
      image:
        "/Disc Harrow.jpg"
    },
      {
      id: 9,
      name: "Round Baler",
      price: "₹6000/day",
      image:
        "/Round Baler.jpg"

    },
       {
      id: 10,
      name: "Reaper Machine",
      price: "₹3000/day",
      image:
        "/Reaper Machine.jpg"
    },
      {
      id: 11,
      name: "Tractor tralier",
      price: "₹3000/day",
      image:
        "/images (6).jpg"
    },
          {
      id: 12,
      name: "Bheem  Tractor",
      price: "₹3000/day",
      image:
        "/images (7).jpg"
    },

        {
      id: 13,
      name: "Jhone Deer Tractor",
      price: "₹5000/day",
      image:
        "/jonDeer.jpg"
    },
    {
      id: 14,
      name: "Rotary cutter ",
      price: "₹3000/day",
      image:
        "/Rotary Cutter.jpg"
    },
 {
      id: 15,
      name: "Seed  Drill",
      price: "₹2000/day",
      image:
        "/Seed Drill.jpg"
    },
    
 {
      id: 16,
      name: "Tractor Rake",
      price: "₹2500/day",
      image:
        "/Tractor Rake.jpg"
    },
 {
      id: 17,
      name: "Mahandra Tractor",
      price: "₹5000/day",
      image:
        "/images (3).jpg"
    },
    
     {
      id: 18,
      name: "Drone Sprayer",
      price: "₹8000/day",
      image:
        "/images (1).jpeg"
    },

    {
  id: 19,
  name: "Power Weeder",
  price: "₹2500/day",
  image: "/Power Weeder.jpg"
}
  ]

  const combinedEquipments = [...equipments, ...ownerItems]

  const filteredEquipments = combinedEquipments.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    fetchBookings()
  }, [])

  useEffect(() => {
    const storedRole = localStorage.getItem("role")
    if (storedRole) {
      setRole(storedRole)
    }

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession()
      if (error) {
        console.log("Auth session error:", error)
        return
      }
      if (data.session?.user) {
        setUser(data.session.user)
      }
    }

    loadSession()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {

    const timer = setInterval(() => {

      setTime(
        new Date().toLocaleTimeString()
      )

    }, 1000)

    return () => clearInterval(timer)

  }, [])

  async function fetchBookings() {

    const { data, error } = await supabase
      .from("bookings")
      .select("*")

    if (error) {
      console.log(error)
      return
    }

    const formattedData = data.map((item: any) => ({
      id: item.id,
      customerName: item.customer_name,
      phone: item.phone,
      equipment: item.equipment,
      place: item.place,
      fromDate: item.from_date,
      toDate: item.to_date,
      totalCost: item.total_cost,
      paymentMethod: item.payment_method,
      deliveryStatus: item.delivery_status
    }))

    setBookings(formattedData)
  }

  function openBooking(item: any) {
    setSelectedItem(item)
    setSelectedFrom("")
    setSelectedTo("")
    setBookingPlace(item.place || "")
    setBookingCost(0)
    setPaymentMethod("cash")
    setShowForm(true)
  }

  useEffect(() => {
    if (!selectedItem || !selectedFrom || !selectedTo) {
      setBookingCost(0)
      return
    }

    const start = new Date(selectedFrom)
    const end = new Date(selectedTo)
    if (end < start) {
      setBookingCost(0)
      return
    }

    const durationDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1)
    const unitPrice = Number(String(selectedItem.price).replace(/[^0-9]/g, "")) || 0
    setBookingCost(durationDays * unitPrice)
  }, [selectedItem, selectedFrom, selectedTo])

  async function confirmBooking() {
    // map to user's variable names
    const bookingName = name
    const selectedEquipment = selectedItem

    if (!selectedEquipment) {
      alert("Select an equipment to book")
      return
    }

    if (bookingName === "" || phone === "" || bookingPlace === "") {
      alert("Please fill all fields including place")
      return
    }

    if (paymentMethod === "online") {
      if (!selectedFrom || !selectedTo || bookingCost <= 0) {
        alert("Please select valid booking dates for online payment")
        return
      }

      setPendingBooking({
        customer_name: bookingName,
        phone,
        equipment: selectedEquipment?.name,
        place: bookingPlace,
        fromDate: selectedFrom,
        toDate: selectedTo,
        totalCost: bookingCost,
        paymentMethod: paymentMethod,
        deliveryStatus: "Paid"
      })
      setShowPaymentScreen(true)
      return
    }

    setLoading(true)

    const { error } = await supabase
      .from("bookings")
      .insert([
        {
          customer_name: bookingName,
          phone: phone,
          equipment: selectedEquipment?.name,
          place: bookingPlace,
          from_date: selectedFrom,
          to_date: selectedTo,
          total_cost: bookingCost,
          payment_method: paymentMethod,
          delivery_status: "Pending"
        }
      ])

    setLoading(false)

    if (error) {
      console.log(error)
      alert(error.message)
    } else {
      alert("Booking Successful")
      setShowForm(false)
      fetchBookings()
      setName("")
      setPhone("")
      setSelectedFrom("")
      setSelectedTo("")
      setPaymentMethod("cash")
      setBookingCost(0)
    }
  }

  async function handlePaymentSuccess(paymentId: string) {
    if (!pendingBooking) return

    setLoading(true)

    const { error } = await supabase
      .from("bookings")
      .insert([
        {
          customer_name: pendingBooking.customer_name,
          phone: pendingBooking.phone,
          equipment: pendingBooking.equipment,
          place: pendingBooking.place,
          from_date: pendingBooking.fromDate,
          to_date: pendingBooking.toDate,
          total_cost: pendingBooking.totalCost,
          payment_method: "online",
          delivery_status: "Paid",
          payment_id: paymentId
        }
      ])

    setLoading(false)

    if (error) {
      console.log(error)
      alert("Error saving booking after payment: " + error.message)
      return
    }

    alert("Booking confirmed and payment received")
    setShowPaymentScreen(false)
    setShowForm(false)
    setPendingBooking(null)
    fetchBookings()
    setName("")
    setPhone("")
    setSelectedFrom("")
    setSelectedTo("")
    setPaymentMethod("cash")
    setBookingCost(0)
  }

  function addEquipment() {

  if (
    itemName === "" ||
    itemPrice === "" ||
    itemPlace === "" ||
    ownerPhone === "" ||
    !itemPhoto
  ) {
    alert("Fill All Fields")
    return
  }

  if (!itemPhoto.type.includes("jpeg") && !itemPhoto.type.includes("jpg")) {
    alert("Please upload a JPG image")
    return
  }

  const newItem = {
    id: ownerItems.length + 1,
    name: itemName,
    price: itemPrice,
    place: itemPlace,
    ownerPhone: ownerPhone,
    photo: itemPhotoPreview
  }

  setOwnerItems([...ownerItems, newItem])

  alert("Equipment Added")

  setItemName("")
  setItemPrice("")
  setItemPlace("")
  setOwnerPhone("")
  setItemPhoto(null)
  setItemPhotoPreview("")
}

function startOwnerEdit(index: number, item: any) {
  setOwnerEditIndex(index)
  setOwnerEditName(item.name)
  setOwnerEditPrice(item.price)
  setOwnerEditPlace(item.place)
  setOwnerEditPhone(item.ownerPhone)
  setOwnerEditPhotoPreview(item.photo || "")
  setShowOwnerEditForm(true)
}

function saveOwnerEdit() {
  if (ownerEditIndex === null) return
  if (ownerEditName === "" || ownerEditPrice === "") {
    alert("Fill All Fields")
    return
  }

  const updated = [...ownerItems]
  updated[ownerEditIndex] = {
    ...updated[ownerEditIndex],
    name: ownerEditName,
    price: ownerEditPrice,
    place: ownerEditPlace,
    ownerPhone: ownerEditPhone,
    photo: ownerEditPhotoPreview || updated[ownerEditIndex].photo
  }

  setOwnerItems(updated)
  setShowOwnerEditForm(false)
  setOwnerEditIndex(null)
  setOwnerEditName("")
  setOwnerEditPrice("")
  setOwnerEditPlace("")
  setOwnerEditPhone("")
  setOwnerEditPhotoPreview("")
  alert("Equipment updated")
}

function cancelOwnerEdit() {
  setShowOwnerEditForm(false)
  setOwnerEditIndex(null)
}

  function deleteBooking(index: number) {

    const updatedBookings =
      bookings.filter((_, i) => i !== index)

    setBookings(updatedBookings)
  }

  function startEdit(index: number, item: any) {

    setEditIndex(index)

    setEditName(item.customerName)

    setEditPhone(item.phone)
  }

  function updateBooking() {

    const updatedBookings = [...bookings]

    updatedBookings[editIndex!] = {
      ...updatedBookings[editIndex!],
      customerName: editName,
      phone: editPhone
    }

    setBookings(updatedBookings)

    setEditIndex(null)

    alert("Booking Updated")
  }

  async function approveBooking(index: number) {
    const updatedBookings = [...bookings]
    const booking = {
      ...updatedBookings[index],
      deliveryStatus: "Approved"
    }

    updatedBookings[index] = booking
    setBookings(updatedBookings)

    if (booking.id) {
      const { error } = await supabase
        .from("bookings")
        .update({ delivery_status: "Approved" })
        .eq("id", booking.id)

      if (error) {
        console.log(error)
        alert("Error updating booking approval")
      }
    }
  }

  async function sendOtp() {
    setLoading(true)
    setAuthMessage("")

    if (authChannel === "email") {
      if (email === "") {
        alert("Enter your email to receive OTP or a magic link.")
        setLoading(false)
        return
      }

      const { error } = await supabase.auth.signInWithOtp({
        email
      })

      setLoading(false)
      if (error) {
        alert(error.message)
        return
      }

      setOtpSent(true)
      setAuthMessage(
        "A sign-in link was sent to your email. Check your inbox."
      )
      return
    }

    // Phone flow: normalize and validate phone number before sending OTP
    if (loginPhone === "") {
      alert("Enter your phone number to receive OTP.")
      setLoading(false)
      return
    }

    try {
      let phoneNumber = String(loginPhone).trim()
      // remove spaces, dashes and parentheses
      phoneNumber = phoneNumber.replace(/[^0-9+]/g, "")

      // If user entered 10 digits without country code, assume +91
      if (!phoneNumber.startsWith("+")) {
        if (/^\d{10}$/.test(phoneNumber)) {
          phoneNumber = "+91" + phoneNumber
        } else {
          phoneNumber = "+" + phoneNumber
        }
      }

      const { error } = await supabase.auth.signInWithOtp({
        phone: phoneNumber
      })

      setLoading(false)
      if (error) {
        alert(error.message)
        return
      }

      // store normalized phone for verification step and UI
      setLoginPhone(phoneNumber)
      setOtpSent(true)
      setAuthMessage(`OTP sent to ${phoneNumber}. Enter the code below.`)
    } catch (err) {
      setLoading(false)
      console.error(err)
      alert("Failed to send OTP. Please try again.")
    }
  }

  async function verifyOtp() {
    if (authChannel !== "phone") {
      alert("OTP verification is available only for phone sign-in.")
      return
    }

    if (loginPhone === "" || otpCode === "") {
      alert("Enter your phone and OTP code.")
      return
    }

    setLoading(true)

    const { data, error } = await supabase.auth.verifyOtp({
      phone: loginPhone,
      token: otpCode,
      type: "sms"
    })

    setLoading(false)
    if (error) {
      alert(error.message)
      return
    }

    setUser(data.user)
    localStorage.setItem("role", role)
    setAuthMessage("OTP verified. Login successful.")
    setOtpSent(false)
    setOtpCode("")
    setLoginPhone("")
  }

  async function resetPassword() {
    setLoading(true)
    setAuthMessage("")

    if (authChannel === "email") {
      if (email === "") {
        alert("Enter your email to reset password.")
        setLoading(false)
        return
      }

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin
      })

      setLoading(false)
      if (error) {
        alert(error.message)
        return
      }

      setAuthMessage(
        "Password reset email sent. Please follow the link in your inbox."
      )
      return
    }

    if (loginPhone === "") {
      alert("Enter your phone number to receive OTP.")
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.signInWithOtp({
      phone: loginPhone
    })

    setLoading(false)
    if (error) {
      alert(error.message)
      return
    }

    setOtpSent(true)
    setAuthMessage(
      "OTP sent to your phone for passwordless access. Enter the code below."
    )
  }

  async function signUp() {

    if (role === "") {
      alert("Please select a role")
      return
    }

    const { data, error } =
      await supabase.auth.signUp({
        email,
        password
      })

    if (error) {
      alert(error.message)
      return
    }

    localStorage.setItem("role", role)
    alert("Signup Successful")

    console.log(data)
  }

  async function login() {

    if (role === "") {
      alert("Please select a role")
      return
    }

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password
      })

    if (error) {
      alert(error.message)
      return
    }

    setUser(data.user)
    localStorage.setItem("role", role)
    setEmail("")
    setPassword("")

    alert("Login Successful")
  }

  async function logout() {

    await supabase.auth.signOut()
    localStorage.removeItem("role")

    setUser(null)
    setRole("")
    setEmail("")
    setPassword("")

    alert("Logout Successful")
  }

  async function submitFeedback() {
    if (feedbackMessage === "") {
      alert("Please fill all fields")
      return
    }

    setLoading(true)

    const { error } = await supabase
      .from("feedbacks")
      .insert([
        {
          customer: user?.email || "Anonymous",
          title: feedbackTitle,
          message: feedbackMessage,
          rating: feedbackRating,
          sender_name: user?.email || "Anonymous",
          sender_role: role
        }
      ])

    setLoading(false)

    if (error) {
      console.log(error)
      alert("Error sending feedback")
    } else {
      alert("Feedback Sent Successfully")
      setFeedbackTitle("")
      setFeedbackMessage("")
      setFeedbackRating("5")
      setShowFeedbackPanel(true)
      fetchFeedbacks()
    }
  }

  async function fetchFeedbacks() {
    let query = supabase
      .from("feedbacks")
      .select("*")
      .order("created_at", { ascending: false })

    if (role !== "admin") {
      query = query.eq("customer", user?.email || "Anonymous")
    }

    const { data, error } = await query

    if (error) {
      console.log(error)
      return
    }

    setAllFeedbacks(data || [])
  }

  useEffect(() => {
    if (role) {
      fetchFeedbacks()
    }
  }, [role, user])

  return (
    <div
      style={{
        fontFamily: "Arial",
        backgroundColor: darkMode ? "#121212" : "#f5f5f5",
        minHeight: "100vh",
        color: darkMode ? "white" : "black"
      }}>

    {/* Owner Edit Modal */}
    {showOwnerEditForm && (
      <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1200 }}>
        <div style={{ backgroundColor: darkMode ? "#1f1f1f" : "white", padding: 20, width: 400, borderRadius: 8 }}>
          <h3>Edit Equipment</h3>
          <input type="text" placeholder="Equipment Name" value={ownerEditName} onChange={(e) => setOwnerEditName(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }} />
          <input type="text" placeholder="Price" value={ownerEditPrice} onChange={(e) => setOwnerEditPrice(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }} />
          <input type="text" placeholder="Location" value={ownerEditPlace} onChange={(e) => setOwnerEditPlace(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }} />
          <input type="tel" placeholder="Owner Phone" value={ownerEditPhone} onChange={(e) => setOwnerEditPhone(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 10 }} />

          <label style={{ display: "block", marginBottom: 8 }}>Update Photo (JPG)</label>
          <input type="file" accept=".jpg,.jpeg" onChange={(e) => {
            const f = e.target.files?.[0] ?? null
            if (f) {
              setOwnerEditPhotoPreview(URL.createObjectURL(f))
            }
          }} style={{ marginBottom: 10 }} />

          {ownerEditPhotoPreview && <img src={ownerEditPhotoPreview} alt="preview" style={{ width: "100%", height: 140, objectFit: "cover", marginBottom: 10, borderRadius: 6 }} />}

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={saveOwnerEdit} style={{ backgroundColor: "#2e7d32", color: "white", padding: 10, border: "none", borderRadius: 5 }}>Save</button>
            <button onClick={cancelOwnerEdit} style={{ backgroundColor: "#999", color: "white", padding: 10, border: "none", borderRadius: 5 }}>Cancel</button>
          </div>
        </div>
      </div>
    )}

      {/* Navbar */}

      <nav
        style={{
          backgroundColor: darkMode ? "#1f1f1f" : "#2e7d32",
          color: "white",
          padding: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px"
        }}
      >

        <h2>Agro Rental System</h2>

        {user && (
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <span style={{ textTransform: "capitalize" }}>
              {role}
            </span>
            <span>|</span>
            <span>{user.email}</span>
          </div>
        )}

        {!user && (
          <input
            type="text"
            placeholder="Search Equipment"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "none"
            }}
          />
        )}

        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            backgroundColor: "black",
            color: "white",
            border: "none",
            padding: "10px",
            borderRadius: "5px"
          }}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        {user && (

          <button
            onClick={logout}
            style={{
              backgroundColor: "red",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "5px"
            }}
          >
            Logout
          </button>

        )}

        {user && (role === "admin" || role === "owner") && (
          <button onClick={() => setShowRentOwners(!showRentOwners)} style={{ backgroundColor: "#1976d2", color: "white", border: "none", padding: "10px", borderRadius: "5px" }}>{showRentOwners ? "Close Rent Owners" : "Manage Rent Owners"}</button>
        )}

      </nav>

      {showRentOwners && (
        <div style={{ padding: 12 }}>
          <RentOwnerForm onSaved={() => { /** no-op for now */ }} />
          <RentOwnerList />
        </div>
      )}

      {/* LOGIN PAGE - Show when not logged in */}
      {!user ? (

        <>
          {/* Hero Section */}
          <div
            style={{
              textAlign: "center",
              padding: "40px"
            }}
          >

            <h1
              style={{
                fontSize: "40px"
              }}
            >
              Welcome To Agro Rental System
            </h1>

            <p>
              Best farming equipment rental platform
            </p>

            <p style={{ marginBottom: "8px" }}>
              Location: {location}
            </p>

            <h3>
              Current Time: {time}
            </h3>

          </div>

          {/* Login Form */}
          <div
            style={{
              padding: "20px",
              display: "flex",
              justifyContent: "center"
            }}
          >

            <div
              style={{
                width: "300px",
                backgroundColor: darkMode ? "#1f1f1f" : "white",
                padding: "20px",
                borderRadius: "10px"
              }}
            >

              <h2>Login / Signup</h2>

              <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                <label style={{ flex: 1, display: "flex", alignItems: "center", gap: "6px" }}>
                  <input
                    type="radio"
                    checked={authChannel === "email"}
                    onChange={() => setAuthChannel("email")}
                  />
                  Email
                </label>
                <label style={{ flex: 1, display: "flex", alignItems: "center", gap: "6px" }}>
                  <input
                    type="radio"
                    checked={authChannel === "phone"}
                    onChange={() => setAuthChannel("phone")}
                  />
                  Phone
                </label>
              </div>

              {authChannel === "email" ? (
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                  }}
                />
              ) : (
                <input
                  type="tel"
                  placeholder="Enter Phone (+91...)"
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                  }}
                />
              )}

              <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <input
                  type="checkbox"
                  checked={useOtp}
                  onChange={() => {
                    setUseOtp(!useOtp)
                    setOtpSent(false)
                    setAuthMessage("")
                  }}
                />
                Use OTP / Passwordless Login
              </label>

              {useOtp ? (
                <>
                  {authChannel === "email" && (
                    <p style={{ fontSize: 12, color: "#666", marginBottom: "10px" }}>
                      A sign-in link or OTP will be sent to your email address.
                    </p>
                  )}

                  <button
                    onClick={sendOtp}
                    style={{
                      backgroundColor: "#2e7d32",
                      color: "white",
                      border: "none",
                      padding: "10px",
                      width: "100%",
                      marginBottom: "10px",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    Send OTP
                  </button>

                  {authChannel === "phone" && otpSent && (
                    <>
                      <input
                        type="text"
                        placeholder="Enter OTP code"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        style={{
                          width: "100%",
                          padding: "10px",
                          marginBottom: "10px"
                        }}
                      />
                      <button
                        onClick={verifyOtp}
                        style={{
                          backgroundColor: "#1976d2",
                          color: "white",
                          border: "none",
                          padding: "10px",
                          width: "100%",
                          marginBottom: "10px",
                          borderRadius: "5px",
                          cursor: "pointer"
                        }}
                      >
                        Verify OTP
                      </button>
                    </>
                  )}

                  <button
                    onClick={resetPassword}
                    style={{
                      backgroundColor: "#f57c00",
                      color: "white",
                      border: "none",
                      padding: "10px",
                      width: "100%",
                      marginBottom: "10px",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    Forgot Password / Reset
                  </button>
                </>
              ) : (
                <>
                  <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px",
                      marginBottom: "10px"
                    }}
                  />

                </>
              )}

              {authMessage && (
                <p style={{ color: "#2e7d32", fontSize: "13px", marginTop: "12px" }}>
                  {authMessage}
                </p>
              )}

              {!useOtp && (
                <>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px",
                      marginBottom: "10px",
                      borderRadius: "5px",
                      border: "1px solid #ccc",
                      backgroundColor: darkMode ? "#2a2a2a" : "white",
                      color: darkMode ? "white" : "black"
                    }}
                  >
                    <option value="">Select Your Role</option>
                    <option value="farmer">Farmer</option>
                    <option value="owner">Rent Owner</option>
                    <option value="admin">Admin</option>
                  </select>

                  <button
                    onClick={signUp}
                    style={{
                      backgroundColor: "green",
                      color: "white",
                      border: "none",
                      padding: "10px",
                      width: "100%",
                      marginBottom: "10px",
                      borderRadius: "5px"
                    }}
                  >
                    Signup
                  </button>

                  <button
                    onClick={login}
                    style={{
                      backgroundColor: "blue",
                      color: "white",
                      border: "none",
                      padding: "10px",
                      width: "100%",
                      borderRadius: "5px"
                    }}
                  >
                    Login
                  </button>

                  <button
                    onClick={resetPassword}
                    style={{
                      backgroundColor: "#f57c00",
                      color: "white",
                      border: "none",
                      padding: "10px",
                      width: "100%",
                      marginTop: "10px",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    Forgot Password
                  </button>
                </>
              )}

            </div>

            <div
              style={{
                backgroundColor:
                  darkMode ? "#1f1f1f" : "white",
                padding: "20px",
                borderRadius: "10px",
                width: "200px",
                textAlign: "center"
              }}
            >

              <h2>{bookings.length}</h2>

              <p>Total Bookings</p>

            </div>

            <div
              style={{
                backgroundColor:
                  darkMode ? "#1f1f1f" : "white",
                padding: "20px",
                borderRadius: "10px",
                width: "200px",
                textAlign: "center"
              }}
            >

              <h2>{reviews.length}</h2>

              <p>Farmer Reviews</p>

            </div>

          </div>

          {/* Equipment Cards */}

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
              padding: "20px"
            }}
          >

            {filteredEquipments.map((item) => (

              <div
                key={item.id}
                style={{
                  width: "280px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  backgroundColor: darkMode ? "#1f1f1f" : "white",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
                }}
              >

                <img
                  src={item.image || item.photo}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover"
                  }}
                />

                <div style={{ padding: "15px" }}>

                  <h2>{item.name}</h2>

                  <p>{item.price}</p>

                  <p style={{ fontSize: "12px", color: "gray" }}>
                    Login to book
                  </p>

                </div>

              </div>

            ))}

          </div>

          {/* Reviews */}
          <div
            style={{
              padding: "20px"
            }}
          >

            <h2
              style={{
                textAlign: "center"
              }}
            >
              Farmer Reviews
            </h2>

            <div
              style={{
                display: "flex",
                gap: "20px",
                justifyContent: "center",
                flexWrap: "wrap"
              }}
            >

              {reviews.map((review, index) => (

                <div
                  key={index}
                  style={{
                    width: "250px",
                    padding: "20px",
                    borderRadius: "10px",
                    backgroundColor:
                      darkMode ? "#1f1f1f" : "white",
                    boxShadow:
                      "0 2px 10px rgba(0,0,0,0.2)"
                  }}
                >

                  <h3>{review.name}</h3>

                  <p>{review.message}</p>

                </div>

              ))}

            </div>

          </div>

          {/* Contact */}
          <div
            style={{
              padding: "30px",
              textAlign: "center"
            }}
          >

            <h2>Contact Us</h2>

            <p>Email: {supportEmail}</p>

            <p>Phone: {supportPhone}</p>

            <p>Location: {location}</p>

          </div>
        </>

      ) : role === "farmer" ? (

        /* FARMER PAGE */
        <>
          <div style={{ padding: "30px" }}>
            <h1>Welcome Farmer!</h1>
            <p>Browse and book equipment</p>
          </div>

          {/* Equipment Cards for Booking */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              flexWrap: "wrap",
              padding: "20px"
            }}
          >

            {filteredEquipments.map((item) => (

              <div
                key={item.id}
                style={{
                  width: "280px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  backgroundColor: darkMode ? "#1f1f1f" : "white",
                  boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
                }}
              >

                <img
                  src={item.image || item.photo}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover"
                  }}
                />

                <div style={{ padding: "15px" }}>

                  <h2>{item.name}</h2>

                  <p>{item.price}</p>

                  <button
                    onClick={() => openBooking(item)}
                    style={{
                      backgroundColor: "#2e7d32",
                      color: "white",
                      border: "none",
                      padding: "10px",
                      width: "100%",
                      borderRadius: "5px"
                    }}
                  >
                    Book Now
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* Booking Form Modal */}

          {showForm && (

            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}
            >

              <div
                style={{
                  backgroundColor: darkMode ? "#1f1f1f" : "white",
                  padding: "20px",
                  width: "320px",
                  borderRadius: "10px"
                }}
              >

                <h2>Book {selectedItem?.name || "Item"}</h2>

                <input
                  type="text"
                  placeholder="Enter Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                  }}
                />

                <input
                  type="text"
                  placeholder="Enter Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                  }}
                />

                <input
                  type="text"
                  placeholder="Enter Place"
                  value={bookingPlace}
                  onChange={(e) => setBookingPlace(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                  }}
                />

                <input
                  type="date"
                  value={selectedFrom}
                  onChange={(e) => setSelectedFrom(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                  }}
                />

                <input
                  type="date"
                  value={selectedTo}
                  onChange={(e) => setSelectedTo(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px"
                  }}
                />

                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc"
                  }}
                >
                  <option value="cash">Cash</option>
                  <option value="online">Online Payment</option>
                </select>

                <p style={{ marginBottom: "10px" }}>
                  Estimated Cost: ₹{bookingCost}
                </p>

                <button
                  onClick={confirmBooking}
                  style={{
                    backgroundColor: "green",
                    color: "white",
                    border: "none",
                    padding: "10px",
                    width: "100%",
                    marginBottom: "10px",
                    borderRadius: "5px"
                  }}
                >
                  {loading ? "Saving..." : "Confirm Booking"}
                </button>

                <button
                  onClick={() => setShowForm(false)}
                  style={{
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "10px",
                    width: "100%",
                    borderRadius: "5px"
                  }}
                >
                  Close
                </button>

                {showPaymentScreen && pendingBooking && (
                  <div style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0,0,0,0.5)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 1200
                  }}>
                    <div style={{ width: "100%", maxWidth: 520, padding: 20 }}>
                      <PaymentComponent
                        amount={bookingCost}
                        description={`Booking for ${selectedItem?.name}`}
                        userId={user?.id || user?.email || phone}
                        onPaymentSuccess={handlePaymentSuccess}
                        onPaymentCancel={() => {
                          setShowPaymentScreen(false)
                          setPendingBooking(null)
                        }}
                      />
                    </div>
                  </div>
                )}

              </div>

            </div>

          )}

          {/* My Bookings */}

          <div style={{ padding: "30px" }}>
            <h2>My Bookings</h2>

            {bookings.length === 0 ? (
              <p>No bookings yet</p>
            ) : (
              <div
                style={{
                  backgroundColor: darkMode ? "#1f1f1f" : "white",
                  borderRadius: "10px",
                  overflow: "hidden",
                  maxWidth: "600px"
                }}
              >

                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr
                      style={{
                        backgroundColor: darkMode ? "#2a2a2a" : "#f0f0f0"
                      }}
                    >
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        Customer
                      </th>
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        Phone
                      </th>
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        Equipment
                      </th>
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        Place
                      </th>
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        From
                      </th>
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        To
                      </th>
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        Cost
                      </th>
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        Payment
                      </th>
                      <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                        Delivery
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking, index) => (
                      <tr
                        key={index}
                        style={{
                          borderBottom: "1px solid #ddd"
                        }}
                      >
                        <td style={{ padding: "10px" }}>
                          {booking.customerName}
                        </td>
                        <td style={{ padding: "10px" }}>
                          {booking.phone}
                        </td>
                        <td style={{ padding: "10px" }}>
                          {booking.equipment}
                        </td>
                        <td style={{ padding: "10px" }}>
                          {booking.place || "-"}
                        </td>
                          <td style={{ padding: "10px" }}>
                            {booking.fromDate || "-"}
                          </td>
                          <td style={{ padding: "10px" }}>
                            {booking.toDate || "-"}
                          </td>
                          <td style={{ padding: "10px" }}>
                            ₹{booking.totalCost || 0}
                          </td>
                          <td style={{ padding: "10px" }}>
                            {booking.paymentMethod || "-"}
                          </td>
                          <td style={{ padding: "10px" }}>
                            {booking.deliveryStatus || "Pending"}
                          </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

              </div>
            )}
          </div>

          {role && (
            <div
              style={{
                maxWidth: "700px",
                margin: "0 auto 30px",
                border: "1px solid #ffd180",
                borderRadius: "16px",
                backgroundColor: darkMode ? "#1f1f1f" : "#fff8e1",
                padding: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div>
                  <h2 style={{ margin: 0, color: "#ef6c00" }}>Feedback Box</h2>
                  <p style={{ margin: "6px 0 0", color: darkMode ? "#ddd" : "#555" }}>
                    Only logged-in users can open and submit feedback.
                  </p>
                </div>
                <button
                  onClick={() => setShowFeedbackPanel(!showFeedbackPanel)}
                  style={{
                    backgroundColor: "#ef6c00",
                    color: "white",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    cursor: "pointer"
                  }}
                >
                  {showFeedbackPanel ? "Hide Feedback" : "Open Feedback"}
                </button>
              </div>

              {showFeedbackPanel && (
                <>
                  <div style={{ marginBottom: "20px" }}>
                    <p style={{ margin: "0 0 10px", fontWeight: 700 }}>Send Feedback</p>
                    <input
                      type="text"
                      placeholder="Feedback Title"
                      value={feedbackTitle}
                      onChange={(e) => setFeedbackTitle(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        boxSizing: "border-box"
                      }}
                    />
                    <textarea
                      placeholder="Write your feedback..."
                      value={feedbackMessage}
                      onChange={(e) => setFeedbackMessage(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        boxSizing: "border-box",
                        minHeight: "100px",
                        fontFamily: "Arial",
                        resize: "vertical"
                      }}
                    />
                    <select
                      value={feedbackRating}
                      onChange={(e) => setFeedbackRating(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        boxSizing: "border-box"
                      }}
                    >
                      <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                      <option value="4">⭐⭐⭐⭐ Good</option>
                      <option value="3">⭐⭐⭐ Average</option>
                      <option value="2">⭐⭐ Poor</option>
                      <option value="1">⭐ Very Poor</option>
                    </select>
                    <button
                      onClick={submitFeedback}
                      style={{
                        backgroundColor: "#ef6c00",
                        color: "white",
                        border: "none",
                        padding: "12px 20px",
                        borderRadius: "8px",
                        cursor: "pointer"
                      }}
                    >
                      {loading ? "Sending..." : "Submit Feedback"}
                    </button>
                  </div>

                  {allFeedbacks.length > 0 && (
                    <div style={{ display: "grid", gap: "14px" }}>
                      <h3 style={{ margin: "0 0 12px", color: "#bf360c" }}>Your Submitted Feedbacks</h3>
                      {allFeedbacks.map((feedback, index) => (
                        <div
                          key={index}
                          style={{
                            backgroundColor: darkMode ? "#282828" : "white",
                            border: "1px solid #ffd180",
                            borderRadius: "14px",
                            padding: "16px",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.05)"
                          }}
                        >
                          <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
                            {feedback.title || "Feedback"}
                          </p>
                          <p style={{ margin: "0 0 10px", color: darkMode ? "#ddd" : "#444" }}>
                            {feedback.message}
                          </p>
                          <p style={{ margin: 0, fontSize: "13px", color: "#555" }}>
                            Rating: {feedback.rating} • Role: {feedback.sender_role || "User"}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </>

      ) : role === "owner" ? (

        /* OWNER PAGE */
        <>
          <div style={{ padding: "30px" }}>
            <h1>Welcome Rent Owner!</h1>
            <p>Manage your equipment</p>
          </div>

          <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>

            {/* Add New Equipment */}

            <div
              style={{
                backgroundColor: darkMode ? "#1f1f1f" : "white",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "30px"
              }}
            >

              <h2>Add New Equipment</h2>

              <input
                type="text"
                placeholder="Equipment Name"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px"
                }}
              />

              <input
                type="text"
                placeholder="Price (e.g., ₹2000/day)"
                value={itemPrice}
                onChange={(e) => setItemPrice(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px"
                }}
              />

              <input
                type="text"
                placeholder="Location"
                value={itemPlace}
                onChange={(e) => setItemPlace(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px"
                }}
              />

              <input
                type="tel"
                placeholder="Owner Phone Number"
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px"
                }}
              />

              <label
                style={{
                  display: "block",
                  marginBottom: "10px",
                  color: darkMode ? "#ddd" : "#333"
                }}
              >
                Equipment Photo (JPG only)
              </label>

              <input
                type="file"
                accept=".jpg,.jpeg"
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null
                  if (file) {
                    setItemPhoto(file)
                    setItemPhotoPreview(URL.createObjectURL(file))
                  } else {
                    setItemPhoto(null)
                    setItemPhotoPreview("")
                  }
                }}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginBottom: "10px"
                }}
              />

              {itemPhotoPreview && (
                <div
                  style={{
                    marginBottom: "15px",
                    textAlign: "center"
                  }}
                >
                  <img
                    src={itemPhotoPreview}
                    alt="Preview"
                    style={{
                      width: "100%",
                      maxHeight: "220px",
                      objectFit: "cover",
                      borderRadius: "8px"
                    }}
                  />
                </div>
              )}

              <button
                onClick={addEquipment}
                style={{
                  backgroundColor: "#2e7d32",
                  color: "white",
                  border: "none",
                  padding: "10px",
                  width: "100%",
                  borderRadius: "5px"
                }}
              >
                Add Equipment
              </button>

            </div>

            {/* Owner's Equipment List */}

            <div>

              <h2>Your Equipment</h2>

              {ownerItems.length === 0 ? (
                <p>No equipment added yet</p>
              ) : (
                <div
                  style={{
                    display: "flex",
                    gap: "20px",
                    flexWrap: "wrap"
                  }}
                >

                  {ownerItems.map((item, idx) => (

                    <div
                      key={item.id}
                      style={{
                        width: "250px",
                        backgroundColor: darkMode ? "#1f1f1f" : "white",
                        padding: "15px",
                        borderRadius: "10px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.2)"
                      }}
                    >

                      {item.photo && (
                        <img
                          src={item.photo}
                          alt={item.name}
                          style={{
                            width: "100%",
                            height: "140px",
                            objectFit: "cover",
                            borderRadius: "8px",
                            marginBottom: "10px"
                          }}
                        />
                      )}


                      <h3>{item.name}</h3>

                      <p><strong>Price:</strong> {item.price}</p>

                      <p><strong>Location:</strong> {item.place}</p>

                      <p><strong>Phone:</strong> {item.ownerPhone}</p>

                      <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                        <button
                          onClick={() => startOwnerEdit(idx, item)}
                          style={{ backgroundColor: "#1976d2", color: "white", border: "none", padding: "6px 10px", borderRadius: "4px" }}
                        >Edit</button>

                        <button
                          onClick={() => setOwnerItems(ownerItems.filter((_, i) => i !== idx))}
                          style={{ backgroundColor: "#d32f2f", color: "white", border: "none", padding: "6px 10px", borderRadius: "4px" }}
                        >Delete</button>
                      </div>

                    </div>

                  ))}

                </div>
              )}

            </div>

            <div
              style={{
                backgroundColor: darkMode ? "#1f1f1f" : "white",
                padding: "20px",
                borderRadius: "10px",
                marginTop: "30px"
              }}
            >
              <h2>Booking Requests</h2>
              {bookings.filter((booking) => ownerItems.some((item) => item.name === booking.equipment)).length === 0 ? (
                <p>No booking requests for your equipment</p>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor: darkMode ? "#2a2a2a" : "#f0f0f0" }}>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Customer</th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Equipment</th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>From</th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>To</th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Cost</th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Status</th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings
                        .map((booking, index) => ({ booking, index }))
                        .filter(({ booking }) => ownerItems.some((item) => item.name === booking.equipment))
                        .map(({ booking, index }) => (
                          <tr key={index} style={{ borderBottom: "1px solid #ddd" }}>
                            <td style={{ padding: "10px" }}>{booking.customerName}</td>
                            <td style={{ padding: "10px" }}>{booking.equipment}</td>
                            <td style={{ padding: "10px" }}>{booking.fromDate || "-"}</td>
                            <td style={{ padding: "10px" }}>{booking.toDate || "-"}</td>
                            <td style={{ padding: "10px" }}>₹{booking.totalCost || 0}</td>
                            <td style={{ padding: "10px" }}>{booking.deliveryStatus === "Approved" ? "Approved" : booking.deliveryStatus || "Pending"}</td>
                            <td style={{ padding: "10px" }}>
                              {booking.deliveryStatus !== "Approved" && (
                                <button
                                  onClick={() => approveBooking(index)}
                                  style={{
                                    backgroundColor: "green",
                                    color: "white",
                                    border: "none",
                                    padding: "5px 10px",
                                    borderRadius: "3px"
                                  }}
                                >Approve</button>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {role && (
            <div
              style={{
                maxWidth: "700px",
                margin: "0 auto 30px",
                border: "1px solid #a5d6a7",
                borderRadius: "16px",
                backgroundColor: darkMode ? "#1f1f1f" : "#e8f5e9",
                padding: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div>
                  <h2 style={{ margin: 0, color: "#2e7d32" }}>Feedback Box</h2>
                  <p style={{ margin: "6px 0 0", color: darkMode ? "#ddd" : "#555" }}>
                    Only logged-in users can open and submit feedback.
                  </p>
                </div>
                <button
                  onClick={() => setShowFeedbackPanel(!showFeedbackPanel)}
                  style={{
                    backgroundColor: "#2e7d32",
                    color: "white",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    cursor: "pointer"
                  }}
                >
                  {showFeedbackPanel ? "Hide Feedback" : "Open Feedback"}
                </button>
              </div>

              {showFeedbackPanel && (
                <>
                  <div style={{ marginBottom: "20px" }}>
                    <p style={{ margin: "0 0 10px", fontWeight: 700 }}>Send Feedback</p>
                    <input
                      type="text"
                      placeholder="Feedback Title"
                      value={feedbackTitle}
                      onChange={(e) => setFeedbackTitle(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        boxSizing: "border-box"
                      }}
                    />
                    <textarea
                      placeholder="Write your feedback..."
                      value={feedbackMessage}
                      onChange={(e) => setFeedbackMessage(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        boxSizing: "border-box",
                        minHeight: "100px",
                        fontFamily: "Arial",
                        resize: "vertical"
                      }}
                    />
                    <select
                      value={feedbackRating}
                      onChange={(e) => setFeedbackRating(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px",
                        marginBottom: "12px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        boxSizing: "border-box"
                      }}
                    >
                      <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                      <option value="4">⭐⭐⭐⭐ Good</option>
                      <option value="3">⭐⭐⭐ Average</option>
                      <option value="2">⭐⭐ Poor</option>
                      <option value="1">⭐ Very Poor</option>
                    </select>
                    <button
                      onClick={submitFeedback}
                      style={{
                        backgroundColor: "#2e7d32",
                        color: "white",
                        border: "none",
                        padding: "12px 20px",
                        borderRadius: "8px",
                        cursor: "pointer"
                      }}
                    >
                      {loading ? "Sending..." : "Submit Feedback"}
                    </button>
                  </div>

                  {allFeedbacks.length > 0 && (
                    <div style={{ display: "grid", gap: "14px" }}>
                      <h3 style={{ margin: "0 0 12px", color: "#1b5e20" }}>Your Submitted Feedbacks</h3>
                      {allFeedbacks.map((feedback, index) => (
                        <div
                          key={index}
                          style={{
                            backgroundColor: darkMode ? "#282828" : "white",
                            border: "1px solid #a5d6a7",
                            borderRadius: "14px",
                            padding: "16px",
                            boxShadow: "0 8px 20px rgba(0,0,0,0.05)"
                          }}
                        >
                          <p style={{ margin: "0 0 8px", fontWeight: 700 }}>
                            {feedback.title || "Feedback"}
                          </p>
                          <p style={{ margin: "0 0 10px", color: darkMode ? "#ddd" : "#444" }}>
                            {feedback.message}
                          </p>
                          <p style={{ margin: 0, fontSize: "13px", color: "#555" }}>
                            Rating: {feedback.rating} • Role: {feedback.sender_role || "User"}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </>

      ) : role === "admin" ? (

        /* ADMIN PAGE */
        <>
          <div style={{ padding: "30px" }}>
            <h1>Admin Dashboard</h1>
          </div>

          <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px" }}>

            {/* Statistics */}

            <div
              style={{
                display: "flex",
                gap: "20px",
                flexWrap: "wrap",
                marginBottom: "30px"
              }}
            >

              <div
                style={{
                  backgroundColor: darkMode ? "#1f1f1f" : "white",
                  padding: "20px",
                  borderRadius: "10px",
                  width: "200px",
                  textAlign: "center"
                }}
              >

                <h2>{equipments.length}</h2>

                <p>Total Equipment</p>

              </div>

              <div
                style={{
                  backgroundColor: darkMode ? "#1f1f1f" : "white",
                  padding: "20px",
                  borderRadius: "10px",
                  width: "200px",
                  textAlign: "center"
                }}
              >

                <h2>{bookings.length}</h2>

                <p>Total Bookings</p>

              </div>

              <div
                style={{
                  backgroundColor: darkMode ? "#1f1f1f" : "white",
                  padding: "20px",
                  borderRadius: "10px",
                  width: "200px",
                  textAlign: "center"
                }}
              >

                <h2>{ownerItems.length}</h2>

                <p>Owner Items</p>

              </div>

            </div>

            {/* Bookings Management */}

            <div
              style={{
                backgroundColor: darkMode ? "#1f1f1f" : "white",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "30px"
              }}
            >
              <h2>Feedback Reports</h2>
              {allFeedbacks.length === 0 ? (
                <p>No feedback yet</p>
              ) : (
                <div style={{ display: "grid", gap: "15px" }}>
                  {allFeedbacks.map((feedback, index) => (
                    <div
                      key={index}
                      style={{
                        backgroundColor: darkMode ? "#2a2a2a" : "#f9f9f9",
                        padding: "15px",
                        borderRadius: "10px"
                      }}
                    >
                      <p><strong>{feedback.title}</strong></p>
                      <p>{feedback.message}</p>
                      <p style={{ fontSize: "12px", color: "gray" }}>
                        From: {feedback.sender_name || "Anonymous"} • Role: {feedback.sender_role || "-"} • Rating: {feedback.rating}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div
              style={{
                backgroundColor: darkMode ? "#1f1f1f" : "white",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "30px"
              }}
            >

              <h2>All Bookings</h2>

              {bookings.length === 0 ? (
                <p>No bookings</p>
              ) : (
                <div style={{ overflowX: "auto" }}>

                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr
                        style={{
                          backgroundColor: darkMode ? "#2a2a2a" : "#f0f0f0"
                        }}
                      >
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                          Customer Name
                        </th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                          Phone
                        </th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                          Equipment
                        </th>
                        <th style={{ padding: "10px", textAlign: "left", borderBottom: "1px solid #ddd" }}>
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking, index) => (
                        <tr
                          key={index}
                          style={{
                            borderBottom: "1px solid #ddd"
                          }}
                        >
                          <td style={{ padding: "10px" }}>
                            {editIndex === index ? (
                              <input
                                type="text"
                                value={editName}
                                onChange={(e) =>
                                  setEditName(e.target.value)
                                }
                                style={{
                                  padding: "5px",
                                  width: "100%"
                                }}
                              />
                            ) : (
                              booking.customerName
                            )}
                          </td>
                          <td style={{ padding: "10px" }}>
                            {editIndex === index ? (
                              <input
                                type="text"
                                value={editPhone}
                                onChange={(e) =>
                                  setEditPhone(e.target.value)
                                }
                                style={{
                                  padding: "5px",
                                  width: "100%"
                                }}
                              />
                            ) : (
                              booking.phone
                            )}
                          </td>
                          <td style={{ padding: "10px" }}>
                            {booking.equipment}
                          </td>
                          <td style={{ padding: "10px" }}>
                            {editIndex === index ? (
                              <>
                                <button
                                  onClick={updateBooking}
                                  style={{
                                    backgroundColor: "green",
                                    color: "white",
                                    border: "none",
                                    padding: "5px 10px",
                                    marginRight: "5px",
                                    borderRadius: "3px"
                                  }}
                                >
                                  Save
                                </button>
                                <button
                                  onClick={() =>
                                    setEditIndex(null)
                                  }
                                  style={{
                                    backgroundColor: "gray",
                                    color: "white",
                                    border: "none",
                                    padding: "5px 10px",
                                    borderRadius: "3px"
                                  }}
                                >
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() =>
                                    startEdit(index, booking)
                                  }
                                  style={{
                                    backgroundColor: "blue",
                                    color: "white",
                                    border: "none",
                                    padding: "5px 10px",
                                    marginRight: "5px",
                                    borderRadius: "3px"
                                  }}
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() =>
                                    deleteBooking(index)
                                  }
                                  style={{
                                    backgroundColor: "red",
                                    color: "white",
                                    border: "none",
                                    padding: "5px 10px",
                                    borderRadius: "3px"
                                  }}
                                >
                                  Delete
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                </div>
              )}

            </div>

          </div>
        </>

      ) : null}

      {/* Footer */}

      <footer
        style={{
          backgroundColor:
            darkMode ? "#1f1f1f" : "#2e7d32",
          color: "white",
          textAlign: "center",
          padding: "20px",
          marginTop: "30px"
        }}
      >

        <h3>Agro Rental System</h3>

        <p>
          Developed using React + Supabase
        </p>

      </footer>

    </div>
  )
}

export default App  