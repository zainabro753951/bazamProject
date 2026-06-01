import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  Save,
  Send,
  X,
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  ChevronLeft,
  Info,
  Calendar,
  MapPin,
  Ticket,
  Settings,
  Image,
} from 'lucide-react'
import { generateSlug } from '../../utils/format'
import { eventsData, venuesData } from '../../data/mockData'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const eventSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  slug: z.string().min(3, 'Slug must be at least 3 characters'),
  category: z.string().min(1, 'Please select a category'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  shortDescription: z.string().max(160, 'Max 160 characters').optional(),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  venueId: z.string().min(1, 'Please select a venue'),
  bannerImage: z.any().refine((file) => {
    if (typeof file === 'string') return true
    return file && file.length > 0
  }, 'Banner image is required'),
  gallery: z.any().optional(),
  status: z.enum(['draft', 'published']),
  featured: z.boolean().default(false),
  ticketTiers: z.array(z.object({
    name: z.string().min(1, 'Name is required'),
    price: z.coerce.number().min(0, 'Price must be 0 or more'),
    quantity: z.coerce.number().min(1, 'Quantity must be at least 1'),
    description: z.string().optional(),
  })).min(1, 'Add at least 1 ticket tier'),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
})

const tabs = [
  { id: 'basic', label: 'Basic Info', icon: Info },
  { id: 'date', label: 'Date & Venue', icon: Calendar },
  { id: 'media', label: 'Media', icon: Image },
  { id: 'tickets', label: 'Tickets', icon: Ticket },
  { id: 'settings', label: 'Settings', icon: Settings },
]

const categories = ['Concerts', 'Theater', 'Workshops', 'Sports', 'Art']

