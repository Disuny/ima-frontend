export function Footer() {
  const date = new Date()

  return (
    <footer className="fixed inset-x-0 bottom-0 z-10 border-t border-border/70 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl justify-center px-6 py-5 text-sm text-muted-foreground lg:px-10">
        <p className="text-center text-xs text-muted-foreground">
          &copy; {date.getFullYear()} Instituto do Meio Ambiente de Santa Catarina.
          Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}