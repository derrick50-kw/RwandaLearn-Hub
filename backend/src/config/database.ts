import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/rwandalearn_hub'
    
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    })
    
    console.log('✅ MongoDB Connected Successfully')
    return mongoose
  } catch (error: any) {
    console.error('❌ MongoDB Connection Failed:', error.message)
    process.exit(1)
  }
}

export default connectDB
