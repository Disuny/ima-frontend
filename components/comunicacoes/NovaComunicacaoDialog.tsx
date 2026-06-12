"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ComunicacaoForm } from "@/components/comunicacoes/ComunicacaoForm"

type NovaComunicacaoDialogProps = {
  aberto: boolean
  onAbertoChange: (aberto: boolean) => void
  unidadeId: string
  unidadeNome: string
}

export function NovaComunicacaoDialog({
  aberto,
  onAbertoChange,
  unidadeId,
  unidadeNome,
}: NovaComunicacaoDialogProps) {
  return (
    <Dialog open={aberto} onOpenChange={onAbertoChange} modal>
      <DialogContent
        showCloseButton={false}
        onEscapeKeyDown={(e) => e.preventDefault()}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        className="max-h-[90vh] overflow-y-auto rounded-2xl border border-border/60 bg-white p-0 sm:max-w-2xl"
      >
        <DialogHeader className="border-b border-border/60 px-7 py-5">
          <span className="mb-1 inline-block rounded-full bg-[#6db87a]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#1a3a2a]">
            Nova comunicação
          </span>
          <DialogTitle className="font-serif text-2xl font-semibold leading-snug text-foreground">
            {unidadeNome}
          </DialogTitle>
          <DialogDescription className="sr-only" />
        </DialogHeader>

        <div className="px-7 py-6">
          <ComunicacaoForm
            unidadeId={unidadeId}
            unidadeNome={unidadeNome}
            onCancelar={() => onAbertoChange(false)}
            onSucesso={() => onAbertoChange(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}