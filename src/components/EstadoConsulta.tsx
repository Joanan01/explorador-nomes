type Props = {
  carregando: boolean
  erro: string | null
  vazio: boolean
  tentarNovamente: () => void
}

export function EstadoConsulta({ carregando, erro, vazio, tentarNovamente }: Props) {
  if (carregando) return (
    <div role="status" className="space-y-3">
      <p className="text-zinc-400">Carregando...</p>
      <div className="h-40 animate-pulse rounded bg-zinc-800" />
      <div className="h-5 w-1/2 animate-pulse rounded bg-zinc-800" />
    </div>
  )
  if (erro) return (
    <div role="alert" className="space-y-3">
      <p className="text-red-400">Não foi possível consultar o IBGE: {erro}</p>
      <button onClick={tentarNovamente} className="rounded bg-red-700 px-4 py-2 hover:bg-red-600">Tentar de novo</button>
    </div>
  )
  if (vazio) return <p role="status" className="text-zinc-400">Nenhum resultado encontrado. Tente outra consulta.</p>
  return null
}
