'use client'

import { useEffect, useState } from 'react'
import { HeaderView } from './HeaderView'
import { createPortal } from 'react-dom'

export function Header() {
  const [externalElement, setExternalElement] = useState<HTMLElement | null>(null)
  return (
    <header>
      <h2 className="text-3xl text-blue-600 font-semibold italic">App Header</h2>
    </header>
  )
}
