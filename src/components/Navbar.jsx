import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const editorialRoles = [
  { label: 'Editor-in-Chief',  path: '/editorial-board?role=editor-in-chief' },
  { label: 'Associate Editor', path: '/editorial-board?role=associate-editor' },
  { label: 'Managing Editor',  path: '/editorial-board?role=managing-editor' },
]

const navLinks = [
  { label: 'Home',            path: '/' },
  { label: 'Aim & Scope',     path: '/aim-scope' },
  { label: 'Editorial Board', path: '/editorial-board', children: editorialRoles },
  { label: 'Submit Paper',    path: '/submit' },
  { label: 'Contact',         path: '/contact' },
]

export default function Navbar() {
  const [scrolled,         setScrolled]         = useState(false)
  const [mobileOpen,       setMobileOpen]       = useState(false)
  const [boardOpen,        setBoardOpen]        = useState(false)
  const [mobileBoardOpen,  setMobileBoardOpen]  = useState(false)
  const dropdownRef = useRef(null)
  const { theme, toggle } = useTheme()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setBoardOpen(false)
    setMobileBoardOpen(false)
  }, [location])

  useEffect(() => {
    const onOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setBoardOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  return (
    <nav
      id="main-navbar"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: scrolled ? 'var(--glass-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px) saturate(1.4)' : 'none',
        borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
        transition: 'background 0.3s ease, border-color 0.3s ease',
        padding: scrolled ? '10px 0' : '18px 0',
      }}
    >
      <div className="container-xl flex items-center justify-between">

        {/* Logo */}
        <Link to="/" id="navbar-logo" className="flex items-center gap-3 group" style={{ textDecoration: 'none' }}>
          <img
            src={theme === 'dark' ? '/logo-dark.png' : '/logo-light.png'}
            alt="ASETR — Advances in Science, Engineering and Technology Research"
            style={{ height: 42, width: 'auto', objectFit: 'contain', transition: 'opacity 0.2s ease' }}
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map(link => {
            if (link.children) {
              const isActive = location.pathname === link.path
              return (
                <div
                  key={link.path}
                  ref={dropdownRef}
                  style={{ position: 'relative' }}
                  onMouseEnter={() => setBoardOpen(true)}
                  onMouseLeave={() => setBoardOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      to={link.path}
                      id="nav-editorial-board"
                      className={`nav-link${isActive ? ' active' : ''}`}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Editorial Board menu"
                      aria-expanded={boardOpen}
                      onClick={() => setBoardOpen(o => !o)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer', padding: 2,
                        color: isActive ? 'var(--text)' : 'var(--muted)',
                        display: 'flex', alignItems: 'center',
                      }}
                    >
                      <ChevronDown
                        size={14}
                        style={{
                          transform: boardOpen ? 'rotate(180deg)' : 'none',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>
                  </div>

                  {boardOpen && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        paddingTop: 10,
                        minWidth: 200,
                        zIndex: 60,
                      }}
                    >
                      <div
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border-soft)',
                          backdropFilter: 'blur(14px) saturate(1.4)',
                          WebkitBackdropFilter: 'blur(14px) saturate(1.4)',
                          boxShadow: 'var(--shadow-glass)',
                          borderRadius: 8,
                          padding: 6,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 2,
                        }}
                      >
                        {link.children.map(item => (
                          <Link
                            key={item.label}
                            to={item.path}
                            onClick={() => setBoardOpen(false)}
                            style={{
                              fontSize: 13,
                              fontWeight: 500,
                              color: 'var(--muted)',
                              textDecoration: 'none',
                              padding: '8px 12px',
                              borderRadius: 6,
                              transition: 'background 0.15s ease, color 0.15s ease',
                              whiteSpace: 'nowrap',
                            }}
                            onMouseEnter={e => {
                              e.currentTarget.style.background = 'var(--elevated)'
                              e.currentTarget.style.color = 'var(--text)'
                            }}
                            onMouseLeave={e => {
                              e.currentTarget.style.background = 'transparent'
                              e.currentTarget.style.color = 'var(--muted)'
                            }}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link
                key={link.path}
                to={link.path}
                id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={`nav-link${location.pathname === link.path ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggle}
            className="theme-toggle"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link to="/submit" id="nav-submit-cta" className="btn-primary" style={{ padding: '8px 20px', fontSize: 12 }}>
            Submit Paper
          </Link>
        </div>

        {/* Mobile row */}
        <div className="lg:hidden flex items-center gap-2">
          <button onClick={toggle} className="theme-toggle" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle mobile menu"
            style={{ padding: 8, color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        style={{
          maxHeight: mobileOpen ? 520 : 0,
          opacity:   mobileOpen ? 1 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.3s ease, opacity 0.25s ease',
          background: 'var(--surface)',
          borderTop: '1px solid var(--border-soft)',
        }}
        className="lg:hidden"
      >
        <div className="container-xl py-4 flex flex-col gap-3">
          {navLinks.map(link => {
            if (link.children) {
              return (
                <div key={link.path} className="flex flex-col">
                  <div className="flex items-center justify-between">
                    <Link
                      to={link.path}
                      style={{
                        fontSize: 14, fontWeight: 500, textDecoration: 'none',
                        color: location.pathname === link.path ? 'var(--accent)' : 'var(--muted)',
                        padding: '4px 0',
                      }}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Editorial Board submenu"
                      onClick={() => setMobileBoardOpen(o => !o)}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        padding: 4, color: 'var(--muted)', display: 'flex', alignItems: 'center',
                      }}
                    >
                      <ChevronDown
                        size={16}
                        style={{ transform: mobileBoardOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
                      />
                    </button>
                  </div>
                  {mobileBoardOpen && (
                    <div className="flex flex-col gap-2 pl-4 mt-1" style={{ borderLeft: '2px solid var(--border-soft)' }}>
                      {link.children.map(item => (
                        <Link
                          key={item.label}
                          to={item.path}
                          style={{
                            fontSize: 13, fontWeight: 500, textDecoration: 'none',
                            color: 'var(--muted)', padding: '3px 0',
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  fontSize: 14, fontWeight: 500, textDecoration: 'none',
                  color: location.pathname === link.path ? 'var(--accent)' : 'var(--muted)',
                  padding: '4px 0',
                }}
              >
                {link.label}
              </Link>
            )
          })}
          <Link to="/submit" className="btn-primary mt-2" style={{ justifyContent: 'center' }}>
            Submit Paper
          </Link>
        </div>
      </div>
    </nav>
  )
}
