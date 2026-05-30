import { useState } from "react"
import { supabase } from "../supabase"

export default function FarmerForm({ onSaved }: { onSaved?: () => void }) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [farmLocation, setFarmLocation] = useState("")
  const [farmSize, setFarmSize] = useState("")
  const [cropType, setCropType] = useState("")
  const [profilePhotoDataUrl, setProfilePhotoDataUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      setProfilePhotoDataUrl(reader.result as string)
    }
    reader.readAsDataURL(f)
  }

  async function saveFarmer(e?: React.FormEvent) {
    e?.preventDefault()
    if (!name || !email || !phone) {
      alert("Please fill name, email and phone")
      return
    }

    setLoading(true)
    const { error } = await supabase.from("farmers").insert([
      {
        name,
        email,
        phone,
        farm_location: farmLocation,
        farm_size: farmSize,
        crop_type: cropType,
        profile_photo: profilePhotoDataUrl
      }
    ])

    setLoading(false)

    if (error) {
      console.error(error)
      alert("Error saving farmer profile: " + error.message)
      return
    }

    alert("Farmer profile saved successfully!")
    setName("")
    setEmail("")
    setPhone("")
    setFarmLocation("")
    setFarmSize("")
    setCropType("")
    setProfilePhotoDataUrl(null)
    onSaved?.()
  }

  return (
    <div style={{ background: "white", padding: 12, borderRadius: 8, maxWidth: 700, margin: "12px auto" }}>
      <h3>Create Farmer Profile</h3>
      <form onSubmit={saveFarmer}>
        <input 
          placeholder="Full Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }} 
        />
        <input 
          placeholder="Email" 
          type="email"
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }} 
        />
        <input 
          placeholder="Phone" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }} 
        />
        <input 
          placeholder="Farm Location" 
          value={farmLocation} 
          onChange={(e) => setFarmLocation(e.target.value)} 
          style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }} 
        />
        <input 
          placeholder="Farm Size (acres)" 
          type="number"
          value={farmSize} 
          onChange={(e) => setFarmSize(e.target.value)} 
          style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }} 
        />
        <input 
          placeholder="Crop Type (e.g., Rice, Wheat)" 
          value={cropType} 
          onChange={(e) => setCropType(e.target.value)} 
          style={{ width: "100%", padding: 8, marginBottom: 8, boxSizing: "border-box" }} 
        />

        <label style={{ display: "block", marginBottom: 6 }}>Profile Photo (DP)</label>
        <input type="file" accept="image/*" onChange={handleFile} style={{ marginBottom: 8 }} />
        {profilePhotoDataUrl && (
          <img 
            src={profilePhotoDataUrl} 
            alt="preview" 
            style={{ width: 160, height: 160, objectFit: "cover", display: "block", marginBottom: 8, borderRadius: 8 }} 
          />
        )}

        <div style={{ display: "flex", gap: 8 }}>
          <button 
            type="submit" 
            disabled={loading} 
            style={{ 
              padding: 8, 
              background: "#1976d2", 
              color: "white", 
              border: "none", 
              borderRadius: 6,
              cursor: loading ? "not-allowed" : "pointer"
            }}
          >
            {loading ? "Saving..." : "Save Farmer Profile"}
          </button>
        </div>
      </form>
    </div>
  )
}
