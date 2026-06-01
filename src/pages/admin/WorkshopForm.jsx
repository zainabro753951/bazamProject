import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { Save, Send, X, Plus, Trash2, ChevronLeft, Upload } from 'lucide-react'
import { generateSlug } from '../../utils/format'
import { eventsData, artistsData } from '../../data/mockData'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const workshopSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  slug: z.string().min(3, 'Slug must be at least 3 characters'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  shortDescription: z.string().max(160).optional(),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  venueId: z.string().min(1, 'Select venue'),
  instructor: z.string().min(1, 'Select instructor'),
  duration: z.string().min(1, 'Duration is required'),
  maxSeats: z.coerce.number().min(1, 'At least 1 seat'),
  skillLevel: z.string().min(1, 'Select skill level'),
  materialsIncluded: z.boolean().default(false),
  materialsDescription: z.string().optional(),
  bannerImage: z.any().refine((file) => {
    if (typeof file === 'string') return true
    return file && file.length > 0
  }, 'Banner image is required'),
  status: z.enum(['draft', 'published']),
  ticketTiers: z.array(z.object({
    name: z.string().min(1),
    price: z.coerce.number().min(0),
    quantity: z.coerce.number().min(1),
    description: z.string().optional(),
  })).min(1, 'Add at least 1 ticket tier'),
})

const skillLevels = ['Beginner', 'Intermediate', 'Advanced']

