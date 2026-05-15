import { useEffect, useState } from 'react'
import Fuse from 'fuse.js'

export function useCommandPalette(actions) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const fuse = new Fuse(actions, {
    keys: ['title', 'description'],
    threshold: 0.3,
  })

  const filteredActions = query ? fuse.search(query).map(result => result.item) : actions

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
        setQuery('')
        setSelectedIndex(0)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSelect = (action) => {
    action.action()
    setIsOpen(false)
    setQuery('')
    setSelectedIndex(0)
  }

  return {
    isOpen,
    setIsOpen,
    query,
    setQuery,
    selectedIndex,
    setSelectedIndex,
    filteredActions,
    handleSelect,
  }
}