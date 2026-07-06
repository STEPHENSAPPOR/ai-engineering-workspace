import type { ReactNode, CSSProperties } from 'react'

export function LoadingDots() {
  return (
    <div style={{ display:'flex', gap:'5px', alignItems:'center', padding:'28px 0' }}>
      {[0,1,2].map(i => (
        <div key={i} style={{ width:'7px', height:'7px', borderRadius:'50%', background:'var(--violet)', animation:`blink 1.2s ease-in-out ${i*.2}s infinite` }} />
      ))}
    </div>
  )
}

export function EmptyState({ icon, text }: { icon:string; text:string }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100%', gap:'10px', textAlign:'center', padding:'40px' }}>
      <div style={{ fontSize:'32px', opacity:.3 }}>{icon}</div>
      <div style={{ fontSize:'13px', color:'var(--muted)' }}>{text}</div>
    </div>
  )
}

export function ErrorMsg({ msg }: { msg:string }) {
  return (
    <div style={{ background:'var(--danger-bg)', border:'1px solid #FECACA', borderRadius:'8px', padding:'12px 14px', color:'var(--danger)', fontSize:'13px', lineHeight:1.6 }}>
      ⚠️ {msg}
    </div>
  )
}

export function Tag({ label, v }: { label:string; v:'danger'|'success'|'info'|'warning' }) {
  const s = {
    danger:  { bg:'var(--danger-bg)',   color:'var(--danger)',   bd:'#FECACA' },
    success: { bg:'var(--success-bg)',  color:'var(--success)',  bd:'#A7F3D0' },
    info:    { bg:'var(--violet-soft)', color:'var(--violet)',   bd:'#DDD6FE' },
    warning: { bg:'var(--warning-bg)',  color:'var(--warning)',  bd:'#FDE68A' },
  }[v]
  return <span style={{ display:'inline-block', fontSize:'10px', fontWeight:700, textTransform:'uppercase', letterSpacing:'.06em', padding:'3px 8px', borderRadius:'5px', marginBottom:'8px', background:s.bg, color:s.color, border:`1px solid ${s.bd}` }}>{label}</span>
}

export function Section({ children }: { children:ReactNode }) {
  return <div style={{ marginBottom:'16px' }}>{children}</div>
}

export function BulletItem({ dot, text }: { dot:'red'|'green'|'yellow'|'violet'; text:string }) {
  const c = { red:'var(--danger)', green:'var(--success)', yellow:'var(--warning)', violet:'var(--violet)' }[dot]
  return (
    <div style={{ display:'flex', alignItems:'flex-start', gap:'8px', padding:'5px 0', borderBottom:'1px solid var(--border-soft)', fontSize:'12px', color:'var(--text-sub)', lineHeight:1.6 }}>
      <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:c, flexShrink:0, marginTop:'5px' }} />
      <span>{text}</span>
    </div>
  )
}

export function CodeBlock({ code }: { code:string }) {
  return (
    <pre style={{ background:'#1E1B4B', border:'1px solid #312E81', borderRadius:'8px', padding:'12px 14px', fontFamily:'var(--mono)', fontSize:'11.5px', color:'#A5B4FC', lineHeight:1.7, margin:'6px 0', whiteSpace:'pre-wrap', wordBreak:'break-all', overflowX:'auto' }}>
      {code}
    </pre>
  )
}

export function ScoreBar({ score }: { score:number }) {
  const c = score >= 8 ? 'var(--success)' : score >= 6 ? 'var(--warning)' : 'var(--danger)'
  return (
    <>
      <div style={{ fontSize:'12px', color:'var(--text-sub)', display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
        <span>Quality score</span><span style={{ fontWeight:700, color:c }}>{score}/10</span>
      </div>
      <div style={{ height:'7px', background:'var(--border)', borderRadius:'4px', overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${(score/10)*100}%`, background:`linear-gradient(90deg,var(--violet),${c})`, borderRadius:'4px', transition:'width .9s ease' }} />
      </div>
    </>
  )
}

export function CodeArea({ value, onChange, placeholder }: { value:string; onChange:(v:string)=>void; placeholder:string }) {
  return (
    <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{ width:'100%', height:'100%', background:'transparent', border:'none', outline:'none', color:'var(--text)', fontFamily:'var(--mono)', fontSize:'12px', lineHeight:1.7, resize:'none', minHeight:'160px', caretColor:'var(--violet)' }} />
  )
}

export function RunBtn({ onClick, loading, label }: { onClick:()=>void; loading:boolean; label:string }) {
  return (
    <button onClick={onClick} disabled={loading}
      style={{ margin:'10px 14px', padding:'10px 18px', background: loading ? '#DDD6FE' : 'var(--violet)', color:'#fff', border:'none', borderRadius:'8px', fontSize:'13px', fontWeight:600, cursor:loading?'not-allowed':'pointer', display:'flex', alignItems:'center', gap:'6px', justifyContent:'center', transition:'all .2s', boxShadow: loading?'none':'0 2px 8px rgba(124,58,237,.3)' }}>
      {loading ? <><span style={{ display:'inline-block', animation:'spin 1s linear infinite' }}>⟳</span> Running…</> : label}
    </button>
  )
}

export function Panel({ label, extra, children, footer }: { label:string; extra?:ReactNode; children:ReactNode; footer?:ReactNode }) {
  return (
    <div style={{ flex:1, background:'var(--white)', border:'1px solid var(--border)', borderRadius:'12px', display:'flex', flexDirection:'column', overflow:'hidden', minWidth:0, boxShadow:'var(--shadow)' }}>
      <div style={{ padding:'11px 14px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:'8px', flexShrink:0, background:'var(--surface)' }}>
        <span style={{ fontSize:'11px', fontWeight:700, color:'var(--text-sub)', textTransform:'uppercase', letterSpacing:'.07em' }}>{label}</span>
        {extra}
      </div>
      <div style={{ flex:1, padding:'14px', overflow:'auto' }}>{children}</div>
      {footer}
    </div>
  )
}

export function PageShell({ title, sub, children }: { title:string; sub:string; children:ReactNode }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', flex:1, padding:'22px', overflow:'hidden' }}>
      <div style={{ marginBottom:'18px' }}>
        <h1 style={{ fontSize:'20px', fontWeight:700, color:'var(--text)', marginBottom:'4px' }}>{title}</h1>
        <p style={{ fontSize:'13px', color:'var(--muted)' }}>{sub}</p>
      </div>
      <div style={{ display:'flex', gap:'14px', flex:1, minHeight:0 }}>{children}</div>
    </div>
  )
}

export const inputStyle: CSSProperties = {
  width:'100%', background:'var(--bg)', border:'1.5px solid var(--border)',
  borderRadius:'8px', color:'var(--text)', fontFamily:'var(--mono)',
  fontSize:'12px', padding:'10px 12px', outline:'none', resize:'vertical', lineHeight:1.7,
}
