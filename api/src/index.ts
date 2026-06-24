import express from 'express'
import cors from 'cors'
import path from 'path'

const app = express()
app.use(cors())
app.use(express.json())

// Sample catalog data
const sampleApps = [
  {
    id: 'demo-game-1',
    name: 'Pixel Adventure',
    short: 'A small pixel art platformer.',
    long: 'Pixel Adventure is a tiny platformer demo for MyGameStore. Use this as a sample game entry.',
    price: 4.99,
    cover: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80'
  }
]

app.get('/api/apps', (req, res) => {
  res.json(sampleApps)
})

// Simple direct download route (development only)
app.get('/download/:id', (req, res) => {
  const id = req.params.id
  const found = sampleApps.find(a => a.id === id)
  if (!found) return res.status(404).send('Not found')

  // In production: return pre-signed URL or authenticated redirect to storage.
  // For scaffold demo, send a text file (replace with real binary hosting later).
  res.setHeader('Content-Disposition', `attachment; filename="${found.id}.txt"`)
  res.type('text/plain').send(`This is a placeholder download for ${found.name}. Replace with real binaries stored in S3.`)
})

const port = process.env.PORT || 4000
app.listen(port, () => console.log(`API listening on http://localhost:${port}`))
