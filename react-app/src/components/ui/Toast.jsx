import { Transition } from '@headlessui/react'
import { Fragment, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircleIcon, ExclamationCircleIcon, XCircleIcon } from 'lucide-react'

const toastVariants = {
  success: { bg: 'bg-green-500', icon: CheckCircleIcon },
  error: { bg: 'bg-red-500', icon: XCircleIcon },
  warning: { bg: 'bg-yellow-500', icon: ExclamationCircleIcon },
}

export function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(true)
  const { bg, icon: Icon } = toastVariants[type]

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onClose, 300)
    }, duration)
    return () => clearTimeout(timer)
  }, [onClose, duration])

  return (
    <Transition
      show={isVisible}
      as={Fragment}
      enter="ease-out duration-300"
      enterFrom="opacity-0 translate-y-2"
      enterTo="opacity-100 translate-y-0"
      leave="ease-in duration-200"
      leaveFrom="opacity-100 translate-y-0"
      leaveTo="opacity-0 translate-y-2"
    >
      <motion.div
        className={`fixed bottom-4 right-4 z-50 flex items-center space-x-2 rounded-lg ${bg} px-4 py-2 text-white shadow-lg`}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
      >
        <Icon className="h-5 w-5" />
        <span>{message}</span>
      </motion.div>
    </Transition>
  )
}

export function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  )
}