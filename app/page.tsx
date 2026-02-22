'use client'

import { motion } from 'framer-motion'
import { CreditCard, Gavel, CheckSquare, FileText } from 'lucide-react'
import { FloatingCard, PortalCard } from '@/components/FloatingCard'
import DarkModeToggle from '@/components/DarkModeToggle'

export default function HeroSection() {
  return (
    <main className="min-h-screen flex items-center justify-center overflow-hidden relative px-6 py-16 bg-[var(--bg)] transition-colors duration-300">
      <DarkModeToggle />

      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Top right blob */}
        <div
          className="blob absolute top-[-60px] right-[-60px] w-[300px] h-[180px] rounded-full opacity-70"
          style={{ transform: 'rotate(-15deg)' }}
        />
        {/* Left middle blob */}
        <div
          className="blob absolute top-[35%] left-[-80px] w-[220px] h-[120px] rounded-full opacity-60"
          style={{ transform: 'rotate(8deg)' }}
        />
        {/* Bottom right blob */}
        <div
          className="blob absolute bottom-[10%] right-[5%] w-[260px] h-[140px] rounded-full opacity-50"
          style={{ transform: 'rotate(-5deg)' }}
        />
        {/* Top center blob */}
        <div
          className="blob absolute top-[8%] right-[30%] w-[180px] h-[100px] rounded-full opacity-40"
          style={{ transform: 'rotate(20deg)' }}
        />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-6 items-center">

        {/* LEFT: Text content */}
        <div className="flex flex-col gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-5xl md:text-6xl leading-[1.08] font-sans"
            style={{ color: 'var(--text-primary)' }}
          >
            A single platform to{' '}
            <strong className="font-extrabold">manage</strong> every part of
            your <strong className="font-extrabold">legal work</strong>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="text-base md:text-lg leading-relaxed max-w-sm"
            style={{ color: 'var(--text-sub)' }}
          >
            Track matters, coordinate schedules, manage clients, centralize
            documents, and handle communication – all in one system.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mt-2"
          >
            <button className="px-7 py-3.5 rounded-full bg-blue-600 text-white font-semibold text-base hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-200 dark:shadow-blue-900/40">
              Get Started Free
            </button>
            <button
              className="px-7 py-3.5 rounded-full font-semibold text-base border-2 hover:scale-105 active:scale-95 transition-all duration-200"
              style={{
                borderColor: 'var(--text-sub)',
                color: 'var(--text-sub)',
              }}
            >
              See Demo
            </button>
          </motion.div>
        </div>

        {/* RIGHT: Floating cards */}
        <div className="hidden lg:block relative h-[460px]">

          {/* Billing — top right, tilted right */}
          <div className="absolute top-[20px] right-[30px] animate-float">
            <FloatingCard
              color="blue"
              rotation={-12}
              icon={CreditCard}
              label="Billing"
              delay={0.1}
            />
          </div>

          {/* Matters — middle left, tilted left */}
          <div className="absolute top-[140px] left-[0px] animate-float-alt">
            <FloatingCard
              color="orange"
              rotation={10}
              icon={Gavel}
              label="Matters"
              delay={0.2}
            />
          </div>

          {/* Portal card — middle right */}
          <div className="absolute top-[160px] right-[10px] animate-float-slow">
            <PortalCard delay={0.3} />
          </div>

          {/* Tasks — bottom center */}
          <div className="absolute bottom-[60px] left-[60px] animate-float">
            <FloatingCard
              color="dark"
              rotation={-5}
              icon={CheckSquare}
              label="Tasks"
              delay={0.4}
            />
          </div>

          {/* Documents — bottom right, tilted */}
          <div className="absolute bottom-[10px] right-[0px] animate-float-alt">
            <FloatingCard
              color="dark"
              rotation={-15}
              icon={FileText}
              label="Documents"
              delay={0.5}
              className="!bg-[#2a2240] dark:!bg-[#1a1430]"
            />
          </div>
        </div>

        {/* Mobile: simplified pill grid */}
        <div className="flex lg:hidden flex-wrap gap-3 justify-center">
          {[
            { color: 'blue' as const, icon: CreditCard, label: 'Billing' },
            { color: 'orange' as const, icon: Gavel, label: 'Matters' },
            { color: 'dark' as const, icon: CheckSquare, label: 'Tasks' },
            { color: 'dark' as const, icon: FileText, label: 'Documents' },
          ].map(({ color, icon, label }, i) => (
            <FloatingCard
              key={label}
              color={color}
              rotation={0}
              icon={icon}
              label={label}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