export default function EventForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)
  const [activeTab, setActiveTab] = useState('basic')
  const [bannerPreview, setBannerPreview] = useState(null)
  const [galleryPreviews, setGalleryPreviews] = useState([])

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: '',
      slug: '',
      category: '',
      description: '',
      shortDescription: '',
      date: '',
      time: '',
      venueId: '',
      bannerImage: null,
      gallery: null,
      status: 'draft',
      featured: false,
      ticketTiers: [{ name: '', price: 0, quantity: 1, description: '' }],
      seoTitle: '',
      seoDescription: '',
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'ticketTiers',
  })

  const title = watch('title')
  const ticketTiers = watch('ticketTiers')

  // Auto-generate slug from title
  useEffect(() => {
    if (title && !isEdit) {
      setValue('slug', generateSlug(title))
    }
  }, [title, setValue, isEdit])

  // Load existing data if editing
  useEffect(() => {
    if (isEdit) {
      const event = eventsData.find(e => e.id === Number(id))
      if (event) {
        reset({
          title: event.title,
          slug: event.slug,
          category: event.category,
          description: 'Sample description for the event that is at least fifty characters long.',
          shortDescription: 'A short description of the event.',
          date: event.date,
          time: event.time,
          venueId: String(event.id), // mock
          status: event.status,
          featured: event.featured,
          ticketTiers: [{ name: 'General', price: 1000, quantity: event.totalTickets, description: '' }],
          seoTitle: event.title,
          seoDescription: 'SEO description here',
        })
        setBannerPreview(event.image)
      }
    }
  }, [isEdit, id, reset])

  const handleBannerChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setValue('bannerImage', e.target.files)
      const reader = new FileReader()
      reader.onloadend = () => setBannerPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleGalleryChange = (e) => {
    const files = Array.from(e.target.files || [])
    setValue('gallery', e.target.files)
    const previews = []
    files.forEach(file => {
      const reader = new FileReader()
      reader.onloadend = () => {
        previews.push(reader.result)
        if (previews.length === files.length) setGalleryPreviews(previews)
      }
      reader.readAsDataURL(file)
    })
  }

  const totalCapacity = ticketTiers?.reduce((sum, tier) => sum + (Number(tier.quantity) || 0), 0) || 0

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Form data:', data)
    toast.success(isEdit ? 'Event updated successfully!' : 'Event created successfully!')
    navigate('/admin/events')
  }

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image'],
      ['clean'],
    ],
  }

  const quillFormats = ['header', 'bold', 'italic', 'underline', 'strike', 'list', 'bullet', 'link', 'image']

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic':
        return (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Event Title *</label>
              <input
                {...register('title')}
                placeholder="Enter event title"
                className="input-brown w-full"
              />
              {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Slug *</label>
              <input
                {...register('slug')}
                placeholder="event-slug-url"
                className="input-brown w-full font-mono text-sm"
              />
              {errors.slug && <p className="text-red-400 text-xs mt-1">{errors.slug.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Category *</label>
              <select {...register('category')} className="input-brown w-full">
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Description *</label>
              <div className="quill-brown">
                <ReactQuill
                  theme="snow"
                  value={watch('description')}
                  onChange={(value) => setValue('description', value)}
                  modules={quillModules}
                  formats={quillFormats}
                />
              </div>
              {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Short Description</label>
              <textarea
                {...register('shortDescription')}
                rows={3}
                placeholder="Brief description (max 160 chars)"
                className="input-brown w-full resize-none"
              />
              <div className="flex justify-between mt-1">
                {errors.shortDescription && <p className="text-red-400 text-xs">{errors.shortDescription.message}</p>}
                <p className="text-xs text-[#8B5E3C] ml-auto">{(watch('shortDescription') || '').length}/160</p>
              </div>
            </div>
          </div>
        )

      case 'date':
        return (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Event Date *</label>
                <input
                  type="date"
                  {...register('date')}
                  className="input-brown w-full"
                />
                {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Event Time *</label>
                <input
                  type="time"
                  {...register('time')}
                  className="input-brown w-full"
                />
                {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Venue *</label>
              <select {...register('venueId')} className="input-brown w-full">
                <option value="">Select venue</option>
                {venuesData.map(venue => (
                  <option key={venue.id} value={String(venue.id)}>
                    {venue.name} - {venue.city} (Capacity: {venue.capacity})
                  </option>
                ))}
              </select>
              {errors.venueId && <p className="text-red-400 text-xs mt-1">{errors.venueId.message}</p>}
            </div>

            {watch('venueId') && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="glass-card p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} className="text-[#8B5E3C]" />
                  <span className="text-sm font-medium text-white">Venue Preview</span>
                </div>
                <div className="w-full h-40 bg-[#0a0503] rounded-lg border border-[#8B5E3C]/20 flex items-center justify-center">
                  <p className="text-sm text-[#8B5E3C]">Map preview will load here</p>
                </div>
              </motion.div>
            )}
          </div>
        )

      case 'media':
        return (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Banner Image *</label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBannerChange}
                  className="hidden"
                  id="banner-input"
                />
                <label
                  htmlFor="banner-input"
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-[#8B5E3C]/30 rounded-xl bg-[#0a0503]/40 hover:border-[#8B5E3C]/60 hover:bg-[#8B5E3C]/5 transition-all cursor-pointer"
                >
                  {bannerPreview ? (
                    <img src={bannerPreview} alt="Banner preview" className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <>
                      <Upload size={32} className="text-[#8B5E3C] mb-2" />
                      <span className="text-sm text-[#C4A882]">Click to upload banner image</span>
                      <span className="text-xs text-[#8B5E3C] mt-1">Recommended: 1920x600px</span>
                    </>
                  )}
                </label>
                {bannerPreview && (
                  <button
                    type="button"
                    onClick={() => { setBannerPreview(null); setValue('bannerImage', null) }}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              {errors.bannerImage && <p className="text-red-400 text-xs mt-1">{errors.bannerImage.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Gallery Images</label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryChange}
                  className="hidden"
                  id="gallery-input"
                />
                <label
                  htmlFor="gallery-input"
                  className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#8B5E3C]/30 rounded-xl bg-[#0a0503]/40 hover:border-[#8B5E3C]/60 hover:bg-[#8B5E3C]/5 transition-all cursor-pointer"
                >
                  <ImageIcon size={24} className="text-[#8B5E3C] mb-2" />
                  <span className="text-sm text-[#C4A882]">Click to upload gallery images</span>
                </label>
              </div>
              {galleryPreviews.length > 0 && (
                <div className="grid grid-cols-4 gap-2 mt-3">
                  {galleryPreviews.map((preview, i) => (
                    <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-[#8B5E3C]/20">
                      <img src={preview} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setGalleryPreviews(prev => prev.filter((_, idx) => idx !== i))}
                        className="absolute top-1 right-1 p-1 rounded bg-red-500/20 text-red-400"
                      >
                        <X size={10} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )

      case 'tickets':
        return (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium text-[#C4A882]">Ticket Tiers</h4>
                <p className="text-xs text-[#8B5E3C]">Total Capacity: <span className="text-white font-semibold">{totalCapacity}</span></p>
              </div>
              <button
                type="button"
                onClick={() => append({ name: '', price: 0, quantity: 1, description: '' })}
                className="btn-secondary flex items-center gap-2 text-sm py-1.5 px-3"
              >
                <Plus size={14} />
                Add Tier
              </button>
            </div>

            {errors.ticketTiers?.message && (
              <p className="text-red-400 text-sm">{errors.ticketTiers.message}</p>
            )}

            <div className="space-y-3">
              <AnimatePresence>
                {fields.map((field, index) => (
                  <motion.div
                    key={field.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="glass-card p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-white">Tier #{index + 1}</span>
                      {fields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs text-[#C4A882] mb-1">Name *</label>
                        <input
                          {...register(`ticketTiers.${index}.name`)}
                          placeholder="VIP, General, etc."
                          className="input-brown w-full text-sm"
                        />
                        {errors.ticketTiers?.[index]?.name && (
                          <p className="text-red-400 text-xs mt-1">{errors.ticketTiers[index].name.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs text-[#C4A882] mb-1">Price (Rs) *</label>
                        <input
                          type="number"
                          {...register(`ticketTiers.${index}.price`)}
                          placeholder="0"
                          className="input-brown w-full text-sm"
                        />
                        {errors.ticketTiers?.[index]?.price && (
                          <p className="text-red-400 text-xs mt-1">{errors.ticketTiers[index].price.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs text-[#C4A882] mb-1">Quantity *</label>
                        <input
                          type="number"
                          {...register(`ticketTiers.${index}.quantity`)}
                          placeholder="1"
                          className="input-brown w-full text-sm"
                        />
                        {errors.ticketTiers?.[index]?.quantity && (
                          <p className="text-red-400 text-xs mt-1">{errors.ticketTiers[index].quantity.message}</p>
                        )}
                      </div>
                    </div>
                    <div className="mt-3">
                      <label className="block text-xs text-[#C4A882] mb-1">Description</label>
                      <input
                        {...register(`ticketTiers.${index}.description`)}
                        placeholder="What's included in this tier"
                        className="input-brown w-full text-sm"
                      />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )

      case 'settings':
        return (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Status</label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    {...register('status')}
                    value="draft"
                    className="w-4 h-4 accent-[#8B5E3C]"
                  />
                  <span className="text-sm text-[#D4A574]">Draft</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    {...register('status')}
                    value="published"
                    className="w-4 h-4 accent-[#8B5E3C]"
                  />
                  <span className="text-sm text-[#D4A574]">Published</span>
                </label>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('featured')}
                  className="w-4 h-4 accent-[#8B5E3C] rounded"
                />
                <span className="text-sm text-[#D4A574]">Featured Event</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">SEO Title</label>
              <input
                {...register('seoTitle')}
                placeholder="SEO optimized title"
                className="input-brown w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">SEO Description</label>
              <textarea
                {...register('seoDescription')}
                rows={3}
                placeholder="Meta description for search engines"
                className="input-brown w-full resize-none"
              />
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <button
          onClick={() => navigate('/admin/events')}
          className="p-2 rounded-lg text-[#C4A882] hover:bg-[#8B5E3C]/10 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-white">{isEdit ? 'Edit Event' : 'Create Event'}</h2>
          <p className="text-sm text-[#C4A882]">{isEdit ? 'Update event details' : 'Add a new event to your platform'}</p>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-1 overflow-x-auto pb-1"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon
          const hasErrors = 
            (tab.id === 'basic' && (errors.title || errors.slug || errors.category || errors.description)) ||
            (tab.id === 'date' && (errors.date || errors.time || errors.venueId)) ||
            (tab.id === 'media' && errors.bannerImage) ||
            (tab.id === 'tickets' && errors.ticketTiers)
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-[#8B5E3C]/20 text-white border border-[#8B5E3C]/30'
                  : 'text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white'
              } ${hasErrors ? 'border border-red-500/30' : ''}`}
            >
              <Icon size={16} />
              {tab.label}
              {hasErrors && <span className="w-2 h-2 rounded-full bg-red-400" />}
            </button>
          )
        })}
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onSubmit={handleSubmit(onSubmit)}
        className="glass-card p-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 mt-8 pt-6 border-t border-[#8B5E3C]/20">
          <button
            type="button"
            onClick={() => navigate('/admin/events')}
            className="btn-secondary w-full sm:w-auto"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            onClick={() => setValue('status', 'draft')}
            className="btn-secondary flex items-center gap-2 w-full sm:w-auto"
          >
            <Save size={16} />
            {isSubmitting ? 'Saving...' : 'Save as Draft'}
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            onClick={() => setValue('status', 'published')}
            className="btn-primary flex items-center gap-2 w-full sm:w-auto"
          >
            <Send size={16} />
            {isSubmitting ? 'Publishing...' : 'Publish Event'}
          </button>
        </div>
      </motion.form>
    </div>
  )
}
