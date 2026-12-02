'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { Button } from '@fof-fortaleza/event-ds'

import { SidebarNav } from './sidebar-nav'

/** Navegação em gaveta abaixo de lg. O <dialog> nativo cuida do foco e do Escape. */
export function MobileNav() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    dialogRef.current?.close()
  }, [pathname])

  const close = () => dialogRef.current?.close()

  return (
    <>
      <Button
        variant="ghost"
        className="-ml-2 px-3 lg:hidden"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        Menu
      </Button>
      <dialog
        ref={dialogRef}
        aria-label="Navegação da documentação"
        className="m-0 h-dvh max-h-none w-80 max-w-[85vw] border-0 border-r border-border-default bg-bg-default p-0 text-text-primary backdrop:bg-bg-inverse/50"
        onClick={(event) => {
          if (event.target === dialogRef.current) close()
        }}
      >
        <div className="flex h-topbar items-center justify-between border-b border-border-default px-4">
          <span className="text-h3">Event DS</span>
          <Button variant="ghost" className="px-3" onClick={close}>
            Fechar
          </Button>
        </div>
        <div className="px-4 py-6">
          <SidebarNav onNavigate={close} />
        </div>
      </dialog>
    </>
  )
}
