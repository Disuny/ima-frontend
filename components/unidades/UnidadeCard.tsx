"use client"

import Link from "next/link"
import { ArrowRight, Building2, MapPinnedIcon } from "lucide-react"

import type { UnidadeListagemItemDto } from "@/types/unidade"

type UnidadeCardProps = {
  unidade: UnidadeListagemItemDto
}

const PALETAS = [
  { de: "#1a3a2a", para: "#2d6a4f" },
  { de: "#1a2e3a", para: "#2d5a6a" },
  { de: "#2a1a3a", para: "#4a2d6a" },
  { de: "#3a2a1a", para: "#6a4a2d" },
  { de: "#1a3a35", para: "#2d6a60" },
  { de: "#2a3a1a", para: "#4a6a2d" },
]

function obterPaleta(nome: string) {
  let hash = 0
  for (let i = 0; i < nome.length; i++) hash = nome.charCodeAt(i) + ((hash << 5) - hash)
  return PALETAS[Math.abs(hash) % PALETAS.length]
}

function obterIniciais(nome: string) {
  return nome
    .split(" ")
    .filter((p) => p.length > 2)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("")
}

export function UnidadeCard({ unidade }: UnidadeCardProps) {
  const paleta = obterPaleta(unidade.nome)
  const iniciais = obterIniciais(unidade.nome)

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-white transition-shadow hover:shadow-md">

      {/* Cabeçalho colorido */}
      <div
        className="relative flex h-36 w-full items-end justify-between px-5 pb-4"
        style={{ background: `linear-gradient(135deg, ${paleta.de}, ${paleta.para})` }}
      >
        {/* Padrão decorativo */}
        <svg
          className="absolute inset-0 size-full opacity-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id={`grid-${unidade.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${unidade.id})`} />
        </svg>

        {/* Badge */}
        <span className="relative rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white/90">
          Área protegida
        </span>

        {/* Iniciais */}
        <span className="relative flex size-10 items-center justify-center rounded-xl bg-white/15 font-serif text-base font-semibold text-white/90">
          {iniciais}
        </span>
      </div>

      {/* Corpo */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-serif text-lg font-semibold leading-snug text-foreground">
          {unidade.nome}
        </h3>

        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {unidade.descricao ?? "Sem descrição disponível."}
        </p>

        <div className="mt-auto flex flex-col gap-2 pt-3 text-xs text-muted-foreground">
          <span className="flex items-start gap-2">
            <Building2 className="mt-0.5 size-3.5 shrink-0 text-[#6db87a]" />
            {unidade.instituicao.nome}
          </span>
          <span className="flex items-start gap-2">
            <MapPinnedIcon className="mt-0.5 size-3.5 shrink-0 text-[#6db87a]" />
            {unidade.municipios
              .map((m) => `${m.nome} / ${m.estado}`)
              .join(" • ") || "Municípios não informados"}
          </span>
        </div>
      </div>

      {/* Rodapé */}
      <div className="border-t border-border/60 px-5 py-3">
        <Link
          href={`/unidades/${String(unidade.id)}`}
          prefetch={false}
          className="flex items-center justify-between text-xs font-medium text-[#1a3a2a] transition hover:gap-2"
        >
          Ver detalhes
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

    </div>
  )
}