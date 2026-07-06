import { Outlet } from 'react-router-dom'
import TopBar from './TopBar'
import Sidebar from './Sidebar'

export default function AppShell() {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh' }}>
      <TopBar />
      <div style={{ display:'flex', flex:1, overflow:'hidden' }}>
        <Sidebar />
        <main style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column', background:'var(--bg)' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
