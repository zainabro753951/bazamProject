import ParticleOverlay from './ParticleOverlay'

const AuthLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full bg-[#0a0503] flex items-center justify-center px-4 overflow-hidden">
      <ParticleOverlay />
      <div className="relative z-10 w-full max-w-md">
        {children}
      </div>
    </div>
  )
}

export default AuthLayout
