import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sidebar } from '../components/Sidebar'
import { Navbar } from '../components/Navbar'
import { CommandPalette } from '../components/CommandPalette'
import { ToastContainer } from '../components/ui/Toast'
import { useCommandPalette } from '../hooks/useCommandPalette'
import useThemeStore from '../stores/themeStore'

export function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const { theme } = useThemeStore()

  const actions = [
    { title: 'Dashboard', description: 'Go to dashboard', action: () => console.log('Dashboard') },
    { title: 'CNF Converter', description: 'Convert grammar to CNF', action: () => console.log('CNF') },
    { title: 'CYK Parser', description: 'Parse with CYK algorithm', action: () => console.log('CYK') },
    { title: 'Settings', description: 'Open settings', action: () => console.log('Settings') },
  ]

  const { isOpen: commandOpen, setIsOpen: setCommandOpen, ...commandProps } = useCommandPalette(actions)

  const addToast = (message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} addToast={addToast} />
      
      <motion.main
        className="lg:pl-64 pt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="p-6">
          <AnimatePresence mode="wait">
            {children}
          </AnimatePresence>
        </div>
      </motion.main>

      <CommandPalette isOpen={commandOpen} setIsOpen={setCommandOpen} {...commandProps} />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  )
}