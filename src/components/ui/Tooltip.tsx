'use client'

import * as React from 'react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface TooltipProps {
  children: React.ReactNode
  content: React.ReactNode
  disabled?: boolean
  className?: string
  side?: 'top' | 'bottom' | 'left' | 'right'
  align?: 'start' | 'center' | 'end'
}

export function Tooltip({
  children,
  content,
  disabled = false,
  className,
  side = 'top',
  align = 'center',
}: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  if (disabled) {
    return <>{children}</>
  }

  const sideClasses = {
    top: 'bottom-full mb-2',
    bottom: 'top-full mt-2',
    left: 'right-full mr-2',
    right: 'left-full ml-2',
  }

  const alignClasses = {
    start: side === 'top' || side === 'bottom' ? 'left-0' : 'top-0',
    center: side === 'top' || side === 'bottom' ? 'left-1/2 -translate-x-1/2' : 'top-1/2 -translate-y-1/2',
    end: side === 'top' || side === 'bottom' ? 'right-0' : 'bottom-0',
  }

  const arrowClasses = {
    top: 'top-full left-1/2 -translate-x-1/2 border-t-neutral-900 border-t-[6px] border-x-[6px] border-x-transparent',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-neutral-900 border-b-[6px] border-x-[6px] border-x-transparent',
    left: 'left-full top-1/2 -translate-y-1/2 border-l-neutral-900 border-l-[6px] border-y-[6px] border-y-transparent',
    right: 'right-full top-1/2 -translate-y-1/2 border-r-neutral-900 border-r-[6px] border-y-[6px] border-y-transparent',
  }

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={cn(
            'absolute z-50 px-3 py-2 text-sm text-white bg-neutral-900 rounded-lg shadow-lg whitespace-nowrap',
            sideClasses[side],
            alignClasses[align],
            className
          )}
          role="tooltip"
        >
          {content}
          <div
            className={cn(
              'absolute w-0 h-0',
              arrowClasses[side]
            )}
          />
        </div>
      )}
    </div>
  )
}