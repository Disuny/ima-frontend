"use client"

import { CalendarDays, UserIcon } from "lucide-react"

import { cn, formatarData } from "@/lib/utils"
import type { Comunicacao } from "@/types/comunicacao"

type ComunicacaoCardProps = {
  comunicacao: Comunicacao
}

function StatusBadge({ status }: { status: Comunicacao["status"] }) {
  const isAnalisada = status === "Analisada"

  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
        isAnalisada
          ? "bg-[#6db87a]/15 text-[#1a3a2a]"
          : "bg-amber-100 text-amber-800"
      )}
    >
      {status}
    </span>
  )
}

function formatarCodigoComunicacao(codigo: number) {
  return `COM-${String(codigo).padStart(4, "0")}`
}

export function ComunicacaoCard({ comunicacao }: ComunicacaoCardProps) {
  return (
    <div className="group flex flex-col gap-3 px-7 py-5 transition-colors hover:bg-muted/30">

      {/* Linha superior: código + status */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {formatarCodigoComunicacao(comunicacao.codigo)}
        </span>
        <StatusBadge status={comunicacao.status} />
      </div>

      {/* Título */}
      <p className="font-serif text-base font-semibold leading-snug text-foreground">
        {comunicacao.titulo}
      </p>

      {/* Descrição resumida */}
      <p className="text-sm leading-relaxed text-muted-foreground">
        {comunicacao.descricaoResumida}
      </p>

      {/* Metadados */}
      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <UserIcon className="size-3.5 text-[#6db87a]" />
          {comunicacao.emailComunicante}
        </span>
        <span className="flex items-center gap-1.5">
          <CalendarDays className="size-3.5 text-[#6db87a]" />
          Enviado em {formatarData(comunicacao.dataHoraEnvio, true)}
        </span>
      </div>

    </div>
  )
}