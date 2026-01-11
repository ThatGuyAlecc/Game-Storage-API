import express from 'express'
import gameRouter from './routes/gameRoutes.js'
import { gamedbInit } from './config/database.js'
import dotenv from 'dotenv'
import { consoleLogger, fileLogger } from './middleware/logger.js'
import authRouter from './routes/authRoutes.js'

dotenv.config()
const app = express()
const port = process.env.PORT

app.use(express.json())
app.use(consoleLogger)
app.use(fileLogger)

await gamedbInit()

app.use("/games", gameRouter)
app.use('/auth', authRouter)
app.listen(port, () => {
  console.log(`API Listening on port ${port}`)
})

app.get("/", async (req, res) => {
    try {
        const games = await game.find({})
        const items = games
            .map(g => `<li>${g.title} (${g.releaseYear}) Developer: ${g.developer}, Publisher: ${g.publisher}`)
            .join('');

        const html = `<!doctype html>
<html>
<head><meta charset="utf-8"><title>Movies</title></head>
<body>
  <h1>Movies</h1>
  <ul>
    ${items}
  </ul>
</body>
</html>`

    res.type('html').send(html);
    } catch (err) {
        res.status(500).json({ error: 'Database error'})
    }

})