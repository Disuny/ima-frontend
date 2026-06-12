"use client"

import { useState, type FormEvent } from "react"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { useListarUnidadesQuery } from "@/lib/api/unidades-api"
import { UnidadeList } from "@/components/unidades/UnidadeList"

export function UnidadeListagemConteudo() {
  const [busca, setBusca] = useState("")
  const [nomeFiltro, setNomeFiltro] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNomeFiltro(busca.trim())
  }

  const {
    data: unidades = [],
    error,
    isLoading,
  } = useListarUnidadesQuery(nomeFiltro ? { nome: nomeFiltro } : undefined)

  const mensagemErro =
    error && "status" in error
      ? "Não foi possível carregar as unidades pela API."
      : error instanceof Error
        ? error.message
        : null

  return (
    <>
      {/* Busca */}
      <div className="flex flex-col gap-2">
        <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
          Buscar unidade
        </p>
        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-white px-4 py-3 shadow-sm transition focus-within:border-[#6db87a]/60 focus-within:ring-2 focus-within:ring-[#6db87a]/20">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <Input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Digite o nome da unidade e pressione Enter"
              className="h-auto border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0"
            />
          </div>
        </form>
      </div>

      {mensagemErro && (
        <p className="text-sm text-destructive">{mensagemErro}</p>
      )}

      <UnidadeList unidades={unidades} carregando={isLoading} />
    </>
  )
}