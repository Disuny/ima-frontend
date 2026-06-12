"use client"

import Link from "next/link"
import { ArrowLeft, CalendarDays, Mail, MapPin, Phone } from "lucide-react"

import { formatarData } from "@/lib/utils"
import type { MunicipioDto, UnidadeDetalheDto } from "@/types/unidade"

type UnidadeInformacoesProps = {
  unidade: UnidadeDetalheDto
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

function obterRotuloUnidade(nome: string) {
  const [primeira, segunda] = nome.split(" ")
  if (primeira && segunda) return `${primeira} ${segunda}`
  return "Unidade de conservação"
}

function formatarMunicipios(municipios: MunicipioDto[]) {
  if (!municipios?.length) return []
  if (typeof municipios[0] === "string") return municipios as unknown as string[]
  if (municipios[0]?.nome) return municipios.map((m) => `${m.nome} / ${m.estado}`)
  if (municipios[0]?.estado) return municipios.map((m) => m.estado)
  return []
}

export function UnidadeInformacoes({ unidade }: UnidadeInformacoesProps) {
  const municipios = formatarMunicipios(unidade.municipios)
  const paleta = obterPaleta(unidade.nome)
  const iniciais = obterIniciais(unidade.nome)

  return (
    <div className="flex min-h-[640px] overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm">

      {/* ── Coluna esquerda: hero ── */}
      <aside
        className="relative flex w-[280px] shrink-0 flex-col justify-end p-6 xl:w-[300px]"
        style={{ background: `linear-gradient(160deg, ${paleta.de}, ${paleta.para})` }}
      >

        {/* Padrão decorativo */}
        <svg className="absolute inset-0 size-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-detail" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-detail)" />
        </svg>

        {/* Gradiente de baixo para escurecer a base */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Iniciais */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-white/15 font-serif text-2xl font-semibold text-white/90 backdrop-blur-sm">
            {iniciais}
          </span>
        </div>

        {/* Botão voltar */}
        <Link
          href="/"
          className="absolute top-5 left-5 z-10 flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white/80 backdrop-blur-sm transition hover:bg-white/20 hover:text-white"
        >
          <ArrowLeft className="size-3" />
          Voltar
        </Link>

        {/* Conteúdo */}
        <div className="relative z-10 space-y-4">
          <span className="inline-block rounded-full bg-[#6db87a] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#0f2a18]">
            {obterRotuloUnidade(unidade.nome)}
          </span>

          <h1 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-white xl:text-3xl">
            {unidade.nome}
          </h1>

          <div className="h-px bg-white/10" />

          <dl className="space-y-3">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#6db87a]" />
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/40">Municípios</dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-white/80">
                  {municipios.join(" • ") || "Não informados"}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-[#6db87a]" />
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/40">Criação</dt>
                <dd className="mt-0.5 text-xs text-white/80">{formatarData(unidade.dataCriacao)}</dd>
              </div>
            </div>
          </dl>
        </div>
      </aside>

      {/* ── Coluna direita: conteúdo ── */}
      <main className="flex flex-1 flex-col gap-5 overflow-y-auto p-7">

        {/* Sobre */}
        <section>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
            Sobre a unidade
          </p>
          <div className="rounded-xl bg-muted/40 p-5">
            <p className="text-sm leading-7 text-muted-foreground">
              {unidade.descricao ?? "Descrição não informada."}
            </p>
          </div>
        </section>

        {/* Instituição */}
        <section>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
            Instituição responsável
          </p>
          <div className="overflow-hidden rounded-xl border border-border/60">
            <div className="border-b border-border/60 px-5 py-4">
              <p className="font-serif text-lg font-semibold leading-snug text-foreground">
                {unidade.instituicao?.nome ?? "Não informada"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Órgão responsável pela gestão e pelos canais oficiais de atendimento.
              </p>
            </div>

            <div className="grid grid-cols-2 divide-x divide-border/60">
              <div className="flex items-start gap-3 px-5 py-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Mail className="size-3.5" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">E-mail</p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {unidade.instituicao?.email ?? "Não informado"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 px-5 py-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <Phone className="size-3.5" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Telefone</p>
                  <p className="mt-0.5 text-sm font-medium text-foreground">
                    {unidade.instituicao?.telefone ?? "Não informado"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  )
}