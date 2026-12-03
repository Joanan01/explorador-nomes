import type { ReactNode } from 'react'

export function Painel({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="border border-zinc-800 bg-zinc-900 p-5 sm:p-6">
      <h2 className="mb-4 border-l-4 border-red-600 pl-3 text-xl font-bold text-white">{titulo}</h2>
      {children}
    </section>
  )
}
