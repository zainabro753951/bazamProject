import { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCard, Wallet, Save } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'

const paymentSchema = z.object({
  commissionPercent: z.coerce.number().min(0).max(100),
  jazzcashMerchantId: z.string().optional(),
  jazzcashPassword: z.string().optional(),
  jazzcashSalt: z.string().optional(),
  easypaisaStoreId: z.string().optional(),
  easypaisaHashKey: z.string().optional(),
  stripePublicKey: z.string().optional(),
  stripeSecretKey: z.string().optional(),
})

export default function PaymentSettings() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      commissionPercent: 15,
      jazzcashMerchantId: 'MC12345',
      jazzcashPassword: '',
      jazzcashSalt: '',
      easypaisaStoreId: 'EP12345',
      easypaisaHashKey: '',
      stripePublicKey: 'pk_test_...',
      stripeSecretKey: '',
    },
  })

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    toast.success('Payment settings saved')
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white">Payment Gateway Settings</h2>
        <p className="text-sm text-[#C4A882] mt-1">Configure payment providers and commission</p>
      </motion.div>

      <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Commission */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Percent size={18} className="text-[#8B5E3C]" />
            <h3 className="text-lg font-semibold text-white">Platform Commission</h3>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Commission Percentage (%)</label>
            <input type="number" {...register('commissionPercent')} min="0" max="100" className="input-brown w-full sm:w-48" />
            {errors.commissionPercent && <p className="text-red-400 text-xs mt-1">{errors.commissionPercent.message}</p>}
            <p className="text-xs text-[#8B5E3C] mt-2">Percentage deducted from each sale as platform fee</p>
          </div>
        </div>

        {/* JazzCash */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Wallet size={18} className="text-[#8B5E3C]" />
            <h3 className="text-lg font-semibold text-white">JazzCash</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Merchant ID</label>
              <input {...register('jazzcashMerchantId')} className="input-brown w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Password</label>
              <input type="password" {...register('jazzcashPassword')} className="input-brown w-full" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Integrity Salt</label>
              <input type="password" {...register('jazzcashSalt')} className="input-brown w-full" />
            </div>
          </div>
        </div>

        {/* Easypaisa */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard size={18} className="text-[#8B5E3C]" />
            <h3 className="text-lg font-semibold text-white">Easypaisa</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Store ID</label>
              <input {...register('easypaisaStoreId')} className="input-brown w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Hash Key</label>
              <input type="password" {...register('easypaisaHashKey')} className="input-brown w-full" />
            </div>
          </div>
        </div>

        {/* Stripe */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard size={18} className="text-[#8B5E3C]" />
            <h3 className="text-lg font-semibold text-white">Stripe</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Public Key</label>
              <input {...register('stripePublicKey')} className="input-brown w-full" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Secret Key</label>
              <input type="password" {...register('stripeSecretKey')} className="input-brown w-full" />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" disabled={isSubmitting} className="btn-primary flex items-center gap-2">
            <Save size={16} /> {isSubmitting ? 'Saving...' : 'Save Payment Settings'}
          </button>
        </div>
      </motion.form>
    </div>
  )
}
