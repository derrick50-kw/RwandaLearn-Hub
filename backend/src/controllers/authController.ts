import { Request, Response } from 'express'
import { User } from '../models/User.ts'
import { generateToken } from '../utils/jwt.ts'
import validator from 'validator'

export const register = async (req: Request, res: Response) => {
  const { fullName, email, username, password, phone, role } = req.body

  const resolvedUsername = (username && String(username).trim())
    ? String(username).trim()
    : String(email).split('@')[0].replace(/\W+/g, '').toLowerCase()

  if (!fullName || !email || !resolvedUsername || !password || !phone) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ message: 'Invalid email' })
  }

  const exists = await User.findOne({ $or: [{ email }, { username: resolvedUsername }] })
  if (exists) return res.status(409).json({ message: 'User already exists' })

  const user = new User({ fullName, email, username: resolvedUsername, password, phone, role })
  await user.save()

  const token = generateToken({ id: user._id.toString(), email: user.email, role: user.role })

  res.status(201).json({
    message: 'Registration successful',
    data: { id: user._id, fullName: user.fullName, email: user.email, role: user.role },
    token,
  })
}


export const login = async (req: Request, res: Response) => {
  const { identifier, password } = req.body // identifier = email or username

  if (!identifier || !password) return res.status(400).json({ message: 'Missing credentials' })

  const user = await User.findOne({ $or: [{ email: identifier }, { username: identifier }] })
  if (!user) return res.status(401).json({ message: 'Invalid credentials' })

  const match = await user.comparePassword(password)
  if (!match) return res.status(401).json({ message: 'Invalid credentials' })

  const token = generateToken({ id: user._id.toString(), email: user.email, role: user.role })
  user.lastLogin = new Date()
  await user.save()

  res.json({ message: 'Login successful', token, user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } })
}

export const me = async (req: Request, res: Response) => {
  // user injected by auth middleware
  const userId = req.user?.id
  if (!userId) return res.status(401).json({ message: 'Unauthorized' })

  const user = await User.findById(userId).select('-password')
  if (!user) return res.status(404).json({ message: 'User not found' })

  res.json({ user })
}


