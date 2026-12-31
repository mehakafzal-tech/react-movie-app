import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/favourites', label: 'Favourites' },
  { href: '/auth', label: 'Account' },
  { href: '/health', label: 'Health' },
]

export default function NavigationHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4">
        <Link href="/" className="w-fit text-xl font-bold tracking-tight text-primary">
          Movie Website
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-x-4 gap-y-1 sm:gap-x-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-sm py-1 text-sm font-semibold text-ink hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
