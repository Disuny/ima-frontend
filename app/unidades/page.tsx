import { Layout } from "components/layout/Layout"
import { UnidadeListagemConteudo } from "@/components/unidades/UnidadeListagemConteudo"

export default function UnidadesPage() {
  return (
    <Layout
      containerClassName="gap-10"
      fundo={{
        className: "h-152",
        imagem:
          "radial-gradient(circle at top left, rgba(16, 185, 129, 0.22), transparent 34%), radial-gradient(circle at top right, rgba(34, 197, 94, 0.12), transparent 28%), linear-gradient(180deg, rgba(236, 253, 245, 0.75), rgba(255, 255, 255, 0))",
      }}
    >
      <UnidadeListagemConteudo />
    </Layout>
  )
}
