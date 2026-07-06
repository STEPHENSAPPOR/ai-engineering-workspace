import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'

const HERO = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80&auto=format&fit=crop'

const tools = [
  { to:'/explain-bug',    icon:'🐞', name:'Explain bug',    desc:'Paste a stack trace. Get root cause, reasons, and a fix.',        badge:'LIVE', live:true  },
  { to:'/review-code',    icon:'🔍', name:'Review code',    desc:'Security issues, quality score, and an improved version.',        badge:'LIVE', live:true  },
  { to:'/generate-tests', icon:'🧪', name:'Generate tests', desc:'Paste a function. Get a full Jest/Vitest test suite.',            badge:'LIVE', live:true  },
  { to:'/debugmate',      icon:'🎯', name:'DebugMate',      desc:'Production debug companion — ranked causes, steps, and a fix.',   badge:'NEW',  live:true  },
  { to:'',                icon:'📄', name:'Generate docs',  desc:'README, API docs, usage examples from your code.',               badge:'SOON', live:false },
  { to:'',                icon:'📋', name:'Plan feature',   desc:'Break features into frontend, backend, and DB tasks.',           badge:'SOON', live:false },
]

const getBadge = (b: string) => {
  if (b==='LIVE') return { background:'var(--success-bg)', color:'var(--success)', border:'1px solid #A7F3D0' }
  if (b==='NEW')  return { background:'var(--violet-soft)', color:'var(--violet)', border:'1px solid #DDD6FE' }
  return { background:'var(--border-soft)', color:'var(--muted)', border:'1px solid var(--border)' }
}

export default function Overview() {
  const navigate = useNavigate()
  const s = useStore()
  return (
    <div style={{ flex:1, overflowY:'auto' }}>
      {/* Hero */}
      <div style={{ position:'relative', height:'190px', overflow:'hidden' }}>
        <img src={HERO} alt="Developer workspace" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top' }} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(135deg,rgba(124,58,237,.88) 0%,rgba(109,40,217,.72) 100%)' }} />
        <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', justifyContent:'center', padding:'0 32px' }}>
          <h1 style={{ fontSize:'25px', fontWeight:800, color:'#fff', letterSpacing:'-.5px', marginBottom:'6px' }}>AI Engineering Workspace</h1>
          <p style={{ fontSize:'13px', color:'rgba(255,255,255,.85)', maxWidth:'420px', lineHeight:1.6 }}>
            Four AI-powered developer tools. Free via Puter.js — no API key, no backend, no cost to you.
          </p>
          <div style={{ marginTop:'12px', display:'flex', gap:'8px' }}>
            <span style={{ background:'rgba(255,255,255,.2)', color:'#fff', fontSize:'11px', fontWeight:600, padding:'4px 12px', borderRadius:'20px', backdropFilter:'blur(4px)' }}>✨ Free for everyone</span>
            <span style={{ background:'rgba(255,255,255,.2)', color:'#fff', fontSize:'11px', fontWeight:600, padding:'4px 12px', borderRadius:'20px', backdropFilter:'blur(4px)' }}>⚡ Powered by Claude</span>
          </div>
        </div>
      </div>

      <div style={{ padding:'22px 26px' }}>
        {/* Live stats — only after use */}
        {s.runs > 0 && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'12px', marginBottom:'24px', animation:'fadeUp .4s ease' }}>
            {[{val:s.runs,icon:'⚡',lbl:'Runs this session'},{val:s.issues||'—',icon:'🔎',lbl:'Issues found'},{val:s.tests||'—',icon:'✅',lbl:'Tests generated'}].map(st => (
              <div key={st.lbl} style={{ background:'var(--white)', border:'1px solid var(--border)', borderRadius:'12px', padding:'14px 16px', boxShadow:'var(--shadow)' }}>
                <div style={{ fontSize:'20px', marginBottom:'5px' }}>{st.icon}</div>
                <div style={{ fontSize:'21px', fontWeight:700, color:'var(--violet)', marginBottom:'2px' }}>{st.val}</div>
                <div style={{ fontSize:'11px', color:'var(--muted)' }}>{st.lbl}</div>
              </div>
            ))}
          </div>
        )}

        <p style={{ fontSize:'11px', fontWeight:700, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:'12px' }}>Choose a tool</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))', gap:'12px', marginBottom:'28px' }}>
          {tools.map(t => (
            <div key={t.name}
              onClick={() => t.live && t.to && navigate(t.to)}
              style={{ background:'var(--white)', borderRadius:'12px', padding:'16px', border:`1.5px solid ${t.badge==='NEW'?'#DDD6FE':'var(--border)'}`, cursor:t.live?'pointer':'not-allowed', opacity:t.live?1:.4, transition:'all .2s', position:'relative', boxShadow:'var(--shadow)' }}
              onMouseEnter={e => { if(t.live){const el=e.currentTarget as HTMLDivElement;el.style.borderColor='var(--violet)';el.style.boxShadow='var(--shadow-md)';el.style.transform='translateY(-2px)'}}}
              onMouseLeave={e => {const el=e.currentTarget as HTMLDivElement;el.style.borderColor=t.badge==='NEW'?'#DDD6FE':'var(--border)';el.style.boxShadow='var(--shadow)';el.style.transform='translateY(0)'}}
            >
              <span style={{ fontSize:'22px', display:'block', marginBottom:'10px' }}>{t.icon}</span>
              <span style={{ position:'absolute', top:'12px', right:'12px', fontSize:'9px', fontWeight:700, textTransform:'uppercase', letterSpacing:'.05em', padding:'2px 7px', borderRadius:'5px', ...getBadge(t.badge) }}>{t.badge}</span>
              <div style={{ fontSize:'13px', fontWeight:600, color:'var(--text)', marginBottom:'5px' }}>{t.name}</div>
              <div style={{ fontSize:'11px', color:'var(--muted)', lineHeight:1.6 }}>{t.desc}</div>
            </div>
          ))}
        </div>

        {s.activity.length > 0 && (
          <div style={{ animation:'fadeUp .4s ease' }}>
            <p style={{ fontSize:'11px', fontWeight:700, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.08em', marginBottom:'12px' }}>Recent activity</p>
            <div style={{ background:'var(--white)', border:'1px solid var(--border)', borderRadius:'12px', overflow:'hidden', boxShadow:'var(--shadow)' }}>
              {s.activity.slice(0,8).map((a,i) => (
                <div key={a.id} style={{ display:'flex', alignItems:'center', gap:'12px', padding:'11px 16px', borderBottom:i<s.activity.length-1?'1px solid var(--border-soft)':'none', animation:'fadeUp .3s ease' }}>
                  <div style={{ width:'30px', height:'30px', borderRadius:'8px', background:'var(--violet-soft)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px', flexShrink:0 }}>{a.icon}</div>
                  <span style={{ flex:1, fontSize:'12px', color:'var(--text-sub)' }}>{a.preview}</span>
                  <span style={{ fontSize:'11px', color:'var(--muted)' }}>{new Date(a.at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
