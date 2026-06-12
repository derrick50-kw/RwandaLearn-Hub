import { User } from '../models/User.ts'
import bcrypt from 'bcryptjs'

export const seedAdmin = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@rwandalearnhub.rw'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'

  const exists = await User.findOne({ email: adminEmail })
  if (exists) return console.log('Admin user already exists')

  const hashed = await bcrypt.hash(adminPassword, 10)
  const user = new User({
    fullName: 'Head Teacher',
    email: adminEmail,
    username: 'headteacher',
    password: hashed,
    phone: '+250788000000',
    role: 'headTeacher',
    isVerified: true,
  })
  await user.save()
  console.log('✅ Seeded admin user:', adminEmail)
}
