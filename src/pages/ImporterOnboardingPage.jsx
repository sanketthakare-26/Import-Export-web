import { useEffect, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { ArrowRight, Camera, CheckCircle2, ClipboardCheck, FileSpreadsheet, ImagePlus, PackagePlus, RefreshCw, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { categories } from '../data/categories'
import { useLanguage } from '../i18n/LanguageContext'
import Container from '../components/ui/Container'

const CATEGORY_DEFAULT_IMAGE = {
  grains: '/images/products/basmati-rice.jpg',
  pulses: '/images/products/green-gram.jpg',
  spices: '/images/products/turmeric.jpg',
  'fresh-fruits': '/images/products/fresh-mangoes.jpg',
  'fresh-vegetables': '/images/products/fresh-onions.jpg',
  'oilseeds-fibres': '/images/products/cotton.jpg',
}

export default function ImporterOnboardingPage() {
  const { user, isAuthenticated } = useAuth()
  const { addProduct } = useData()
  const { language } = useLanguage()

  const galleryInputRef = useRef(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const [cameraOpen, setCameraOpen] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [facingMode, setFacingMode] = useState('environment')

  const [form, setForm] = useState({
    companyName: user?.company || '',
    iecNumber: '',
    destinationPort: '',
    contactPhone: user?.phone || '',
    businessEmail: user?.email || '',
    productName: '',
    category: 'grains',
    location: '',
    quantity: '',
    price: '',
    grade: '',
    imageData: '',
    imageName: '',
    readyForExport: false,
  })
  const [errors, setErrors] = useState({})
  const [submittedProduct, setSubmittedProduct] = useState(null)

  if (!isAuthenticated) {
    return <Navigate to="/login?redirect=%2Fimporter-onboarding" replace />
  }

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
  }

  const startCamera = async (preferredFacing = facingMode) => {
    setCameraError('')
    stopCameraStream()

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Camera access is not supported in this browser. Please use "Choose from Gallery".')
      return
    }

    try {
      let stream
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: preferredFacing } },
          audio: false,
        })
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      }
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch {
      setCameraError('Unable to access camera. Please allow camera permission in your browser.')
    }
  }

  const openCameraModal = () => {
    setCameraOpen(true)
    startCamera(facingMode)
  }

  const closeCameraModal = () => {
    stopCameraStream()
    setCameraOpen(false)
    setCameraError('')
  }

  const handleSwitchCamera = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment'
    setFacingMode(nextMode)
    startCamera(nextMode)
  }

  const handleCapturePhoto = () => {
    const video = videoRef.current
    if (!video || !video.videoWidth || !video.videoHeight) return

    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
    setForm((prev) => ({
      ...prev,
      imageData: dataUrl,
      imageName: `camera-photo-${Date.now()}.jpg`,
    }))
    closeCameraModal()
  }

  useEffect(() => {
    return () => stopCameraStream()
  }, [])

  const handleImageFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({
          ...prev,
          imageData: reader.result,
          imageName: file.name,
        }))
        setErrors((prev) => ({ ...prev, imageData: undefined }))
      }
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.companyName.trim()) next.companyName = 'Company / Business name is required.'
    if (!form.iecNumber.trim()) next.iecNumber = 'IEC / Trade License number is required.'
    if (!form.destinationPort.trim()) next.destinationPort = 'Destination country & port is required.'
    if (!/^\d{10}$/.test(form.contactPhone.replace(/\D/g, ''))) {
      next.contactPhone = 'Valid 10-digit phone number is required.'
    }
    if (!form.productName.trim()) next.productName = 'Product name is required.'
    if (!form.location.trim()) next.location = 'Origin / location is required.'
    if (!form.quantity || Number(form.quantity) <= 0) next.quantity = 'Enter quantity in MT.'
    if (!form.price || Number(form.price) <= 0) next.price = 'Enter price per MT.'
    if (!form.grade.trim()) next.grade = 'Quality grade & packaging specification is required.'
    if (!form.readyForExport) next.readyForExport = 'Please confirm export readiness.'

    setErrors(next)
    if (Object.keys(next).length > 0) return

    const image = form.imageData || CATEGORY_DEFAULT_IMAGE[form.category] || '/images/products/basmati-rice.jpg'
    const nameText = form.productName.trim()
    const locText = form.location.trim()
    const gradeText = form.grade.trim()

    const created = addProduct({
      category: form.category,
      image,
      availability: 'in-stock',
      currency: 'INR',
      price: Number(form.price),
      quantity: Number(form.quantity),
      name: { en: nameText, hi: nameText, mr: nameText },
      location: { en: locText, hi: locText, mr: locText },
      grade: { en: gradeText, hi: gradeText, mr: gradeText },
      country: { en: 'India', hi: 'भारत', mr: 'भारत' },
      exporter: {
        name: form.companyName.trim(),
        location: locText,
        since: String(new Date().getFullYear()),
        iec: form.iecNumber.trim(),
        destinationPort: form.destinationPort.trim(),
      },
      readyForExport: true,
    })

    setSubmittedProduct(created)
  }

  return (
    <div className="min-h-screen bg-[#EDF2F7] py-10 sm:py-14">
      <Container className="max-w-3xl">
        {/* Google-Form-style Header Card */}
        <div className="overflow-hidden rounded-2xl border border-forest-900/10 border-t-[10px] border-t-forest-800 bg-white shadow-card">
          <div className="border-b border-forest-900/10 bg-forest-50/60 px-6 py-4 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-forest-700">
                <FileSpreadsheet className="h-4 w-4 text-gold-500" />
                Importer Onboarding &amp; Export Listing Form
              </span>
              <span className="badge bg-forest-800 text-gold-300">
                Signed in: {user?.name}
              </span>
            </div>
          </div>
          <div className="px-6 py-6 sm:px-8">
            <h1 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
              Mandatory Trade Details &amp; Product Upload
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Complete the mandatory information below to list your agricultural product on Global Agro Trade and mark it ready for export.
            </p>
            <p className="mt-3 text-xs font-semibold text-red-600">* Indicates required question</p>
          </div>
        </div>

        {submittedProduct ? (
          <div className="mt-6 rounded-2xl border border-forest-200 bg-white p-8 text-center shadow-card">
            <CheckCircle2 className="mx-auto h-12 w-12 text-forest-600" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-forest-900">
              Product Listed &amp; Ready for Export!
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              <strong>{submittedProduct.name.en}</strong> ({submittedProduct.quantity} MT) has been published to the marketplace catalogue.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link to={`/products/${submittedProduct.id}`} className="btn-primary">
                View Listed Product <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/products" className="btn-outline">
                Browse Marketplace
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSubmittedProduct(null)
                  setForm((prev) => ({
                    ...prev,
                    productName: '',
                    location: '',
                    quantity: '',
                    price: '',
                    grade: '',
                    imageData: '',
                    imageName: '',
                    readyForExport: false,
                  }))
                }}
                className="btn-ghost"
              >
                Submit Another Product
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Section 1: Mandatory Importer / Business Info */}
            <div className="rounded-2xl border border-forest-900/10 bg-white p-6 shadow-soft sm:p-8">
              <div className="mb-5 flex items-center gap-2 border-b border-forest-900/10 pb-3">
                <ClipboardCheck className="h-5 w-5 text-forest-700" />
                <h2 className="font-display text-lg font-semibold text-forest-900">
                  1. Mandatory Business &amp; Import Information
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="imp-company" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Company / Business Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="imp-company"
                    value={form.companyName}
                    onChange={(e) => setField('companyName', e.target.value)}
                    placeholder="e.g. Horizon Agro Imports LLC"
                    className="input-field"
                  />
                  {errors.companyName && <p className="mt-1.5 text-xs text-red-600">{errors.companyName}</p>}
                </div>

                <div>
                  <label htmlFor="imp-iec" className="mb-1.5 block text-xs font-bold text-forest-900">
                    IEC / Trade License No. <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="imp-iec"
                    value={form.iecNumber}
                    onChange={(e) => setField('iecNumber', e.target.value)}
                    placeholder="e.g. IEC-0912004821"
                    className="input-field"
                  />
                  {errors.iecNumber && <p className="mt-1.5 text-xs text-red-600">{errors.iecNumber}</p>}
                </div>

                <div>
                  <label htmlFor="imp-port" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Destination Country &amp; Port <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="imp-port"
                    value={form.destinationPort}
                    onChange={(e) => setField('destinationPort', e.target.value)}
                    placeholder="e.g. Jebel Ali Port, UAE"
                    className="input-field"
                  />
                  {errors.destinationPort && <p className="mt-1.5 text-xs text-red-600">{errors.destinationPort}</p>}
                </div>

                <div>
                  <label htmlFor="imp-phone" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Contact Phone (10 digits) <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="imp-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.contactPhone}
                    onChange={(e) => setField('contactPhone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="9876543210"
                    className="input-field"
                  />
                  {errors.contactPhone && <p className="mt-1.5 text-xs text-red-600">{errors.contactPhone}</p>}
                </div>
              </div>
            </div>

            {/* Section 2: Product Listing Details */}
            <div className="rounded-2xl border border-forest-900/10 bg-white p-6 shadow-soft sm:p-8">
              <div className="mb-5 flex items-center gap-2 border-b border-forest-900/10 pb-3">
                <PackagePlus className="h-5 w-5 text-forest-700" />
                <h2 className="font-display text-lg font-semibold text-forest-900">
                  2. Product Listing &amp; Export Readiness
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="prod-name" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Product Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="prod-name"
                    value={form.productName}
                    onChange={(e) => setField('productName', e.target.value)}
                    placeholder="e.g. 1121 Basmati Rice"
                    className="input-field"
                  />
                  {errors.productName && <p className="mt-1.5 text-xs text-red-600">{errors.productName}</p>}
                </div>

                <div>
                  <label htmlFor="prod-cat" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Category <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="prod-cat"
                    value={form.category}
                    onChange={(e) => setField('category', e.target.value)}
                    className="input-field"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name[language] || cat.name.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="prod-loc" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Origin / Location <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="prod-loc"
                    value={form.location}
                    onChange={(e) => setField('location', e.target.value)}
                    placeholder="e.g. Karnal, Haryana"
                    className="input-field"
                  />
                  {errors.location && <p className="mt-1.5 text-xs text-red-600">{errors.location}</p>}
                </div>

                <div>
                  <label htmlFor="prod-grade" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Quality Grade &amp; Packaging <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="prod-grade"
                    value={form.grade}
                    onChange={(e) => setField('grade', e.target.value)}
                    placeholder="e.g. Export Grade A · 25 kg PP bags"
                    className="input-field"
                  />
                  {errors.grade && <p className="mt-1.5 text-xs text-red-600">{errors.grade}</p>}
                </div>

                <div>
                  <label htmlFor="prod-qty" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Available Quantity (MT) <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="prod-qty"
                    type="number"
                    min="1"
                    value={form.quantity}
                    onChange={(e) => setField('quantity', e.target.value)}
                    placeholder="e.g. 50"
                    className="input-field"
                  />
                  {errors.quantity && <p className="mt-1.5 text-xs text-red-600">{errors.quantity}</p>}
                </div>

                <div>
                  <label htmlFor="prod-price" className="mb-1.5 block text-xs font-bold text-forest-900">
                    Price per MT (₹) <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => setField('price', e.target.value)}
                    placeholder="e.g. 85000"
                    className="input-field"
                  />
                  {errors.price && <p className="mt-1.5 text-xs text-red-600">{errors.price}</p>}
                </div>

                <div className="sm:col-span-2">
                  <span className="mb-2 block text-xs font-bold text-forest-900">
                    Upload Product Photo (Gallery or Camera)
                  </span>

                  <input
                    ref={galleryInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageFile}
                    className="hidden"
                  />

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => galleryInputRef.current?.click()}
                      className="btn-outline px-4 py-2.5 text-xs sm:text-sm"
                    >
                      <ImagePlus className="h-4 w-4" />
                      Choose from Gallery
                    </button>
                    <button
                      type="button"
                      onClick={openCameraModal}
                      className="btn-primary px-4 py-2.5 text-xs sm:text-sm"
                    >
                      <Camera className="h-4 w-4" />
                      Take Photo (Camera)
                    </button>
                  </div>

                  {form.imageData && (
                    <div className="mt-4 flex items-center gap-4 rounded-xl border border-forest-900/10 bg-forest-50/50 p-3">
                      <img
                        src={form.imageData}
                        alt="Selected product preview"
                        className="h-16 w-20 rounded-lg object-cover shadow-soft"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-forest-900">
                          {form.imageName || 'Selected product photo'}
                        </p>
                        <p className="text-[11px] text-muted">Ready to upload with your listing</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, imageData: '', imageName: '' }))}
                        className="rounded-lg p-1.5 text-muted transition hover:bg-red-50 hover:text-red-600"
                        aria-label="Remove selected image"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-forest-900/10 bg-forest-50/70 p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.readyForExport}
                    onChange={(e) => setField('readyForExport', e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-forest-700 text-forest-800 focus:ring-forest-700"
                  />
                  <span className="text-xs font-medium leading-relaxed text-forest-900">
                    I confirm that all mandatory business &amp; product details above are accurate and this commodity is ready for export listing on Global Agro Trade. <span className="text-red-600">*</span>
                  </span>
                </label>
                {errors.readyForExport && <p className="mt-2 text-xs text-red-600">{errors.readyForExport}</p>}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button type="submit" className="btn-primary px-8 py-3.5 text-sm shadow-card">
                Submit &amp; List for Export <ArrowRight className="h-4 w-4" />
              </button>
              <Link to="/products" className="text-xs font-semibold text-muted hover:text-forest-900">
                Cancel
              </Link>
            </div>
          </form>
        )}
      </Container>

      {/* Live Camera Capture Modal */}
      {cameraOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Camera capture"
        >
          <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-white shadow-card-hover">
            <div className="flex items-center justify-between border-b border-forest-900/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-forest-800" />
                <h3 className="font-display text-lg font-semibold text-forest-900">Take Product Photo</h3>
              </div>
              <button
                type="button"
                onClick={closeCameraModal}
                className="rounded-lg p-1.5 text-muted transition hover:bg-forest-50 hover:text-forest-900"
                aria-label="Close camera"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-forest-950">
              {cameraError ? (
                <div className="flex h-full flex-col items-center justify-center p-6 text-center text-white">
                  <p className="text-sm font-medium text-amber-200">{cameraError}</p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCameraModal()
                      galleryInputRef.current?.click()
                    }}
                    className="btn-gold mt-4 px-5 py-2.5 text-xs"
                  >
                    <ImagePlus className="h-4 w-4" />
                    Choose from Gallery Instead
                  </button>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-3 bg-cream px-5 py-4">
              <button
                type="button"
                onClick={handleSwitchCamera}
                disabled={Boolean(cameraError)}
                className="btn-outline px-3.5 py-2 text-xs"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Switch Camera
              </button>

              <div className="flex items-center gap-2">
                <button type="button" onClick={closeCameraModal} className="btn-ghost text-xs">
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCapturePhoto}
                  disabled={Boolean(cameraError)}
                  className="btn-primary px-5 py-2.5 text-xs sm:text-sm"
                >
                  <Camera className="h-4 w-4" />
                  Capture Photo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
