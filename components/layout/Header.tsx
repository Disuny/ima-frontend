import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 z-30 w-full border-b border-border/60 bg-white/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center">
          <span className="text-center text-[18px] font-semibold tracking-[0.24em] uppercase">
            Instituto do Meio Ambiente de Santa Catarina (IMA)
          </span>
        </Link>
      </div>
    </header>
  )
}