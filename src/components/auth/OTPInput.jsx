import { useRef, useEffect } from 'react'

const OTPInput = ({ value = '', onChange, name, disabled, error }) => {
  const inputRefs = useRef([])
  const otpArray = value.split('').concat(Array(6 - value.length).fill(''))

  const handleChange = (index, e) => {
    const val = e.target.value
    if (!/^\d*$/.test(val)) return

    const digit = val.slice(-1)
    const newOtp = otpArray.map((c, i) => i === index ? digit : c).join('')
    onChange(newOtp)

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpArray[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted) {
      onChange(pasted)
      const focusIndex = Math.min(pasted.length, 5)
      setTimeout(() => inputRefs.current[focusIndex]?.focus(), 0)
    }
  }

  useEffect(() => {
    if (value.length === 0) {
      inputRefs.current[0]?.focus()
    }
  }, [])

  return (
    <div className="flex justify-center gap-2 sm:gap-3">
      {otpArray.map((digit, index) => (
        <input
          key={index}
          ref={el => inputRefs.current[index] = el}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          name={name}
          disabled={disabled}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className={`
            w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold
            bg-[#0a0503]/60 border rounded-xl text-white
            focus:outline-none focus:ring-1 transition-all duration-200
            ${error 
              ? 'border-red-400 focus:border-red-400 focus:ring-red-400' 
              : 'border-[#8B5E3C]/20 focus:border-[#8B5E3C] focus:ring-[#8B5E3C]'
            }
          `}
        />
      ))}
    </div>
  )
}

export default OTPInput
