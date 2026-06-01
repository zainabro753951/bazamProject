import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { resetPasswordSchema } from '../../schemas/authSchema'
import { useAuth } from '../../hooks/useAuth'
import AuthLayout from '../../components/auth/AuthLayout'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Eye, EyeOff, AlertCircle, Loader2, CheckCircle2, ArrowLeft } from 'lucide-react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'

const ResetPasswordPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [success, setSuccess] = useState(false)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const token = searchParams.get('token')
  const { resetPassword, loading } = useAuth()

  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, setError } = useForm({
    resolver: zodResolver(resetPasswordSchema)
  })

  const password = watch('password') || ''

  // Password strength
  const strength = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password)
  ].filter(Boolean).length

  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong']
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500']

  useEffect(() => {
    if (!token) {
      // Invalid token - could redirect or show error
    }
  }, [token])

  const onSubmit = async (data) => {
    if (!token) {
      setError('password', { message: 'Invalid or expired reset link' })
      return
    }
    const result = await resetPassword(token, data.password)
    if (result.success) {
      setSuccess(true)
    } else {
      setError('password', { message: result.error })
    }
  }

  const isLoading = isSubmitting || loading

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md mx-auto"
      >
        <div className="bg-[#1a0e05]/70 backdrop-blur-2xl border border-[#8B5E3C]/30 rounded-2xl p-6 sm:p-10 shadow-[0_20px_80px_rgba(139,94,60,0.3)]">
          {/* Back Link */}
          <Link 
            to="/login" 
            className="inline-flex items-center gap-2 text-[#C4A882] text-sm hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </Link>

          <AnimatePresence mode="wait">
            {!success ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Icon */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-[#8B5E3C]/20 rounded-full flex items-center justify-center">
                    <Lock className="w-8 h-8 text-[#8B5E3C]" />
                  </div>
                </div>

                {/* Header */}
                <div className="text-center space-y-2">
                  <h1 className="text-2xl font-black text-white">Reset Password</h1>
                  <p className="text-[#C4A882] text-sm">
                    Create a new strong password for your account
                  </p>
                </div>

                {!token && (
                  <div className="bg-red-500/10 border border-red-400/30 rounded-xl p-4 text-center">
                    <p className="text-red-400 text-sm">
                      Invalid or expired reset link. Please request a new one.
                    </p>
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* New Password */}
                  <div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C4A882]/50" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="New Password"
                        {...register('password')}
                        disabled={!token}
                        className={`
                          w-full bg-[#0a0503]/60 border rounded-xl pl-12 pr-12 py-3.5
                          text-white placeholder:text-[#C4A882]/40 text-base
                          focus:outline-none focus:ring-1 transition-all duration-200
                          disabled:opacity-50 disabled:cursor-not-allowed
                          ${errors.password 
                            ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
                            : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
                          }
                        `}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={!token}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#C4A882]/50 hover:text-[#C4A882] transition-colors disabled:opacity-50"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.password.message}
                      </p>
                    )}

                    {/* Password Strength */}
                    {password && (
                      <div className="mt-2 space-y-1.5">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4].map((level) => (
                            <div
                              key={level}
                              className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                                strength >= level ? strengthColors[strength - 1] : 'bg-[#8B5E3C]/20'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-[#C4A882]/60">
                          {strengthLabels[strength - 1] || 'Too short'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C4A882]/50" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm Password"
                        {...register('confirmPassword')}
                        disabled={!token}
                        className={`
                          w-full bg-[#0a0503]/60 border rounded-xl pl-12 pr-12 py-3.5
                          text-white placeholder:text-[#C4A882]/40 text-base
                          focus:outline-none focus:ring-1 transition-all duration-200
                          disabled:opacity-50 disabled:cursor-not-allowed
                          ${errors.confirmPassword 
                            ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
                            : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
                          }
                        `}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={!token}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#C4A882]/50 hover:text-[#C4A882] transition-colors disabled:opacity-50"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={isLoading || !token}
                    className="w-full py-3.5 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] 
                               text-white font-bold text-base shadow-lg shadow-[#8B5E3C]/20
                               hover:shadow-xl hover:shadow-[#8B5E3C]/30 transition-all duration-300
                               disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Updating...
                      </span>
                    ) : (
                      'Reset Password'
                    )}
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center py-4"
              >
                {/* Success Icon */}
                <div className="flex justify-center">
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-[#22c55e]" />
                  </div>
                </div>

                {/* Success Message */}
                <div className="space-y-2">
                  <h2 className="text-2xl font-black text-white">Password Updated!</h2>
                  <p className="text-[#C4A882] text-sm">
                    Your password has been successfully reset. You can now login with your new password.
                  </p>
                </div>

                {/* Login Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/login')}
                  className="w-full py-3.5 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] 
                             text-white font-bold text-base shadow-lg shadow-[#8B5E3C]/20
                             hover:shadow-xl hover:shadow-[#8B5E3C]/30 transition-all duration-300"
                >
                  Login Now
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AuthLayout>
  )
}

export default ResetPasswordPage
