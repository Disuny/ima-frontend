import { Layout } from "components/layout/Layout"
import { UnidadeListagemConteudo } from "@/components/unidades/UnidadeListagemConteudo"

export default function Page() {
  return (
    <Layout
      containerClassName="gap-8"
      fundo={{
        className: "h-64",
        imagem:
          "linear-gradient(180deg, rgba(234, 243, 222, 0.7) 0%, rgba(255, 255, 255, 0) 100%)",
      }}
    >
      <UnidadeListagemConteudo />
    </Layout>
  )
}