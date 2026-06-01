import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema } from '../../schemas/authSchema'
import { useAuth } from '../../hooks/useAuth'
import AuthLayout from '../../components/auth/AuthLayout'
import OTPInput from '../../components/auth/OTPInput'
import SocialLogin from '../../components/auth/SocialLogin'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Phone, Lock, Eye, EyeOff, AlertCircle, Loader2, Check, CheckCircle2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [step, setStep] = useState('details') // 'details' | 'otp' | 'success'
  const [otpValue, setOtpValue] = useState('')
  const [timer, setTimer] = useState(30)
  const [canResend, setCanResend] = useState(false)
  const [otpError, setOtpError] = useState('')

  const navigate = useNavigate()
  const { signup, sendOtp, loading } = useAuth()

  const { register, handleSubmit, formState: { errors, isSubmitting }, watch, setError, clearErrors } = useForm({
    resolver: zodResolver(signupSchema)
  })

  const password = watch('password') || ''
  const email = watch('email')

  // Password strength
  const strength = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password)
  ].filter(Boolean).length

  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong']
  const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500']

  const onSubmitDetails = async (data) => {
    // Send OTP first
    const result = await sendOtp(data.email)
    if (result.success) {
      setStep('otp')
      setTimer(30)
      setCanResend(false)
      // Start timer
      const interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setCanResend(true)
            clearInterval(interval)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      setError('email', { message: result.error })
    }
  }

  const handleVerifyOtp = async () => {
    if (otpValue.length !== 6) {
      setOtpError('Enter complete 6-digit OTP')
      return
    }
    setOtpError('')
    // Verify OTP (mock - in real app, verify with backend)
    // For now, proceed to signup
    const data = watch()
    const result = await signup(data)
    if (result.success) {
      setStep('success')
    } else {
      setOtpError(result.error)
    }
  }

  const handleResendOtp = async () => {
    if (!canResend) return
    const result = await sendOtp(email)
    if (result.success) {
      setTimer(30)
      setCanResend(false)
      setOtpValue('')
      const interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setCanResend(true)
            clearInterval(interval)
            return 0
          }
          return prev - 1
        })
      }, 1000)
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
          {/* Logo */}
          <h1 className="text-3xl font-black text-center mb-2">
            <span className="bg-linear-to-r from-[#8B5E3C] to-[#6B4226] bg-clip-text text-transparent">
              Bazm.inn
            </span>
          </h1>

          {/* Tabs */}
          <div className="bg-[#0a0503]/60 rounded-xl p-1 flex mb-8 mt-6">
            <Link
              to="/login"
              className="flex-1 py-2.5 text-center text-sm font-semibold rounded-lg text-[#C4A882] hover:text-white transition-all duration-200"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="flex-1 py-2.5 text-center text-sm font-semibold rounded-lg bg-[#8B5E3C] text-white transition-all duration-200"
            >
              Signup
            </Link>
          </div>

          <AnimatePresence mode="wait">
            {step === 'details' && (
              <motion.form
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmit(onSubmitDetails)}
                className="space-y-4"
              >
                {/* Full Name */}
                <div>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C4A882]/50" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      {...register('fullName')}
                      className={`
                        w-full bg-[#0a0503]/60 border rounded-xl pl-12 pr-4 py-3.5
                        text-white placeholder:text-[#C4A882]/40 text-base
                        focus:outline-none focus:ring-1 transition-all duration-200
                        ${errors.fullName 
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
                          : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
                        }
                      `}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Email */}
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

                {/* Phone */}
                <div>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C4A882]/50" />
                    <input
                      type="tel"
                      placeholder="+92 300 1234567"
                      {...register('phone')}
                      className={`
                        w-full bg-[#0a0503]/60 border rounded-xl pl-12 pr-4 py-3.5
                        text-white placeholder:text-[#C4A882]/40 text-base
                        focus:outline-none focus:ring-1 transition-all duration-200
                        ${errors.phone 
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
                          : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
                        }
                      `}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C4A882]/50" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      {...register('password')}
                      className={`
                        w-full bg-[#0a0503]/60 border rounded-xl pl-12 pr-12 py-3.5
                        text-white placeholder:text-[#C4A882]/40 text-base
                        focus:outline-none focus:ring-1 transition-all duration-200
                        ${errors.password 
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
                          : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
                        }
                      `}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#C4A882]/50 hover:text-[#C4A882] transition-colors"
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
                      className={`
                        w-full bg-[#0a0503]/60 border rounded-xl pl-12 pr-12 py-3.5
                        text-white placeholder:text-[#C4A882]/40 text-base
                        focus:outline-none focus:ring-1 transition-all duration-200
                        ${errors.confirmPassword 
                          ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
                          : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
                        }
                      `}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#C4A882]/50 hover:text-[#C4A882] transition-colors"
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

                {/* Terms Checkbox */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative mt-0.5">
                      <input
                        type="checkbox"
                        {...register('terms')}
                        className="sr-only peer"
                      />
                      <div className={`
                        w-5 h-5 rounded border transition-all duration-200 flex items-center justify-center
                        ${errors.terms 
                          ? 'border-red-400 bg-red-400/10' 
                          : 'border-[#8B5E3C]/30 peer-checked:bg-[#8B5E3C] peer-checked:border-[#8B5E3C]'
                        }
                      `}>
                        <Check className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <span className="text-sm text-[#C4A882]/80 group-hover:text-[#C4A882] transition-colors">
                      I agree to the{' '}
                      <Link to="/terms" className="text-[#8B5E3C] hover:underline">Terms</Link>
                      {' '}&{' '}
                      <Link to="/privacy" className="text-[#8B5E3C] hover:underline">Privacy Policy</Link>
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1 ml-8">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.terms.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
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
                      Creating account...
                    </span>
                  ) : (
                    'Create Account'
                  )}
                </motion.button>
              </motion.form>
            )}

            {step === 'otp' && (
              <motion.div
                key="otp"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 mx-auto bg-[#8B5E3C]/20 rounded-full flex items-center justify-center">
                    <Mail className="w-8 h-8 text-[#8B5E3C]" />
                  </div>
                  <h2 className="text-xl font-bold text-white">Verify Your Email</h2>
                  <p className="text-[#C4A882] text-sm">
                    Enter the 6-digit code sent to <span className="text-white font-medium">{email}</span>
                  </p>
                </div>

                <OTPInput
                  value={otpValue}
                  onChange={setOtpValue}
                  disabled={isLoading}
                  error={otpError}
                />
                {otpError && (
                  <p className="text-red-400 text-xs text-center flex items-center justify-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {otpError}
                  </p>
                )}

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleVerifyOtp}
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] 
                             text-white font-bold text-base shadow-lg shadow-[#8B5E3C]/20
                             hover:shadow-xl hover:shadow-[#8B5E3C]/30 transition-all duration-300
                             disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Verifying...
                    </span>
                  ) : (
                    'Verify & Create Account'
                  )}
                </motion.button>

                <div className="text-center">
                  {canResend ? (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-[#8B5E3C] text-sm font-medium hover:underline"
                    >
                      Resend OTP
                    </button>
                  ) : (
                    <span className="text-[#C4A882]/60 text-sm">
                      Resend in {timer}s
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="w-full text-center text-[#C4A882]/60 text-sm hover:text-[#C4A882] transition-colors"
                >
                  ← Back to details
                </button>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-5 py-4"
              >
                <div className="w-20 h-20 mx-auto bg-green-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-[#22c55e]" />
                </div>
                <h2 className="text-2xl font-black text-white">Account Created!</h2>
                <p className="text-[#C4A882] text-sm">
                  Your account has been successfully created. You can now login.
                </p>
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

          {step === 'details' && (
            <>
              {/* Divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-[#8B5E3C]/20" />
                <span className="text-[#C4A882]/60 text-xs font-medium uppercase tracking-wider">
                  Or continue with
                </span>
                <div className="flex-1 h-px bg-[#8B5E3C]/20" />
              </div>

              {/* Social Login */}
              <SocialLogin />

              {/* Login Link */}
              <p className="text-center text-[#C4A882] text-sm mt-6">
                Already have an account?{' '}
                <Link to="/login" className="text-[#8B5E3C] font-semibold hover:underline">
                  Login
                </Link>
              </p>
            </>
          )}
        </div>
      </motion.div>
    </AuthLayout>
  )
}

export default SignupPage
