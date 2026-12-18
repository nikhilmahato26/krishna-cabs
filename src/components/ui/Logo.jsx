import { Link } from 'react-router-dom'

/**
 * Krishna Cabs Logo Component.
 * Displays the custom logo image. Use variant="light" on dark backgrounds
 * to invert the dark logo for contrast.
 */
const Logo = ({ variant = 'dark', className = '', height = '' }) => {
  const isDark = variant === 'dark' // dark text on light background

  return (
    <Link
      to="/"
      aria-label="Krishna Cabs home"
      className={`inline-flex select-none items-center ${className}`}
    >
      <div
        className={`flex items-center justify-center transition-transform hover:scale-[1.02] ${
          height || (isDark ? 'h-14 lg:h-[68px]' : 'h-12 lg:h-14')
        }`}
      >
        <img
          src="/logo.png"
          alt="Krishna Cabs Logo"
          className={`h-full w-auto max-w-full object-contain ${!isDark ? 'brightness-0 invert' : ''}`}
        />
      </div>
    </Link>
  )
}

export default Logo
