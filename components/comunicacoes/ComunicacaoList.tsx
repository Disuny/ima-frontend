import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ComunicacaoCard } from "@/components/comunicacoes/ComunicacaoCard"
import type { Comunicacao } from "@/types/comunicacao"

type ComunicacaoListProps = {
  comunicacoes: Comunicacao[]
  carregando: boolean
  quantidade: number
  onNovaComunicacao: () => void
}

export function ComunicacaoList({
  comunicacoes,
  carregando,
  quantidade,
  onNovaComunicacao,
}: ComunicacaoListProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm">

      {/* Cabeçalho */}
      <div className="flex items-center justify-between border-b border-border/60 px-7 py-5">
        <div className="flex items-center gap-3">
          <h2 className="font-serif text-xl font-semibold text-foreground">Comunicações</h2>
          {quantidade > 0 && (
            <span className="rounded-full bg-[#6db87a]/15 px-2.5 py-0.5 text-xs font-semibold text-[#1a3a2a]">
              {quantidade}
            </span>
          )}
        </div>

        <Button
          type="button"
          onClick={onNovaComunicacao}
          className="h-8 gap-1.5 rounded-full bg-[#1a3a2a] px-4 text-xs text-white hover:bg-[#0f2a18]"
        >
          <Plus className="size-3.5" />
          Nova comunicação
        </Button>
      </div>

      {/* Lista */}
      <div className="flex flex-col divide-y divide-border/50">
        {carregando && (
          <div className="px-7 py-10 text-center text-sm text-muted-foreground">
            Carregando comunicações...
          </div>
        )}

        {!carregando && comunicacoes.length === 0 && (
          <div className="px-7 py-10 text-center text-sm text-muted-foreground">
            Nenhuma comunicação encontrada para esta unidade.
          </div>
        )}

        {comunicacoes.map((comunicacao) => (
          <ComunicacaoCard key={comunicacao.id} comunicacao={comunicacao} />
        ))}
      </div>

    </section>
  )
}