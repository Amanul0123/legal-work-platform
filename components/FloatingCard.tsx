'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

type CardColor = 'blue' | 'orange' | 'dark' | 'lavender'

interface FloatingCardProps {
  color: CardColor
  rotation: number
  icon: LucideIcon
  label: string
  delay?: number
  className?: string
}

interface PortalCardProps {
  delay?: number
  className?: string
}

const colorMap: Record<CardColor, { bg: string; text: string; icon: string }> = {
  blue: {
    bg: 'bg-blue-600',
    text: 'text-white',
    icon: 'text-white',
  },
  orange: {
    bg: 'bg-orange-500',
    text: 'text-white',
    icon: 'text-white',
  },
  dark: {
    bg: 'bg-[#1e1e32]',
    text: 'text-white',
    icon: 'text-orange-400',
  },
  lavender: {
    bg: 'bg-[#c8c8f0]',
    text: 'text-[#2d2d4e]',
    icon: 'text-[#2d2d4e]',
  },
}

export function FloatingCard({
  color,
  rotation,
  icon: Icon,
  label,
  delay = 0,
  className = '',
}: FloatingCardProps) {
  const colors = colorMap[color]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ scale: 1.06, rotate: 0, transition: { duration: 0.25 } }}
      style={{ rotate: rotation }}
      className={`
        flex items-center gap-3 px-6 py-4 rounded-full shadow-xl cursor-pointer
        select-none w-max
        ${colors.bg} ${colors.text}
        ${className}
      `}
    >
      <Icon className={`w-6 h-6 ${colors.icon} flex-shrink-0`} strokeWidth={2} />
      <span className="text-xl font-bold tracking-tight whitespace-nowrap">{label}</span>
    </motion.div>
  )
}

export function PortalCard({ delay = 0, className = '' }: PortalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ scale: 1.04, transition: { duration: 0.25 } }}
      style={{ rotate: -6 }}
      className={`
        flex items-center gap-4 px-5 py-4 rounded-3xl shadow-xl cursor-pointer
        bg-[#d0d0f0] dark:bg-[#2a2a4a] w-max
        ${className}
      `}
    >
      {/* Orange accent bar */}
      <div className="w-1 h-12 bg-orange-400 rounded-full flex-shrink-0" />

      {/* Avatar */}
      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 overflow-hidden">
        <span>👨🏾</span>
      </div>

      {/* Text content */}
      <div className="flex flex-col min-w-0">
        <span className="font-bold text-[#2d2d4e] dark:text-white text-sm leading-tight">
          John Doe - Portal
        </span>
        <span className="text-[#5a5a8a] dark:text-[#9090b8] text-xs leading-snug mt-0.5">
          Hey! Could you please review a<br />document for me?
        </span>
        <span className="text-[#9090b8] text-[10px] mt-1 flex items-center gap-1">
          <span className="text-blue-500 font-medium">MAT-2233</span> · 2 h ago
        </span>
      </div>
    </motion.div>
  )
}
