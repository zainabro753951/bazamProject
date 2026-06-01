import { useState } from 'react'
import { motion } from 'framer-motion'
import { Globe, Search, CreditCard, Mail, FileText, Save } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'

const settingsSchema = z.object({
  siteName: z.string().min(2, 'Site name required'),
  contactEmail: z.string().email('Valid email required'),
  contactPhone: z.string().min(10, 'Valid phone required'),
  address: z.string().min(5, 'Address required'),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  smtpHost: z.string().optional(),
  smtpPort: z.string().optional(),
  smtpUser: z.string().optional(),
  smtpPass: z.string().optional(),
})

const tabs = [
  { id: 'general', label: 'General', icon: Globe },
  { id: 'seo', label: 'SEO', icon: Search },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'terms', label: 'Terms & Policies', icon: FileText },
]

export default function SiteSettings() {
  const [activeTab, setActiveTab] = useState('general')
  const [termsContent, setTermsContent] = useState('<p>Terms and conditions content...</p>')
  const [privacyContent, setPrivacyContent] = useState('<p>Privacy policy content...</p>')
  const [refundContent, setRefundContent] = useState('<p>Refund policy content...</p>')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      siteName: 'Bazm.inn',
      contactEmail: 'contact@bazm.inn',
      contactPhone: '+92-300-1234567',
      address: 'Karachi, Pakistan',
      metaTitle: 'Bazm.inn - Events & Workshops',
      metaDescription: 'Discover amazing events and workshops in Pakistan',
      smtpHost: 'smtp.gmail.com',
      smtpPort: '587',
      smtpUser: 'noreply@bazm.inn',
      smtpPass: '',
    },
  })

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    toast.success('Settings saved successfully')
  }

  const quillModules = { toolbar: [[{ header: [1, 2, false] }], ['bold', 'italic', 'underline'], [{ list: 'ordered' }, { list: 'bullet' }], ['clean']] }

  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white">Site Settings</h2>
        <p className="text-sm text-[#C4A882] mt-1">Configure your platform settings</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-1 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-[#8B5E3C]/20 text-white border border-[#8B5E3C]/30' : 'text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white'}`}>
              <Icon size={16} /> {tab.label}
            </button>
          )
        })}
      </motion.div>

      <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 space-y-5">
        {activeTab === 'general' && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Site Name *</label>
              <input {...register('siteName')} className="input-brown w-full" />
              {errors.siteName && <p className="text-red-400 text-xs mt-1">{errors.siteName.message}</p>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Contact Email *</label>
                <input {...register('contactEmail')} className="input-brown w-full" />
                {errors.contactEmail && <p className="text-red-400 text-xs mt-1">{errors.contactEmail.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Contact Phone *</label>
                <input {...register('contactPhone')} className="input-brown w-full" />
                {errors.contactPhone && <p className="text-red-400 text-xs mt-1">{errors.contactPhone.message}</p>}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Address *</label>
              <textarea {...register('address')} rows={3} className="input-brown w-full resize-none" />
              {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Logo</label>
                <div className="flex items-center justify-center w-full h-24 border-2 border-dashed border-[#8B5E3C]/30 rounded-xl bg-[#0a0503]/40">
                  <span className="text-sm text-[#C4A882]">Upload logo</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Favicon</label>
                <div className="flex items-center justify-center w-full h-24 border-2 border-dashed border-[#8B5E3C]/30 rounded-xl bg-[#0a0503]/40">
                  <span className="text-sm text-[#C4A882]">Upload favicon</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'seo' && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Meta Title</label>
              <input {...register('metaTitle')} className="input-brown w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Meta Description</label>
              <textarea {...register('metaDescription')} rows={3} className="input-brown w-full resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">OG Image</label>
              <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-[#8B5E3C]/30 rounded-xl bg-[#0a0503]/40">
                <span className="text-sm text-[#C4A882]">Upload OG image (1200x630px)</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'email' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">SMTP Host</label>
                <input {...register('smtpHost')} className="input-brown w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">SMTP Port</label>
                <input {...register('smtpPort')} className="input-brown w-full" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">SMTP Username</label>
                <input {...register('smtpUser')} className="input-brown w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#C4A882] mb-1.5">SMTP Password</label>
                <input type="password" {...register('smtpPass')} className="input-brown w-full" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'terms' && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Terms & Conditions</label>
              <div className="quill-brown">
                <ReactQuill theme="snow" value={termsContent} onChange={setTermsContent} modules={quillModules} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Privacy Policy</label>
              <div className="quill-brown">
                <ReactQuill theme="snow" value={privacyContent} onChange={setPrivacyContent} modules={quillModules} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Refund Policy</label>
              <div className="quill-brown">
                <ReactQuill theme="snow" value={refundContent} onChange={setRefundContent} modules={quillModules} />
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-6 border-t border-[#8B5E3C]/20">
          <button type="submit" disabled={isSubmitting} className="btn-primary flex items-center gap-2">
            <Save size={16} /> {isSubmitting ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </motion.form>
    </div>
  )
}
