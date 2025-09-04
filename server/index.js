import express from 'express'
import cors from 'cors'

import users from './routes/users.js'

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
app.use('/api', users)
app.use((err, req, res, next) => {
  res.status(500).send({ error: err.message })
})

app.listen(port, () => {
  console.log(`listening on port ${port}`)
})
