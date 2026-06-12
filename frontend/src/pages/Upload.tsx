import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

interface UploadRecord {
  _id: string
  fileName: string
  url: string
  resourceType: string
  mimeType: string
  size: number
  createdAt: string
}

export default function Upload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploads, setUploads] = useState<UploadRecord[]>([])
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const token = localStorage.getItem('token')

  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {}

  const fetchUploads = async () => {
    if (!token) return
    try {
      const response = await axios.get('/api/uploads', { headers: authHeaders })
      setUploads(response.data.uploads || [])
    } catch (error: any) {
      setStatus(error?.response?.data?.message || 'Unable to fetch uploads')
    }
  }

  useEffect(() => {
    fetchUploads()
  }, [])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!selectedFile) {
      setStatus('Please choose a file to upload.')
      return
    }
    setLoading(true)
    setStatus('Uploading file...')

    const formData = new FormData()
    formData.append('file', selectedFile)

    try {
      await axios.post('/api/uploads', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          ...authHeaders,
        },
      })
      setStatus('Upload completed successfully.')
      setSelectedFile(null)
      fetchUploads()
    } catch (error: any) {
      setStatus(error?.response?.data?.message || 'Upload failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!token) {
    return (
      <div className="min-h-screen bg-bg-light text-gray-800">
        <Navbar />
        <div className="max-w-3xl mx-auto p-10 text-center">
          <h2 className="text-3xl font-bold text-primary-blue mb-4">Upload Files</h2>
          <p className="text-gray-600 mb-6">You need to sign in before uploading files to RwandaLearn Hub.</p>
          <a href="/login" className="btn-primary inline-block">Sign in</a>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg-light text-gray-800">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-primary-blue mb-4">Upload Documents & Media</h1>
          <p className="text-gray-600 mb-6">Upload student assignments, teacher resources, certificate files, and other documents securely.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm font-medium text-gray-700">Select file</label>
            <input type="file" onChange={e => setSelectedFile(e.target.files?.[0] ?? null)} className="block w-full rounded-2xl border border-gray-200 p-3" />
            <button type="submit" disabled={loading} className="btn-primary px-8 py-3">
              {loading ? 'Uploading…' : 'Upload file'}
            </button>
          </form>

          {status && <div className="mt-5 rounded-2xl bg-slate-100 p-4 text-sm text-slate-700">{status}</div>}
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-semibold text-primary-blue mb-4">Recent uploads</h2>
          {uploads.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-300 p-10 text-center text-gray-500">No uploads yet.</div>
          ) : (
            <div className="grid gap-4">
              {uploads.map(upload => (
                <div key={upload._id} className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-primary-blue">{upload.fileName}</p>
                      <p className="text-sm text-gray-500">{upload.resourceType} • {Math.round(upload.size / 1024)} KB</p>
                    </div>
                    <a href={upload.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary-blue">View file</a>
                  </div>
                  <p className="mt-3 text-sm text-gray-500">Uploaded on {new Date(upload.createdAt).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
