"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import Link from "next/link"

interface ShinyButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  type?: "button" | "submit" | "reset"
  className?: string
  filled?: boolean
  disabled?: boolean
}

const ANIM_DURATION = 3 // seconds — must match --duration in CSS

export function ShinyButton({
  children,
  href,
  onClick,
  type = "button",
  className = "",
  filled = false,
  disabled = false,
}: ShinyButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const el = anchorRef.current ?? buttonRef.current
    if (!el) return
    // Align animation phase to page-load timeline so all buttons stay in sync
    const phase = -(performance.now() / 1000 % ANIM_DURATION)
    el.style.setProperty("--shiny-phase", `${phase}s`)
  }, [])

  const cls = ["shiny-cta", filled && "shiny-cta-filled", className]
    .filter(Boolean)
    .join(" ")

  if (href) {
    return (
      <Link ref={anchorRef} href={href} className={cls} onClick={onClick}>
        <span>{children}</span>
      </Link>
    )
  }

  return (
    <button ref={buttonRef} type={type} onClick={onClick} disabled={disabled} className={cls}>
      <span>{children}</span>
    </button>
  )
}
