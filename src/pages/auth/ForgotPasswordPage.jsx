import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { forgotPasswordSchema } from '../../schemas/authSchema'
import { useAuth } from '../../hooks/useAuth'
import AuthLayout from '../../components/auth/AuthLayout'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Lock, Mail, AlertCircle, Loader2, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const ForgotPasswordPage = () => {
  const [success, setSuccess] = useState(false)
  const [timer, setTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)

  const { forgotPassword, loading } = useAuth()

  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm({
    resolver: zodResolver(forgotPasswordSchema)
  })

  // Timer
  useEffect(() => {
    let interval
    if (success && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setCanResend(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [success, timer])

  const onSubmit = async (data) => {
    const result = await forgotPassword(data.email)
    if (result.success) {
      setSuccess(true)
      setTimer(60)
      setCanResend(false)
    } else {
      setError('email', { message: result.error })
    }
  }

  const handleResend = async (email) => {
    if (!canResend) return
    const result = await forgotPassword(email)
    if (result.success) {
      setTimer(60)
      setCanResend(false)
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
                  <h1 className="text-2xl font-black text-white">Forgot Password?</h1>
                  <p className="text-[#C4A882] text-sm">
                    Enter your email and we'll send you a reset link
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C4A882]/50" />
                      <input
                        type="email"
                        placeholder="Email address"
                        {...register('email')}
                        className={`
                          w-full bg-[#0a0503]/60 border rounded-xl pl-12 pr-4 py-3.5
                          text-white placeholder:text-[#C4A882]/40 text-base
                          focus:outline-none focus:ring-1 transition-all duration-200
                          ${errors.email 
                            ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
                            : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
                          }
                        `}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] 
                               text-white font-bold text-base shadow-lg shadow-[#8B5E3C]/20
                               hover:shadow-xl hover:shadow-[#8B5E3C]/30 transition-all duration-300
                               disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      'Send Reset Link'
                    )}
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center"
              >
                {/* Success Icon */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-[#22c55e]" />
                  </div>
                </div>

                {/* Success Message */}
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-white">Check Your Email</h2>
                  <p className="text-[#C4A882] text-sm">
                    We've sent a password reset link to your email address.
                  </p>
                </div>

                {/* Resend */}
                <div className="space-y-3">
                  <p className="text-[#C4A882]/60 text-sm">
                    Didn't receive it?{' '}
                    {canResend ? (
                      <button
                        type="button"
                        onClick={() => handleResend(register('email').value)}
                        className="text-[#8B5E3C] font-medium hover:underline"
                      >
                        Resend
                      </button>
                    ) : (
                      <span className="text-[#C4A882]/40">
                        Resend in {timer}s
                      </span>
                    )}
                  </p>
                </div>

                {/* Back to Login */}
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-[#8B5E3C] text-sm font-medium hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Login
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
