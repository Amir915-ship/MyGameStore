import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import axios from 'axios'

export default function AppPage() {
  const router = useRouter()
  const { id } = router.query
  const [app, setApp] = useState<any>(null)

  useEffect(() => {
    if (!id) return
    axios.get('/api/apps').then((res) => {
      const found = res.data.find((a: any) => a.id === id)
      setApp(found)
    })
  }, [id])

  if (!app) return <div>Loading...</div>

  return (
    <div style={{ padding: 24 }}>
      <h1>{app.name}</h1>
      <img src={app.cover} style={{ width: 420, height: 240, objectFit: 'cover', borderRadius: 8 }} />
      <p>{app.long}</p>

      <div style={{ marginTop: 12 }}>
        <button onClick={() => window.location.href = `/download/${app.id}`}>Download (Direct)</button>
        <span style={{ marginLeft: 12, color: '#666' }}>${app.price.toFixed(2)}</span>
      </div>
    </div>
  )
}
