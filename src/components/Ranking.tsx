import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import type { Ranking as RespostaRanking } from '../types/ibge'
import { Painel } from './Painel'
import { EstadoConsulta } from './EstadoConsulta'

const decadas = [1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000]
const campo = 'w-full rounded border border-zinc-700 bg-zinc-950 px-3 py-2 focus:outline-2 focus:outline-red-500'

export function Ranking() {
  const [decada, setDecada] = useState('1990')
  const [sexo, setSexo] = useState('F')
  const url = `https://servicodados.ibge.gov.br/api/v2/censos/nomes/ranking?decada=${decada}${sexo ? `&sexo=${sexo}` : ''}`
  const { dados, erro, carregando, tentarNovamente } = useFetch<RespostaRanking[]>(url)
  const itens = dados?.[0]?.res ?? []

  return <div className="space-y-6">
    <Painel titulo="Ranking de nomes">
      <p className="mb-4 text-sm text-zinc-400">Veja os nomes mais frequentes de acordo com a década e o sexo.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm">Década<select className={campo} value={decada} onChange={(e) => setDecada(e.target.value)}>{decadas.map((d) => <option key={d} value={d}>{d}</option>)}</select></label>
        <label className="space-y-1 text-sm">Sexo<select className={campo} value={sexo} onChange={(e) => setSexo(e.target.value)}><option value="">Todos</option><option value="F">Feminino</option><option value="M">Masculino</option></select></label>
      </div>
    </Painel>
    <Painel titulo="Nomes mais frequentes">
      <EstadoConsulta carregando={carregando} erro={erro} vazio={!!dados && !itens.length} tentarNovamente={tentarNovamente} />
      {itens.length > 0 && <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-950 text-zinc-300"><tr><th className="p-3">Posição</th><th className="p-3">Nome</th><th className="p-3 text-right">Frequência</th></tr></thead>
          <tbody>{itens.map((item) => <tr key={item.nome} className="border-b border-zinc-800"><td className="p-3 font-semibold text-red-400">{item.ranking}º</td><td className="p-3">{item.nome}</td><td className="p-3 text-right">{item.frequencia.toLocaleString('pt-BR')}</td></tr>)}</tbody>
        </table>
      </div>}
    </Painel>
  </div>
}
