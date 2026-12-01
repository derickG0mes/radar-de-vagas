import { Outlet } from 'react-router-dom'
import { Header } from './Header.jsx'

export function Layout() {
  return (
    <div className='min-h-screen bg-neutral-100 text-neutral-900'>
      <Header />
      <Outlet />
    </div>
  )
}