export default function WorkshopForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)
  const [activeTab, setActiveTab] = useState('basic')
  const [bannerPreview, setBannerPreview] = useState(null)

  const { register, handleSubmit, control, watch, setValue, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(workshopSchema),
    defaultValues: {
      title: '', slug: '', description: '', shortDescription: '', date: '', time: '',
      venueId: '', instructor: '', duration: '', maxSeats: 20, skillLevel: '',
      materialsIncluded: false, materialsDescription: '', bannerImage: null,
      status: 'draft',
      ticketTiers: [{ name: '', price: 0, quantity: 1, description: '' }],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'ticketTiers' })
  const title = watch('title')
  const materialsIncluded = watch('materialsIncluded')

  useEffect(() => {
    if (title && !isEdit) setValue('slug', generateSlug(title))
  }, [title, setValue, isEdit])

  useEffect(() => {
    if (isEdit) {
      const workshop = eventsData.find(e => e.id === Number(id) && e.category === 'Workshops')
      if (workshop) {
        reset({
          title: workshop.title, slug: workshop.slug, description: 'Workshop description here...',
          shortDescription: 'Short desc', date: workshop.date, time: workshop.time,
          venueId: String(workshop.id), instructor: '1', duration: '3 Hours', maxSeats: workshop.totalTickets,
          skillLevel: 'Beginner', materialsIncluded: true, materialsDescription: 'All materials provided',
          status: workshop.status,
          ticketTiers: [{ name: 'Standard', price: 1500, quantity: workshop.totalTickets, description: '' }],
        })
        setBannerPreview(workshop.image)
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

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    toast.success(isEdit ? 'Workshop updated!' : 'Workshop created!')
    navigate('/admin/workshops')
  }

  const quillModules = { toolbar: [[{ header: [1, 2, 3, false] }], ['bold', 'italic', 'underline'], [{ list: 'ordered' }, { list: 'bullet' }], ['link'], ['clean']] }
  const quillFormats = ['header', 'bold', 'italic', 'underline', 'list', 'bullet', 'link']

  const tabs = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'details', label: 'Workshop Details' },
    { id: 'media', label: 'Media' },
    { id: 'tickets', label: 'Tickets' },
  ]

  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3">
        <button onClick={() => navigate('/admin/workshops')} className="p-2 rounded-lg text-[#C4A882] hover:bg-[#8B5E3C]/10 transition-colors">
          <ChevronLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-white">{isEdit ? 'Edit Workshop' : 'Create Workshop'}</h2>
          <p className="text-sm text-[#C4A882]">{isEdit ? 'Update workshop details' : 'Add a new workshop'}</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-1 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-[#8B5E3C]/20 text-white border border-[#8B5E3C]/30' : 'text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white'}`}>
            {tab.label}
          </button>
        ))}
      </motion.div>

      <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} onSubmit={handleSubmit(onSubmit)} className="glass-card p-6">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            {activeTab === 'basic' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Workshop Title *</label>
                  <input {...register('title')} placeholder="Enter workshop title" className="input-brown w-full" />
                  {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Slug *</label>
                  <input {...register('slug')} className="input-brown w-full font-mono text-sm" />
                  {errors.slug && <p className="text-red-400 text-xs mt-1">{errors.slug.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Description *</label>
                  <div className="quill-brown">
                    <ReactQuill theme="snow" value={watch('description')} onChange={(v) => setValue('description', v)} modules={quillModules} formats={quillFormats} />
                  </div>
                  {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Short Description</label>
                  <textarea {...register('shortDescription')} rows={3} className="input-brown w-full resize-none" />
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Date *</label>
                    <input type="date" {...register('date')} className="input-brown w-full" />
                    {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Time *</label>
                    <input type="time" {...register('time')} className="input-brown w-full" />
                    {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Instructor *</label>
                  <select {...register('instructor')} className="input-brown w-full">
                    <option value="">Select instructor</option>
                    {artistsData.map(a => <option key={a.id} value={String(a.id)}>{a.name}</option>)}
                  </select>
                  {errors.instructor && <p className="text-red-400 text-xs mt-1">{errors.instructor.message}</p>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Duration *</label>
                    <input {...register('duration')} placeholder="e.g. 3 Hours" className="input-brown w-full" />
                    {errors.duration && <p className="text-red-400 text-xs mt-1">{errors.duration.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Max Seats *</label>
                    <input type="number" {...register('maxSeats')} className="input-brown w-full" />
                    {errors.maxSeats && <p className="text-red-400 text-xs mt-1">{errors.maxSeats.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Skill Level *</label>
                    <select {...register('skillLevel')} className="input-brown w-full">
                      <option value="">Select level</option>
                      {skillLevels.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                    {errors.skillLevel && <p className="text-red-400 text-xs mt-1">{errors.skillLevel.message}</p>}
                  </div>
                </div>
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" {...register('materialsIncluded')} className="w-4 h-4 accent-[#8B5E3C]" />
                    <span className="text-sm text-[#D4A574]">Materials Included</span>
                  </label>
                </div>
                {materialsIncluded && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Materials Description</label>
                    <textarea {...register('materialsDescription')} rows={3} placeholder="List included materials..." className="input-brown w-full resize-none" />
                  </motion.div>
                )}
              </div>
            )}

            {activeTab === 'media' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Banner Image *</label>
                  <div className="relative">
                    <input type="file" accept="image/*" onChange={handleBannerChange} className="hidden" id="ws-banner" />
                    <label htmlFor="ws-banner" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-[#8B5E3C]/30 rounded-xl bg-[#0a0503]/40 hover:border-[#8B5E3C]/60 cursor-pointer">
                      {bannerPreview ? <img src={bannerPreview} alt="" className="w-full h-full object-cover rounded-xl" /> : <><Upload size={32} className="text-[#8B5E3C] mb-2" /><span className="text-sm text-[#C4A882]">Click to upload banner</span></>}
                    </label>
                    {bannerPreview && <button type="button" onClick={() => { setBannerPreview(null); setValue('bannerImage', null) }} className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500/20 text-red-400"><X size={14} /></button>}
                  </div>
                  {errors.bannerImage && <p className="text-red-400 text-xs mt-1">{errors.bannerImage.message}</p>}
                </div>
              </div>
            )}

            {activeTab === 'tickets' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-[#C4A882]">Ticket Tiers</h4>
                  <button type="button" onClick={() => append({ name: '', price: 0, quantity: 1, description: '' })} className="btn-secondary flex items-center gap-2 text-sm py-1.5 px-3"><Plus size={14} /> Add Tier</button>
                </div>
                <div className="space-y-3">
                  <AnimatePresence>
                    {fields.map((field, index) => (
                      <motion.div key={field.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-card p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-white">Tier #{index + 1}</span>
                          {fields.length > 1 && <button type="button" onClick={() => remove(index)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10"><Trash2 size={14} /></button>}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div><label className="block text-xs text-[#C4A882] mb-1">Name *</label><input {...register(`ticketTiers.${index}.name`)} className="input-brown w-full text-sm" /></div>
                          <div><label className="block text-xs text-[#C4A882] mb-1">Price (Rs) *</label><input type="number" {...register(`ticketTiers.${index}.price`)} className="input-brown w-full text-sm" /></div>
                          <div><label className="block text-xs text-[#C4A882] mb-1">Quantity *</label><input type="number" {...register(`ticketTiers.${index}.quantity`)} className="input-brown w-full text-sm" /></div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 mt-8 pt-6 border-t border-[#8B5E3C]/20">
          <button type="button" onClick={() => navigate('/admin/workshops')} className="btn-secondary w-full sm:w-auto">Cancel</button>
          <button type="submit" disabled={isSubmitting} onClick={() => setValue('status', 'draft')} className="btn-secondary flex items-center gap-2 w-full sm:w-auto"><Save size={16} />{isSubmitting ? 'Saving...' : 'Save as Draft'}</button>
          <button type="submit" disabled={isSubmitting} onClick={() => setValue('status', 'published')} className="btn-primary flex items-center gap-2 w-full sm:w-auto"><Send size={16} />{isSubmitting ? 'Publishing...' : 'Publish Workshop'}</button>
        </div>
      </motion.form>
    </div>
  )
}
