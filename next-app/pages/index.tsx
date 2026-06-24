import Link from 'next/link'
import { useEffect, useState } from 'react'
import axios from 'axios'

type AppEntry = {
  id: string
  name: string
  short: string
  price: number
  cover: string
}

export default function Home() {
  const [apps, setApps] = useState<AppEntry[]>([])

  useEffect(() => {
    axios.get('/api/apps').then((res) => setApps(res.data))
  }, [])

  return (
    <div style={{ fontFamily: 'Inter, system-ui', padding: 24 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>MyGameStore</h1>
        <div>Fresh indie games — beta</div>
      </header>

      <main>
        <section style={{ marginTop: 20 }}>
          <h2>Featured</h2>
          <div style={{ display: 'flex', gap: 16 }}>
            {apps.map((a) => (
              <div key={a.id} style={{ width: 220, border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
                <img src={a.cover} alt={a.name} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 4 }} />
                <h3>{a.name}</h3>
                <p style={{ fontSize: 13 }}>{a.short}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>${a.price.toFixed(2)}</strong>
                  <Link href={`/app/${a.id}`}><a>View</a></Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
