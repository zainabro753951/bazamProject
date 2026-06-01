import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema } from '../../schemas/authSchema'
import { useAuth } from '../../hooks/useAuth'
import AuthLayout from '../../components/auth/AuthLayout'
import OTPInput from '../../components/auth/OTPInput'
import SocialLogin from '../../components/auth/SocialLogin'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const LoginPage = () => {
  const [loginMethod, setLoginMethod] = useState('password')
  const [otpSent, setOtpSent] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [timer, setTimer] = useState(30)
  const [canResend, setCanResend] = useState(false)

  const navigate = useNavigate()
  const { loginWithPassword, loginWithOtp, sendOtp, loading } = useAuth()

  const { register, handleSubmit, control, formState: { errors, isSubmitting }, setError, watch, setValue, clearErrors } = useForm({
    resolver: zodResolver(loginSchema)
  })

  const emailOrPhone = watch('emailOrPhone')
  const otpValue = watch('otp')

  // Timer countdown
  useEffect(() => {
    let interval
    if (otpSent && timer > 0) {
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
  }, [otpSent, timer])

  const handleSendOtp = async () => {
    if (!emailOrPhone) {
      setError('emailOrPhone', { message: 'Enter email or phone first' })
      return
    }
    const result = await sendOtp(emailOrPhone)
    if (result.success) {
      setOtpSent(true)
      setTimer(30)
      setCanResend(false)
      setValue('otp', '')
    }
  }

  const handleResendOtp = async () => {
    if (!canResend) return
    const result = await sendOtp(emailOrPhone)
    if (result.success) {
      setTimer(30)
      setCanResend(false)
      setValue('otp', '')
    }
  }

  const onSubmit = async (data) => {
    if (loginMethod === 'password') {
      const result = await loginWithPassword(data)
      if (result.success) {
        navigate('/dashboard')
      } else {
        setError('password', { message: result.error })
      }
    } else {
      if (!otpSent) {
        await handleSendOtp()
        return
      }
      const result = await loginWithOtp(data)
      if (result.success) {
        navigate('/dashboard')
      } else {
        setError('otp', { message: result.error })
      }
    }
  }

  const switchMethod = (method) => {
    setLoginMethod(method)
    setOtpSent(false)
    setValue('password', '')
    setValue('otp', '')
    clearErrors(['password', 'otp'])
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
              className="flex-1 py-2.5 text-center text-sm font-semibold rounded-lg bg-[#8B5E3C] text-white transition-all duration-200"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="flex-1 py-2.5 text-center text-sm font-semibold rounded-lg text-[#C4A882] hover:text-white transition-all duration-200"
            >
              Signup
            </Link>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email/Phone Field */}
            <div>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C4A882]/50" />
                <input
                  type="text"
                  placeholder="Email or phone number"
                  {...register('emailOrPhone')}
                  className={`
                    w-full bg-[#0a0503]/60 border rounded-xl pl-12 pr-4 py-3.5
                    text-white placeholder:text-[#C4A882]/40 text-base
                    focus:outline-none focus:ring-1 transition-all duration-200
                    ${errors.emailOrPhone 
                      ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
                      : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
                    }
                  `}
                />
              </div>
              {errors.emailOrPhone && (
                <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.emailOrPhone.message}
                </p>
              )}
            </div>

            {/* Login Method Toggle */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => switchMethod('password')}
                className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-all duration-200
                  ${loginMethod === 'password' 
                    ? 'bg-[#8B5E3C]/20 border-[#8B5E3C] text-white' 
                    : 'border-[#8B5E3C]/20 text-[#C4A882] hover:border-[#8B5E3C]/40'
                  }`}
              >
                Login with Password
              </button>
              <button
                type="button"
                onClick={() => switchMethod('otp')}
                className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-all duration-200
                  ${loginMethod === 'otp' 
                    ? 'bg-[#8B5E3C]/20 border-[#8B5E3C] text-white' 
                    : 'border-[#8B5E3C]/20 text-[#C4A882] hover:border-[#8B5E3C]/40'
                  }`}
              >
                Login with OTP
              </button>
            </div>

            {/* Password Field */}
            {loginMethod === 'password' && (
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
              </div>
            )}

            {/* OTP Section */}
            {loginMethod === 'otp' && (
              <div>
                {!otpSent ? (
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="button"
                    onClick={handleSendOtp}
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl border border-[#8B5E3C]/30 text-[#C4A882] font-medium
                               hover:bg-[#8B5E3C]/10 transition-colors duration-200 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      'Send OTP'
                    )}
                  </motion.button>
                ) : (
                  <div className="space-y-3">
                    <Controller
                      name="otp"
                      control={control}
                      render={({ field }) => (
                        <OTPInput
                          value={field.value || ''}
                          onChange={field.onChange}
                          name={field.name}
                          disabled={isLoading}
                          error={errors.otp}
                        />
                      )}
                    />
                    {errors.otp && (
                      <p className="text-red-400 text-xs text-center flex items-center justify-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.otp.message}
                      </p>
                    )}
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
                  </div>
                )}
              </div>
            )}

            {/* Submit Button */}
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
                  {loginMethod === 'otp' && !otpSent ? 'Sending...' : 'Please wait...'}
                </span>
              ) : (
                loginMethod === 'otp' && !otpSent ? 'Send OTP' : 'Login'
              )}
            </motion.button>
          </form>

          {/* Forgot Password */}
          <div className="text-center mt-4">
            <Link to="/forgot-password" className="text-[#8B5E3C] text-sm font-medium hover:underline">
              Forgot password?
            </Link>
          </div>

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

          {/* Signup Link */}
          <p className="text-center text-[#C4A882] text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#8B5E3C] font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </motion.div>
    </AuthLayout>
  )
}

export default LoginPage
