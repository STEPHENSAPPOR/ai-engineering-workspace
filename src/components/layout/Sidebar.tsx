import { NavLink } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import type { CSSProperties } from 'react'

const tools = [
  { to:'/explain-bug',    icon:'🐞', label:'Explain bug',    badge:'LIVE' },
  { to:'/review-code',    icon:'🔍', label:'Review code',    badge:'LIVE' },
  { to:'/generate-tests', icon:'🧪', label:'Generate tests', badge:'LIVE' },
  { to:'/debugmate',      icon:'🎯', label:'DebugMate',      badge:'NEW'  },
]
const soon = [
  { icon:'📄', label:'Generate docs' },
  { icon:'📋', label:'Plan feature'  },
  { icon:'♻️', label:'Refactor code' },
]

const badgeStyle = (b: string): CSSProperties => {
  if (b==='LIVE') return { background:'var(--success-bg)', color:'var(--success)', border:'1px solid #A7F3D0' }
  if (b==='NEW')  return { background:'var(--violet-soft)', color:'var(--violet)', border:'1px solid #DDD6FE' }
  return { background:'var(--border-soft)', color:'var(--muted)', border:'1px solid var(--border)' }
}

const navStyle = (isActive: boolean): CSSProperties => ({
  display:'flex', alignItems:'center', gap:'8px',
  padding:'7px 10px', borderRadius:'8px',
  fontSize:'13px', textDecoration:'none',
  fontWeight: isActive ? 600 : 400,
  color: isActive ? 'var(--violet)' : 'var(--text-sub)',
  background: isActive ? 'var(--violet-soft)' : 'transparent',
  transition:'all .15s',
})

function SectionLabel({ label }: { label: string }) {
  return <div style={{ fontSize:'10px', fontWeight:700, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.08em', padding:'10px 10px 5px' }}>{label}</div>
}

function timeAgo(d: Date) {
  const s = Math.floor((Date.now()-d.getTime())/1000)
  if (s < 60)   return 'just now'
  if (s < 3600) return `${Math.floor(s/60)}m ago`
  return `${Math.floor(s/3600)}h ago`
}

export default function Sidebar() {
  const s = useStore()
  return (
    <aside style={{ width:'224px', background:'var(--white)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column', padding:'10px 8px 0', flexShrink:0, overflow:'hidden' }}>
      <SectionLabel label="Workspace" />
      <NavLink to="/" end style={({ isActive }) => navStyle(isActive)}>🏠 <span>Overview</span></NavLink>

      <SectionLabel label="Tools" />
      {tools.map(t => (
        <NavLink key={t.to} to={t.to} style={({ isActive }) => navStyle(isActive)}>
          {t.icon} <span style={{ flex:1 }}>{t.label}</span>
          <span style={{ fontSize:'9px', fontWeight:700, textTransform:'uppercase', letterSpacing:'.05em', padding:'2px 6px', borderRadius:'5px', ...badgeStyle(t.badge) }}>{t.badge}</span>
        </NavLink>
      ))}

      <SectionLabel label="Coming soon" />
      {soon.map(t => (
        <div key={t.label} style={{ display:'flex', alignItems:'center', gap:'8px', padding:'7px 10px', borderRadius:'8px', fontSize:'13px', color:'#D1D5DB', cursor:'not-allowed' }}>
          {t.icon} {t.label}
        </div>
      ))}

      {/* Live activity feed */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', marginTop:'12px', minHeight:0, borderTop:'1px solid var(--border)', paddingTop:'10px' }}>
        <div style={{ fontSize:'10px', fontWeight:700, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.08em', padding:'0 10px 8px', display:'flex', alignItems:'center', gap:'6px' }}>
          <span style={{ width:'6px', height:'6px', borderRadius:'50%', background: s.activity.length>0 ? 'var(--success)' : '#D1D5DB', display:'inline-block', animation: s.activity.length>0 ? 'pulse 2s infinite' : 'none' }} />
          Live activity
        </div>
        <div style={{ flex:1, overflowY:'auto', paddingBottom:'12px' }}>
          {s.activity.length === 0
            ? <div style={{ fontSize:'11px', color:'#D1D5DB', padding:'4px 10px', lineHeight:1.6 }}>Run a tool — activity appears here.</div>
            : s.activity.map(a => (
              <div key={a.id} style={{ display:'flex', gap:'7px', padding:'6px 10px', borderRadius:'7px', animation:'fadeUp .3s ease' }}>
                <span style={{ fontSize:'13px', flexShrink:0 }}>{a.icon}</span>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:'11px', color:'var(--text-sub)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{a.preview}</div>
                  <div style={{ fontSize:'10px', color:'var(--muted)' }}>{timeAgo(a.at)}</div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </aside>
  )
}
