import express from 'express'
import yup from 'yup'

import { getList, getAnalytics, create } from '../controllers/users.js'

const router = express.Router()

const userSchema = yup.object({
  name: yup.string().required(),
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
  birthdate: yup.date().required(),
  gender: yup.string().oneOf(['male', 'female', 'other']).required(),
  country: yup.string().notRequired()
});


router.get('/', async (req, res) => {
  const lists = await getList()
  res.send(lists)
})

router.get('/analytics', async (req, res) => {
  const analytics = await getAnalytics()
  res.send(analytics)
})

router.post('/', async (req, res) => {
  const user = req.body
  await userSchema.validate(user)
  const list = await create(user)
  res.send(list)
})

export default router
