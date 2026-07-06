export default function TopBar() {
  return (
    <header style={{ height:'54px', background:'var(--white)', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', padding:'0 20px', gap:'12px', flexShrink:0, boxShadow:'0 1px 3px rgba(124,58,237,.06)' }}>
      <div style={{ display:'flex', alignItems:'center', gap:'9px' }}>
        <div style={{ width:'28px', height:'28px', background:'var(--violet)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px', color:'#fff', boxShadow:'0 2px 6px rgba(124,58,237,.4)' }}>⚡</div>
        <span style={{ fontWeight:700, fontSize:'15px', color:'var(--text)', letterSpacing:'-.3px' }}>AI Engineering Workspace</span>
      </div>
      <div style={{ flex:1 }} />
      <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
        <div style={{ background:'var(--violet-soft)', color:'var(--violet)', fontSize:'11px', fontWeight:600, padding:'4px 12px', borderRadius:'20px', border:'1px solid #DDD6FE' }}>
          Free via Puter.js
        </div>
        <div style={{ background:'var(--success-bg)', color:'var(--success)', fontSize:'11px', fontWeight:600, padding:'4px 12px', borderRadius:'20px', border:'1px solid #A7F3D0' }}>
          No API key needed
        </div>
      </div>
    </header>
  )
}
