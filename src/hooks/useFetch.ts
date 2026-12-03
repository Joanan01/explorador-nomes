import { useEffect, useState } from 'react'

type Resposta<T> = {
  url: string | null
  tentativa: number
  dados: T | null
  erro: string | null
}

export function useFetch<T>(url: string | null) {
  const [tentativa, setTentativa] = useState(0)
  const [resposta, setResposta] = useState<Resposta<T>>({
    url: null, tentativa: 0, dados: null, erro: null
  })

  useEffect(() => {
    if (!url) return
    const controle = new AbortController()

    fetch(url, { signal: controle.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`Erro HTTP ${r.status}`)
        return r.json() as Promise<T>
      })
      .then((dados) => {
        if (!controle.signal.aborted) {
          setResposta({ url, tentativa, dados, erro: null })
        }
      })
      .catch((e: Error) => {
        if (!controle.signal.aborted) {
          setResposta({ url, tentativa, dados: null, erro: e.message })
        }
      })

    // Cancela a consulta anterior quando a URL muda ou a tela é fechada.
    return () => controle.abort()
  }, [url, tentativa])

  const atual = resposta.url === url && resposta.tentativa === tentativa
  return {
    dados: atual ? resposta.dados : null,
    erro: atual ? resposta.erro : null,
    carregando: !!url && !atual,
    tentarNovamente: () => setTentativa((t) => t + 1)
  }
}
