import type { Nome } from '../types/ibge'

const decadas = ['1930[', '[1930,1940[', '[1940,1950[', '[1950,1960[', '[1960,1970[', '[1970,1980[', '[1980,1990[', '[1990,2000[', '[2000,2010[']
const rotulos = ['<1930', '1930', '1940', '1950', '1960', '1970', '1980', '1990', '2000']
const cores = ['bg-red-500', 'bg-blue-500', 'bg-emerald-500']

export function Grafico({ nomes }: { nomes: Nome[] }) {
  // Todas as barras usam a mesma escala para comparar os nomes.
  const maior = Math.max(1, ...nomes.flatMap((n) => n.res.map((r) => r.frequencia)))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-4 text-sm">
        {nomes.map((n, i) => (
          <div key={n.nome} className="flex items-center gap-2">
            <span className={`size-3 ${cores[i]}`} /> {n.nome}
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[650px]">
          <p className="mb-2 text-xs text-zinc-400">Maior frequência: {maior.toLocaleString('pt-BR')}</p>
          <div className="grid grid-cols-9 gap-2">
            {decadas.map((decada, d) => (
              <div key={decada}>
                <div className="flex h-52 items-end justify-center gap-1 border-b border-zinc-600 bg-zinc-950/50 px-1">
                  {nomes.map((n, i) => {
                    const valor = n.res.find((r) => r.periodo === decada)?.frequencia
                    return <div key={n.nome} className={`w-full max-w-8 ${cores[i]}`} style={{ height: `${(valor ?? 0) / maior * 100}%` }} title={`${n.nome}: ${valor === undefined ? 'sem dado' : valor.toLocaleString('pt-BR')}`} />
                  })}
                </div>
                <p className="mt-2 text-center text-xs text-zinc-400">{rotulos[d]}</p>
              </div>
            ))}
          </div>
          <table className="mt-4 w-full text-center text-xs text-zinc-300">
            <caption className="mb-2 text-left text-zinc-400">Frequência por década</caption>
            <thead><tr><th className="text-left">Nome</th>{rotulos.map((r) => <th key={r}>{r}</th>)}</tr></thead>
            <tbody>{nomes.map((n) => <tr key={n.nome} className="border-t border-zinc-800"><th className="py-2 text-left">{n.nome}</th>{decadas.map((d) => <td key={d}>{n.res.find((r) => r.periodo === d)?.frequencia.toLocaleString('pt-BR') ?? '—'}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-zinc-400">— significa que o IBGE não informou a frequência naquele período.</p>
    </div>
  )
}
