'use client'
import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'
import { useTheme } from 'next-themes'
import Logo from './Logo'
import HeaderLink from './Navigation/HeaderLink'
import { navLinks } from '@/app/data/portfolio'
import '@/app/utils/icons'

const Header: React.FC = () => {
  const { resolvedTheme, setTheme } = useTheme()
  const [navbarOpen, setNavbarOpen] = useState(false)
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY >= 80)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = navbarOpen ? 'hidden' : ''
  }, [navbarOpen])

  return (
    <header
      className={`fixed top-0 py-1 z-50 w-full transition-all ${
        sticky
          ? 'shadow-lg dark:shadow-neutral-50/5 bg-white dark:bg-darklight'
          : 'bg-transparent shadow-none'
      }`}>
      <div
        className={`container flex items-center justify-between gap-4 lg:gap-10 duration-300 ${
          sticky ? 'py-3' : 'py-4'
        }`}>
        <Logo />
        <nav className='hidden lg:block'>
          <ul className='flex items-center gap-9'>
            {navLinks.map((item) => (
              <HeaderLink key={item.href} item={item} />
            ))}
          </ul>
        </nav>
        <div className='flex items-center gap-2 shrink-0'>
          <button
            aria-label='Toggle theme'
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            className='flex items-center justify-center duration-300 hover:cursor-pointer hover:text-primary text-darkblue dark:text-white bg-neutral-100 rounded-full dark:bg-lightdarkblue p-2 outline-none'>
            <Icon icon='solar:sun-2-bold' width='24' height='24' className='hidden dark:block' />
            <Icon icon='solar:moon-bold' width='24' height='24' className='dark:hidden block' />
          </button>
          <button
            onClick={() => setNavbarOpen(true)}
            className='block lg:hidden p-2 rounded-lg hover:cursor-pointer'
            aria-label='Open menu'>
            <span className='block w-6 h-0.5 bg-darkblue dark:bg-white'></span>
            <span className='block w-6 h-0.5 bg-darkblue dark:bg-white mt-1.5'></span>
            <span className='block w-6 h-0.5 bg-darkblue dark:bg-white mt-1.5'></span>
          </button>
        </div>
      </div>

      {navbarOpen && (
        <div
          className='fixed top-0 left-0 w-full h-full bg-black/50 z-40'
          onClick={() => setNavbarOpen(false)}
        />
      )}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-full overflow-y-auto bg-white dark:bg-darklight shadow-lg transform transition-transform duration-300 max-w-xs ${
          navbarOpen ? 'translate-x-0' : 'translate-x-full'
        } z-50`}>
        <div className='flex items-center justify-between p-4'>
          <span className='text-xl font-semibold text-darkblue dark:text-white'>Menu</span>
          <button
            onClick={() => setNavbarOpen(false)}
            aria-label='Close menu'
            className='text-darkblue dark:text-white hover:text-primary'>
            <Icon icon='solar:close-circle-linear' width={28} height={28} />
          </button>
        </div>
        <nav className='flex flex-col items-start gap-1 p-4'>
          {navLinks.map((item) => (
            <HeaderLink
              key={item.href}
              item={item}
              mobile
              onClick={() => setNavbarOpen(false)}
            />
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
