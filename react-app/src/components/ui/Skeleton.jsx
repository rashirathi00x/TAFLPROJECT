import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function Skeleton({ className, ...props }) {
  return (
    <motion.div
      className={cn('animate-pulse rounded-md bg-muted', className)}
      animate={{
        background: [
          'hsl(var(--muted))',
          'hsl(var(--muted) / 0.5)',
          'hsl(var(--muted))',
        ],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      {...props}
    />
  )
}