import { useState } from "react"
import { supabase } from "../supabase"

export default function RentOwnerForm({ onSaved }: { onSaved?: () => void }) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [idPhotoDataUrl, setIdPhotoDataUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      setIdPhotoDataUrl(reader.result as string)
    }
    reader.readAsDataURL(f)
  }

  async function saveOwner(e?: React.FormEvent) {
    e?.preventDefault()
    if (!name || !email || !phone) {
      alert("Please fill name, email and phone")
      return
    }

    setLoading(true)
    const { error } = await supabase.from("rent_owners").insert([
      {
        name,
        email,
        phone,
        address,
        id_photo: idPhotoDataUrl
      }
    ])

    setLoading(false)

    if (error) {
      console.error(error)
      alert("Error saving owner: " + error.message)
      return
    }

    alert("Rent-owner profile saved")
    setName("")
    setEmail("")
    setPhone("")
    setAddress("")
    setIdPhotoDataUrl(null)
    onSaved?.()
  }

  return (
    <div style={{ background: "white", padding: 12, borderRadius: 8, maxWidth: 700, margin: "12px auto" }}>
      <h3>Create Rent-Owner Profile</h3>
      <form onSubmit={saveOwner}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
        <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />
        <input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: "100%", padding: 8, marginBottom: 8 }} />

        <label style={{ display: "block", marginBottom: 6 }}>ID / Photo (optional)</label>
        <input type="file" accept="image/*" onChange={handleFile} style={{ marginBottom: 8 }} />
        {idPhotoDataUrl && <img src={idPhotoDataUrl} alt="preview" style={{ width: 160, height: 100, objectFit: "cover", display: "block", marginBottom: 8 }} />}

        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" disabled={loading} style={{ padding: 8, background: "#2e7d32", color: "white", border: "none", borderRadius: 6 }}>{loading ? "Saving..." : "Save Profile"}</button>
        </div>
      </form>
    </div>
  )
}
