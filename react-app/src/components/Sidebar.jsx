import { motion } from 'framer-motion'
import { X, Home, FileText, Search, BarChart3, Edit, Palette, Settings } from 'lucide-react'
import { cn } from '../utils/cn'

const navItems = [
  { icon: Home, label: 'Dashboard', href: '/', emoji: '🏠' },
  { icon: FileText, label: 'CNF Converter', href: '/cnf', emoji: '📝' },
  { icon: Search, label: 'CYK Parser', href: '/cyk', emoji: '🔍' },
  { icon: BarChart3, label: 'Grammar Stats', href: '/stats', emoji: '📊' },
  { icon: Edit, label: 'Editor', href: '/editor', emoji: '✏️' },
  { icon: Palette, label: 'Visualizer', href: '/visualizer', emoji: '🎨' },
  { icon: Settings, label: 'Settings', href: '/settings', emoji: '⚙️' },
]

export function Sidebar({ isOpen, setIsOpen }) {
  return (
    <>
      <motion.aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 glass transform lg:translate-x-0 lg:static lg:inset-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        initial={false}
        animate={{ x: isOpen ? 0 : -256 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      >
        <div className="flex items-center justify-between p-6">
          <h1 className="text-xl font-bold flex items-center space-x-2">
            <span className="text-2xl">⚙️</span>
            <span>CompileKit</span>
          </h1>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 rounded-md hover:bg-accent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="px-4 space-y-2">
          {navItems.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-accent transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-lg">{item.emoji}</span>
              <span>{item.label}</span>
            </motion.a>
          ))}
        </nav>
      </motion.aside>

      {isOpen && (
        <motion.div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}