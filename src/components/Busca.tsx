import { useState, type FormEvent } from 'react'
import { useFetch } from '../hooks/useFetch'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Nome } from '../types/ibge'
import { Painel } from './Painel'
import { Grafico } from './Grafico'
import { EstadoConsulta } from './EstadoConsulta'

const API = 'https://servicodados.ibge.gov.br/api/v2/censos/nomes'
const campo = 'w-full rounded border border-zinc-700 bg-zinc-950 px-3 py-2 text-white focus:outline-2 focus:outline-red-500'

export function Busca() {
  const [nome1, setNome1] = useState('')
  const [nome2, setNome2] = useState('')
  const [nome3, setNome3] = useState('')
  const [consulta, setConsulta] = useState<string[]>([])
  const [favoritos, setFavoritos] = useLocalStorage<string[]>('nomes-favoritos', [])
  const url = consulta.length ? `${API}/${consulta.map(encodeURIComponent).join('|')}` : null
  const { dados, erro, carregando, tentarNovamente } = useFetch<Nome[]>(url)
  const resultados = (dados ?? []).filter((n) => n.res.length > 0)
  const ausentes = consulta.filter((nome) => !resultados.some((n) => n.nome.toUpperCase() === nome))

  function normalizar(nome: string) {
    return nome.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
  }

  function buscar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const nomes = [...new Set([nome1, nome2, nome3].map(normalizar).filter(Boolean))]
    if (!nomes.length) return
    if (nomes.join('|') === consulta.join('|')) tentarNovamente()
    else setConsulta(nomes)
  }

  function favoritar(nome: string) {
    setFavoritos((lista) => lista.includes(nome) ? lista.filter((n) => n !== nome) : [...lista, nome])
  }

  function abrirFavorito(nome: string) {
    setNome1(nome)
    setNome2('')
    setNome3('')
    if (consulta.length === 1 && consulta[0] === nome) tentarNovamente()
    else setConsulta([nome])
  }

  return (
    <div className="space-y-6">
      <Painel titulo="Buscar nomes">
        <p className="mb-4 text-sm text-zinc-400">Digite um nome ou compare até três nomes por década.</p>
        <form onSubmit={buscar} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="space-y-1 text-sm">Nome 1<input className={campo} value={nome1} onChange={(e) => setNome1(e.target.value)} placeholder="Ex: Ana" required pattern="[\p{L} ]+" maxLength={60} /></label>
            <label className="space-y-1 text-sm">Nome 2 (opcional)<input className={campo} value={nome2} onChange={(e) => setNome2(e.target.value)} placeholder="Ex: João" pattern="[\p{L} ]+" maxLength={60} /></label>
            <label className="space-y-1 text-sm">Nome 3 (opcional)<input className={campo} value={nome3} onChange={(e) => setNome3(e.target.value)} placeholder="Ex: Maria" pattern="[\p{L} ]+" maxLength={60} /></label>
          </div>
          <button type="submit" disabled={!nome1.trim()} className="rounded bg-red-700 px-5 py-2 font-medium hover:bg-red-600 disabled:opacity-50">Buscar</button>
        </form>
      </Painel>
      <Painel titulo="Resultado da busca">
        {!url && <p className="text-zinc-400">Faça uma busca para visualizar as frequências.</p>}
        <EstadoConsulta carregando={carregando} erro={erro} vazio={!!url && !!dados && !resultados.length} tentarNovamente={tentarNovamente} />
        {resultados.length > 0 && <div className="space-y-5">
          {ausentes.length > 0 && <p className="text-zinc-400">Sem resultado para: {ausentes.join(', ')}.</p>}
          <div className="grid gap-3 sm:grid-cols-3">
            {resultados.map((n) => <div key={n.nome} className="border border-zinc-700 bg-zinc-950 p-4">
              <h3 className="font-bold text-red-400">{n.nome}</h3>
              <p className="mt-1 text-xl font-semibold">{n.res.reduce((s, r) => s + r.frequencia, 0).toLocaleString('pt-BR')}</p>
              <p className="text-xs text-zinc-400">Total nas décadas informadas</p>
              <button onClick={() => favoritar(n.nome)} className="mt-3 rounded bg-zinc-800 px-3 py-2 text-sm hover:bg-zinc-700">{favoritos.includes(n.nome) ? 'Remover dos favoritos' : 'Favoritar'}</button>
            </div>)}
          </div>
          <Grafico nomes={resultados} />
        </div>}
      </Painel>
      <Painel titulo="Favoritos">
        {!favoritos.length && <p className="text-zinc-400">Nenhum nome favoritado.</p>}
        <div className="space-y-2">
          {favoritos.map((nome) => <div key={nome} className="flex items-center justify-between gap-3 bg-zinc-950 p-3">
            <button onClick={() => abrirFavorito(nome)} className="font-medium hover:text-red-400">{nome}</button>
            <button onClick={() => favoritar(nome)} aria-label={`Remover ${nome} dos favoritos`} className="rounded bg-zinc-800 px-3 py-1 text-sm hover:bg-red-700">Remover</button>
          </div>)}
        </div>
      </Painel>
    </div>
  )
}
