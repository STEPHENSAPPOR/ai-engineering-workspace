import { useState } from 'react'
import { askAI, PROMPTS } from '../services/puter'
import { store } from '../store/store'
import { LoadingDots, inputStyle } from '../components/workflow/Parts'
import type { DebugMateResult } from '../types'

const TAG: Record<string, React.CSSProperties> = {
  'most likely':    { background:'var(--danger-bg)',   color:'var(--danger)',   border:'1px solid #FECACA' },
  'possible':       { background:'var(--warning-bg)',  color:'var(--warning)',  border:'1px solid #FDE68A' },
  'worth checking': { background:'var(--violet-soft)', color:'var(--violet)',   border:'1px solid #DDD6FE' },
}

function DmCard({ icon, bg, title, sub, children }: { icon:string;bg:string;title:string;sub:string;children:React.ReactNode }) {
  return (
    <div style={{ background:'var(--white)', border:'1.5px solid var(--border)', borderRadius:'12px', overflow:'hidden', marginBottom:'14px', boxShadow:'var(--shadow)' }}>
      <div style={{ padding:'13px 18px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:'12px', background:'var(--surface)' }}>
        <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px', flexShrink:0 }}>{icon}</div>
        <div>
          <h3 style={{ fontSize:'13px', fontWeight:700, color:'var(--text)' }}>{title}</h3>
          <p style={{ fontSize:'10px', color:'var(--muted)', textTransform:'uppercase', letterSpacing:'.5px', marginTop:'1px' }}>{sub}</p>
        </div>
      </div>
      {children}
    </div>
  )
}

export default function DebugMate() {
  const [err, setErr]   = useState('')
  const [code, setCode] = useState('')
  const [ctx, setCtx]   = useState('')
  const [loading, setLoading] = useState(false)
  const [apiErr, setApiErr]   = useState('')
  const [banner, setBanner]   = useState(false)
  const [result, setResult]   = useState<DebugMateResult|null>(null)

  async function run() {
    if (!err.trim()) { setBanner(true); return }
    setBanner(false); setLoading(true); setApiErr(''); setResult(null)
    try {
      let msg = `Error message:\n${err}`
      if (code) msg += `\n\nRelevant code:\n${code}`
      if (ctx)  msg += `\n\nExtra context:\n${ctx}`
      const raw = await askAI(PROMPTS.debugMate, msg)
      const parsed: DebugMateResult = JSON.parse(raw.replace(/```json|```/g,'').trim())
      setResult(parsed)
      store.push({ icon:'🎯', tool:'debugmate', preview:`DebugMate: ${err.slice(0,50).replace(/\n/,' ')}` })
    } catch(e) { setApiErr((e as Error).message) }
    setLoading(false)
  }

  if (loading) return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'10px' }}>
      <LoadingDots /><p style={{ color:'var(--muted)', fontSize:'13px' }}>Reasoning through the error…</p>
    </div>
  )

  if (result) return (
    <div style={{ flex:1, overflowY:'auto', padding:'22px' }}>
      <div style={{ maxWidth:'660px', margin:'0 auto' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'18px', gap:'8px' }}>
          <h2 style={{ fontSize:'17px', fontWeight:700, color:'var(--text)' }}>Analysis complete ✅</h2>
          <button onClick={()=>setResult(null)} style={{ background:'var(--white)', border:'1.5px solid var(--border)', color:'var(--text-sub)', padding:'7px 14px', borderRadius:'8px', fontSize:'12px', fontWeight:600, cursor:'pointer' }}>← Analyze another</button>
        </div>
        <DmCard icon="💡" bg="var(--violet-soft)" title="What this error means" sub="Plain English">
          <p style={{ fontSize:'13px', color:'var(--text-sub)', lineHeight:1.8, padding:'14px 18px' }}>{result.meaning}</p>
        </DmCard>
        <DmCard icon="🎯" bg="var(--danger-bg)" title="Most likely causes" sub="Ranked · No invented scores">
          <div style={{ padding:'0 18px' }}>
            {result.causes.map((c,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 0', borderBottom:i<result.causes.length-1?'1px solid var(--border-soft)':'none', gap:'12px' }}>
                <span style={{ fontSize:'13px', fontWeight:500, color:'var(--text)', flex:1 }}>{c.label}</span>
                <span style={{ fontSize:'10px', fontWeight:700, padding:'3px 9px', borderRadius:'20px', textTransform:'uppercase', whiteSpace:'nowrap', letterSpacing:'.4px', ...TAG[c.likelihood] }}>{c.likelihood}</span>
              </div>
            ))}
          </div>
        </DmCard>
        <DmCard icon="🔦" bg="var(--warning-bg)" title="What to check next" sub="Ordered steps">
          <div style={{ padding:'0 18px' }}>
            {result.steps.map((s,i) => (
              <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:'12px', padding:'12px 0', borderBottom:i<result.steps.length-1?'1px solid var(--border-soft)':'none' }}>
                <div style={{ width:'24px', height:'24px', borderRadius:'6px', background:'var(--violet)', color:'#fff', fontSize:'11px', fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>{i+1}</div>
                <div style={{ fontSize:'13px', color:'var(--text-sub)', lineHeight:1.6, paddingTop:'2px' }}>{s}</div>
              </div>
            ))}
          </div>
        </DmCard>
        <DmCard icon="🛠" bg="var(--success-bg)" title="Suggested fix" sub="Verify before shipping">
          <div style={{ padding:'14px 18px' }}>
            <p style={{ fontSize:'13px', color:'var(--text-sub)', lineHeight:1.75, marginBottom:result.fix_code?'12px':0 }}>{result.fix_explanation}</p>
            {result.fix_code && <pre style={{ background:'#1E1B4B', border:'1px solid #312E81', borderRadius:'8px', padding:'12px', fontFamily:'var(--mono)', fontSize:'11px', color:'#A5B4FC', lineHeight:1.7, whiteSpace:'pre-wrap', wordBreak:'break-all' }}>{result.fix_code}</pre>}
          </div>
        </DmCard>
      </div>
    </div>
  )

  return (
    <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
      <div style={{ background:'linear-gradient(135deg,var(--violet) 0%,var(--violet-dark) 100%)', padding:'22px 26px 18px', flexShrink:0 }}>
        <h1 style={{ fontSize:'22px', fontWeight:800, color:'#fff', letterSpacing:'-.5px', marginBottom:'4px' }}>🎯 DebugMate</h1>
        <p style={{ fontSize:'13px', color:'rgba(255,255,255,.8)', lineHeight:1.5 }}>Production debug companion — structured reasoning, ranked causes, ordered steps, and a fix.</p>
        <div style={{ display:'flex', marginTop:'12px', background:'rgba(255,255,255,.15)', borderRadius:'9px', overflow:'hidden', width:'fit-content' }}>
          {[['4','Outputs'],['0','Fake scores'],['100%','Transparent']].map(([n,l],i)=>(
            <div key={l} style={{ padding:'9px 16px', textAlign:'center', borderRight:i<2?'1px solid rgba(255,255,255,.2)':'none' }}>
              <div style={{ fontSize:'15px', fontWeight:800, color:'#fff' }}>{n}</div>
              <div style={{ fontSize:'10px', color:'rgba(255,255,255,.7)', fontWeight:600 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ flex:1, overflowY:'auto', padding:'22px' }}>
        <div style={{ maxWidth:'560px', margin:'0 auto', background:'var(--white)', border:'1px solid var(--border)', borderRadius:'14px', overflow:'hidden', boxShadow:'var(--shadow-md)' }}>
          <div style={{ padding:'14px 18px', borderBottom:'1px solid var(--border)', background:'var(--surface)' }}>
            <h3 style={{ fontSize:'14px', fontWeight:700, color:'var(--text)' }}>Analyze a production error</h3>
            <p style={{ fontSize:'12px', color:'var(--muted)', marginTop:'2px' }}>Paste your error and optionally code or context</p>
          </div>
          <div style={{ padding:'18px' }}>
            <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'var(--text)', marginBottom:'6px' }}>Error / stack trace <span style={{ color:'var(--violet)' }}>*</span></label>
            <textarea value={err} onChange={e=>setErr(e.target.value)} rows={5} placeholder={"TypeError: Cannot read properties of undefined (reading 'map')\n  at Dashboard.render (Dashboard.jsx:42)"} style={{ ...inputStyle, marginBottom:'12px' }} />
            <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'var(--text)', marginBottom:'6px' }}>Relevant code <span style={{ color:'var(--muted)', fontWeight:400 }}>(optional)</span></label>
            <textarea value={code} onChange={e=>setCode(e.target.value)} rows={4} placeholder="// Paste the function where the error occurs..." style={{ ...inputStyle, marginBottom:'12px' }} />
            <label style={{ display:'block', fontSize:'12px', fontWeight:700, color:'var(--text)', marginBottom:'6px' }}>Extra context <span style={{ color:'var(--muted)', fontWeight:400 }}>(optional)</span></label>
            <input type="text" value={ctx} onChange={e=>setCtx(e.target.value)} placeholder="e.g. Only happens in production after login" style={{ ...inputStyle, resize:'none', marginBottom:'14px' }} />
            {banner && <div style={{ background:'var(--danger-bg)', border:'1px solid #FECACA', borderRadius:'7px', padding:'9px 12px', color:'var(--danger)', fontSize:'12px', marginBottom:'10px' }}>Please paste an error message first.</div>}
            {apiErr && <div style={{ background:'var(--danger-bg)', border:'1px solid #FECACA', borderRadius:'7px', padding:'9px 12px', color:'var(--danger)', fontSize:'12px', marginBottom:'10px' }}>{apiErr}</div>}
            <button onClick={run} style={{ width:'100%', padding:'12px', background:'var(--violet)', color:'#fff', border:'none', borderRadius:'9px', fontSize:'14px', fontWeight:700, cursor:'pointer', boxShadow:'0 2px 8px rgba(124,58,237,.35)' }}>
              🔍 Analyze error
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
