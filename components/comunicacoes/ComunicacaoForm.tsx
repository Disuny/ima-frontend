"use client"

import type { FetchBaseQueryError } from "@reduxjs/toolkit/query"
import type { SerializedError } from "@reduxjs/toolkit"
import { useState, type ChangeEvent, type FormEvent } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCriarComunicacaoMutation } from "@/lib/api/comunicacoes-api"

type ComunicacaoFormProps = {
  unidadeId: string
  unidadeNome: string
  onCancelar: () => void
  onSucesso: () => void
}

type EstadoFormulario = {
  titulo: string
  descricaoDetalhada: string
  emailComunicante: string
}

type CamposFormulario = keyof EstadoFormulario
type EstadoToque = Record<CamposFormulario, boolean>

const ESTADO_INICIAL: EstadoFormulario = {
  titulo: "",
  descricaoDetalhada: "",
  emailComunicante: "",
}

const ESTADO_TOQUE_INICIAL: EstadoToque = {
  titulo: false,
  descricaoDetalhada: false,
  emailComunicante: false,
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function obterMensagemErro(erro: FetchBaseQueryError | SerializedError | Error | unknown) {
  if (erro instanceof Error) return erro.message

  if (erro && typeof erro === "object") {
    if ("status" in erro) {
      const data = (erro as FetchBaseQueryError).data
      if (data && typeof data === "object" && "mensagem" in data) {
        const mensagem = data.mensagem
        if (typeof mensagem === "string" && mensagem.trim()) return mensagem
      }
    }
    if ("message" in erro && typeof erro.message === "string") return erro.message
  }

  return "Não foi possível enviar a comunicação."
}

export function ComunicacaoForm({
  unidadeId,
  unidadeNome,
  onCancelar,
  onSucesso,
}: ComunicacaoFormProps) {
  const [formulario, setFormulario] = useState<EstadoFormulario>(ESTADO_INICIAL)
  const [camposTocados, setCamposTocados] = useState<EstadoToque>(ESTADO_TOQUE_INICIAL)
  const [mensagemConfirmacao, setMensagemConfirmacao] = useState<string | null>(null)
  const [criarComunicacao, { isLoading: estaEnviando }] = useCriarComunicacaoMutation()

  const titulo = formulario.titulo.trim()
  const descricaoDetalhada = formulario.descricaoDetalhada.trim()
  const emailComunicante = formulario.emailComunicante.trim()

  const erros = {
    titulo:
      titulo.length === 0
        ? "Informe o título."
        : titulo.length < 5
          ? "O título deve ter no mínimo 5 caracteres."
          : null,
    descricaoDetalhada:
      descricaoDetalhada.length === 0
        ? "Informe a descrição."
        : descricaoDetalhada.length < 10
          ? "A descrição deve ter no mínimo 10 caracteres."
          : null,
    emailComunicante:
      emailComunicante.length === 0
        ? "Informe o e-mail."
        : !EMAIL_REGEX.test(emailComunicante)
          ? "Informe um e-mail válido."
          : null,
  }

  const formularioValido = Object.values(erros).every((e) => e === null)

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    setFormulario((s) => ({ ...s, [name]: value }))
  }

  function handleBlur(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name } = event.target
    setCamposTocados((s) => ({ ...s, [name]: true }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!formularioValido) {
      setCamposTocados({ titulo: true, descricaoDetalhada: true, emailComunicante: true })
      return
    }

    try {
      const comunicacao = await criarComunicacao({
        ...formulario,
        titulo,
        descricaoDetalhada,
        emailComunicante,
        idUnidade: unidadeId,
      }).unwrap()

      setFormulario(ESTADO_INICIAL)
      setCamposTocados(ESTADO_TOQUE_INICIAL)
      setMensagemConfirmacao(`Comunicação ${comunicacao.codigo} criada para ${unidadeNome}.`)
      toast.success("Comunicação criada com sucesso.")
      onSucesso()
    } catch (error) {
      toast.error(obterMensagemErro(error))
    }
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>

      {/* Título */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="titulo" className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Título
        </Label>
        <Input
          id="titulo"
          name="titulo"
          value={formulario.titulo}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Ex.: Solicitação de vistoria técnica"
          className="h-10 rounded-xl border-border/60 bg-muted/30 text-sm focus-visible:ring-[#6db87a]"
          aria-invalid={camposTocados.titulo && !!erros.titulo}
          disabled={estaEnviando}
        />
        {camposTocados.titulo && erros.titulo && (
          <p className="text-xs text-destructive">{erros.titulo}</p>
        )}
      </div>

      {/* Descrição */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="descricaoDetalhada" className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Descrição
        </Label>
        <Textarea
          id="descricaoDetalhada"
          name="descricaoDetalhada"
          value={formulario.descricaoDetalhada}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Descreva a situação observada e demais informações relevantes."
          className="min-h-36 rounded-xl border-border/60 bg-muted/30 text-sm focus-visible:ring-[#6db87a]"
          aria-invalid={camposTocados.descricaoDetalhada && !!erros.descricaoDetalhada}
          disabled={estaEnviando}
        />
        {camposTocados.descricaoDetalhada && erros.descricaoDetalhada && (
          <p className="text-xs text-destructive">{erros.descricaoDetalhada}</p>
        )}
      </div>

      {/* E-mail */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="emailComunicante" className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          E-mail
        </Label>
        <Input
          id="emailComunicante"
          name="emailComunicante"
          type="email"
          value={formulario.emailComunicante}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="nome@exemplo.com"
          className="h-10 rounded-xl border-border/60 bg-muted/30 text-sm focus-visible:ring-[#6db87a]"
          aria-invalid={camposTocados.emailComunicante && !!erros.emailComunicante}
          disabled={estaEnviando}
        />
        {camposTocados.emailComunicante && erros.emailComunicante && (
          <p className="text-xs text-destructive">{erros.emailComunicante}</p>
        )}
      </div>

      {/* Confirmação */}
      {mensagemConfirmacao && (
        <div className="rounded-xl border border-[#6db87a]/30 bg-[#6db87a]/10 px-4 py-3 text-xs text-[#1a3a2a]">
          {mensagemConfirmacao}
        </div>
      )}

      {/* Ações */}
      <div className="flex items-center justify-end gap-2 border-t border-border/60 pt-5">
        <button
          type="button"
          onClick={onCancelar}
          disabled={estaEnviando}
          className="h-9 rounded-full border border-border/60 px-5 text-xs font-medium text-muted-foreground transition hover:bg-muted/40 disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={estaEnviando || !formularioValido}
          className="h-9 rounded-full bg-[#1a3a2a] px-5 text-xs font-medium text-white transition hover:bg-[#0f2a18] disabled:opacity-50"
        >
          {estaEnviando ? "Enviando..." : "Enviar comunicação"}
        </button>
      </div>

    </form>
  )
}