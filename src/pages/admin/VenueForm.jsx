import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Save, X, ChevronLeft, Upload, MapPin } from 'lucide-react'
import { venuesData } from '../../data/mockData'

const venueSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  city: z.string().min(1, 'City is required'),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  capacity: z.coerce.number().min(1, 'Capacity must be at least 1'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  phone: z.string().min(10, 'Valid phone required'),
  email: z.string().email('Valid email required'),
  lat: z.string().optional(),
  lng: z.string().optional(),
  amenities: z.array(z.string()).optional(),
})

const amenitiesList = ['Parking', 'Air Conditioning', 'Sound System', 'Lighting', 'Stage', 'WiFi', 'Catering', 'Wheelchair Access']

export default function VenueForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)
  const [images, setImages] = useState([])

  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(venueSchema),
    defaultValues: { name: '', city: '', address: '', capacity: '', description: '', phone: '', email: '', lat: '', lng: '', amenities: [] },
  })

  useEffect(() => {
    if (isEdit) {
      const venue = venuesData.find(v => v.id === Number(id))
      if (venue) {
        reset({ name: venue.name, city: venue.city, address: venue.address, capacity: venue.capacity, description: 'Venue description here...', phone: '+92-300-1234567', email: 'venue@email.com', lat: '24.8607', lng: '67.0011', amenities: ['Parking', 'Sound System'] })
        setImages([venue.image])
      }
    }
  }, [isEdit, id, reset])

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    toast.success(isEdit ? 'Venue updated!' : 'Venue created!')
    navigate('/admin/venues')
  }

  const selectedAmenities = watch('amenities') || []

  const toggleAmenity = (amenity) => {
    const current = selectedAmenities
    const updated = current.includes(amenity) ? current.filter(a => a !== amenity) : [...current, amenity]
    setValue('amenities', updated)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3">
        <button onClick={() => navigate('/admin/venues')} className="p-2 rounded-lg text-[#C4A882] hover:bg-[#8B5E3C]/10 transition-colors"><ChevronLeft size={20} /></button>
        <div>
          <h2 className="text-2xl font-bold text-white">{isEdit ? 'Edit Venue' : 'Create Venue'}</h2>
          <p className="text-sm text-[#C4A882]">{isEdit ? 'Update venue details' : 'Add a new venue'}</p>
        </div>
      </motion.div>

      <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Venue Name *</label>
            <input {...register('name')} placeholder="e.g. Mövenpick Hotel" className="input-brown w-full" />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">City *</label>
            <input {...register('city')} placeholder="e.g. Karachi" className="input-brown w-full" />
            {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Address *</label>
          <textarea {...register('address')} rows={2} placeholder="Full address" className="input-brown w-full resize-none" />
          {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Capacity *</label>
            <input type="number" {...register('capacity')} placeholder="500" className="input-brown w-full" />
            {errors.capacity && <p className="text-red-400 text-xs mt-1">{errors.capacity.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Phone *</label>
            <input {...register('phone')} placeholder="+92-300-1234567" className="input-brown w-full" />
            {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Email *</label>
            <input {...register('email')} placeholder="venue@email.com" className="input-brown w-full" />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Description *</label>
          <textarea {...register('description')} rows={4} placeholder="Describe the venue..." className="input-brown w-full resize-none" />
          {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Latitude</label>
            <input {...register('lat')} placeholder="24.8607" className="input-brown w-full" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Longitude</label>
            <input {...register('lng')} placeholder="67.0011" className="input-brown w-full" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Amenities</label>
          <div className="flex flex-wrap gap-2">
            {amenitiesList.map(amenity => (
              <button
                key={amenity}
                type="button"
                onClick={() => toggleAmenity(amenity)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  selectedAmenities.includes(amenity)
                    ? 'bg-[#8B5E3C]/30 text-[#D4A574] border border-[#8B5E3C]/40'
                    : 'bg-[#0a0503]/60 text-[#C4A882] border border-[#8B5E3C]/20 hover:border-[#8B5E3C]/40'
                }`}
              >
                {amenity}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Images</label>
          <div className="relative">
            <input type="file" accept="image/*" multiple className="hidden" id="venue-images" />
            <label htmlFor="venue-images" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#8B5E3C]/30 rounded-xl bg-[#0a0503]/40 hover:border-[#8B5E3C]/60 cursor-pointer">
              <Upload size={24} className="text-[#8B5E3C] mb-2" />
              <span className="text-sm text-[#C4A882]">Upload venue images</span>
            </label>
          </div>
          {images.length > 0 && (
            <div className="flex gap-2 mt-3">
              {images.map((img, i) => (
                <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-[#8B5E3C]/20">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 border-t border-[#8B5E3C]/20">
          <button type="button" onClick={() => navigate('/admin/venues')} className="btn-secondary w-full sm:w-auto">Cancel</button>
          <button type="submit" disabled={isSubmitting} className="btn-primary flex items-center gap-2 w-full sm:w-auto"><Save size={16} />{isSubmitting ? 'Saving...' : 'Save Venue'}</button>
        </div>
      </motion.form>
    </div>
  )
}
