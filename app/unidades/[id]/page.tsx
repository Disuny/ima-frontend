import { Layout } from "components/layout/Layout"
import { UnidadeDetalhesConteudo } from "@/components/unidades/UnidadeDetalhesConteudo"

type PaginaUnidadeProps = {
  params: Promise<{ id: string }>
}

export default async function Page({ params }: PaginaUnidadeProps) {
  const { id } = await params

  return (
    <Layout>
      <UnidadeDetalhesConteudo id={id} />
    </Layout>
  )
}
