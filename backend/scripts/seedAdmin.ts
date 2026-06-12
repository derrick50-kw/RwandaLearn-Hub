import dotenv from 'dotenv'
import connectDB from '../src/config/database'
import { User } from '../src/models/User'

dotenv.config()

const run = async () => {
  await connectDB()
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@rwandalearnhub.rw'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'

  const existing = await User.findOne({ email: adminEmail })
  if (existing) {
    console.log('Admin user already exists')
    process.exit(0)
  }

  const admin = new User({
    fullName: 'Head Teacher',
    email: adminEmail,
    username: 'headteacher',
    password: adminPassword,
    phone: '+250700000000',
    role: 'headTeacher',
    isVerified: true
  })

  await admin.save()
  console.log('Admin user created:', admin.email)
  process.exit(0)
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
