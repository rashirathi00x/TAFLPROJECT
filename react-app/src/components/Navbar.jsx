import React from 'react'
import { motion } from 'framer-motion'
import { Menu, Search, Sun, Moon, Monitor, User } from 'lucide-react'
import { Button } from './ui/Button'
import { useTheme } from '../hooks/useTheme'

export function Navbar({ onMenuClick, addToast }) {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'
    setTheme(newTheme)
    addToast(`Switched to ${newTheme} theme`, 'success')
  }

  const themeIcon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 glass lg:left-64"
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    >
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={onMenuClick} className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search... (⌘K)"
              className="pl-10 pr-4 py-2 w-64 rounded-lg bg-background/50 border border-border focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {React.createElement(themeIcon, { className: 'h-5 w-5' })}
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </motion.nav>
  )
}