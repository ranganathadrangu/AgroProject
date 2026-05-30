import { useEffect, useState } from "react"
import { supabase } from "../supabase"

export default function RentOwnerList() {
  const [owners, setOwners] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  async function fetchOwners() {
    setLoading(true)
    const { data, error } = await supabase.from("rent_owners").select("*")
    setLoading(false)
    if (error) {
      console.error(error)
      return
    }
    setOwners(data || [])
  }

  useEffect(() => {
    fetchOwners()
  }, [])

  async function deleteOwner(id: number) {
    if (!confirm("Delete this owner?")) return
    const { error } = await supabase.from("rent_owners").delete().eq("id", id)
    if (error) {
      console.error(error)
      alert("Error deleting owner")
      return
    }
    fetchOwners()
  }

  return (
    <div style={{ maxWidth: 900, margin: "8px auto", background: "white", padding: 12, borderRadius: 8 }}>
      <h3>Rent Owners</h3>
      {loading && <div>Loading...</div>}
      {!loading && owners.length === 0 && <div>No rent-owner profiles yet.</div>}
      <div style={{ display: "grid", gap: 8 }}>
        {owners.map((o) => (
          <div key={o.id} style={{ display: "flex", gap: 12, alignItems: "center", borderBottom: "1px solid #eee", paddingBottom: 8 }}>
            <div style={{ width: 80, height: 60, background: "#f0f0f0" }}>
              {o.id_photo ? <img src={o.id_photo} alt="id" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{o.name}</div>
              <div style={{ fontSize: 13 }}>{o.email} • {o.phone}</div>
              <div style={{ fontSize: 13, color: "#666" }}>{o.address}</div>
            </div>
            <div>
              <button onClick={() => deleteOwner(o.id)} style={{ background: "#c62828", color: "white", border: "none", padding: 6, borderRadius: 6 }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
