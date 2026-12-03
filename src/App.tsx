import { useState } from 'react'
import { Busca } from './components/Busca'
import { Ranking } from './components/Ranking'

export default function App() {
  const [tela, setTela] = useState<'busca' | 'ranking'>('busca')
  const botao = 'rounded px-4 py-2 text-sm font-medium '

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-8 text-zinc-100">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="border border-zinc-800 bg-zinc-900 p-6 sm:p-8">
          <h1 className="font-mono text-2xl font-bold sm:text-4xl">Explorador de <span className="text-red-500">Nomes</span></h1>
          <p className="mt-2 text-sm text-zinc-400">Consulte a popularidade dos nomes no Brasil - IBGE / Censo 2010</p>
          <nav className="mt-5 flex flex-wrap gap-2" aria-label="Telas">
            <button aria-pressed={tela === 'busca'} onClick={() => setTela('busca')} className={botao + (tela === 'busca' ? 'bg-red-700' : 'bg-zinc-800 hover:bg-zinc-700')}>Buscar nomes</button>
            <button aria-pressed={tela === 'ranking'} onClick={() => setTela('ranking')} className={botao + (tela === 'ranking' ? 'bg-red-700' : 'bg-zinc-800 hover:bg-zinc-700')}>Ranking</button>
          </nav>
        </header>
        <main>{tela === 'busca' ? <Busca /> : <Ranking />}</main>
        <footer className="border-t border-zinc-800 pt-4 text-center text-sm text-zinc-500">Atividade 3 - Tecnologias para interfaces de aplicações web | Dados: IBGE</footer>
      </div>
    </div>
  )
}
