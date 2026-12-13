'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Item = { label: string; href: string }

const normalize = (p: string) => (p.endsWith('/') ? p : p + '/')

const HeaderLink: React.FC<{ item: Item; mobile?: boolean; onClick?: () => void }> = ({
  item,
  mobile,
  onClick,
}) => {
  const path = usePathname() || '/'
  const active =
    item.href === '/' ? normalize(path) === '/' : normalize(path).startsWith(item.href)

  if (mobile) {
    return (
      <Link
        href={item.href}
        onClick={onClick}
        className={`w-full py-3 px-2 rounded-lg text-base font-medium ${
          active
            ? 'text-primary bg-primary/10'
            : 'text-darkblue dark:text-white hover:text-primary'
        }`}>
        {item.label}
      </Link>
    )
  }

  return (
    <li>
      <Link
        href={item.href}
        className={`relative text-base font-medium py-2 duration-300 ${
          active
            ? 'text-primary after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:bg-primary after:rounded-full'
            : 'text-darkblue dark:text-white hover:text-primary dark:hover:text-primary'
        }`}>
        {item.label}
      </Link>
    </li>
  )
}

export default HeaderLink
