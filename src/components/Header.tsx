import { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { Link, useLocation } from 'react-router-dom'
import HeaderSocial from './HeaderSocials'
import Logo from './Logo'
import { links } from '../data/menu'

const Header = () => {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <header className="z-50 fixed top-3 left-1/2 -translate-x-1/2 max-w-5xl w-full bg-transparent border border-dark-hover text-light rounded-md shadow-lg backdrop-blur-lg">
      <div className="absolute inset-0 bg-linear-to-r from-dark via-transparent to-dark backdrop-blur-lg rounded-md pointer-events-none" />

      <div className="px-6 py-2 flex items-center justify-start md:justify-center relative">
        <Logo />
        <HeaderSocial />

        <nav className="hidden md:flex gap-8 text-xl font-semibold">
          {links.map(({ href, label }) => {
            const isActive = pathname === href
            return (
              <Link
                key={href}
                to={href}
                onClick={handleLinkClick}
                className={`relative px-3 py-2 rounded-xl text-sm uppercase font-medium transition-all duration-300 focus:outline-none border border-dark-hover ${
                  isActive
                    ? 'bg-accent text-light pointer-events-none'
                    : 'text-light hover:bg-dark-hover hover:text-white'
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        <div className="relative justify-start md:hidden">
          <button aria-label="Toggle Menu" onClick={() => setIsOpen(!isOpen)} className="text-light text-3xl p-2">
            {isOpen ? <HiX /> : <HiMenu />}
          </button>

          {isOpen && (
            <div className="absolute left-0 mt-4 w-44 bg-dark/80 border border-dark-hover rounded-lg shadow-lg flex flex-col gap-2 p-3 z-1000 backdrop-blur-md">
              {links.map(({ href, label }) => {
                const isActive = pathname === href
                return (
                  <Link
                    key={href}
                    to={href}
                    onClick={handleLinkClick}
                    className={`px-3 py-2 rounded-md font-medium transition-colors ${
                      isActive
                        ? 'bg-accent text-white pointer-events-none'
                        : 'text-light hover:bg-dark-hover hover:text-white'
                    }`}
                  >
                    {label}
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
