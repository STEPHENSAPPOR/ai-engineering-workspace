import { useState } from 'react'
import { askAI, PROMPTS } from '../services/puter'
import { store } from '../store/store'
import { LoadingDots, EmptyState, ErrorMsg, Tag, Section, BulletItem, CodeBlock, ScoreBar, CodeArea, RunBtn, Panel, PageShell } from '../components/workflow/Parts'

export default function ReviewCode() {
  const [input, setInput] = useState('')
  const [lang, setLang]   = useState('TypeScript')
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')
  const [result, setResult] = useState<{issues:string[];suggestions:string[];improved:string;score:number}|null>(null)

  async function run() {
    if (!input.trim()) return
    setLoading(true); setError(''); setResult(null)
    try {
      const text = await askAI(PROMPTS.reviewCode, `Language: ${lang}\n\nCode:\n${input}`)
      const issues: string[] = []; const suggestions: string[] = []; let m: RegExpExecArray|null
      const iSec = text.match(/ISSUES:([\s\S]*?)(?=SUGGESTIONS:|$)/)?.[1]||''
      const sSec = text.match(/SUGGESTIONS:([\s\S]*?)(?=IMPROVED:|SCORE:|$)/)?.[1]||''
      const re1=/^- (.+)/gm; while((m=re1.exec(iSec))!==null) issues.push(m[1])
      const re2=/^- (.+)/gm; while((m=re2.exec(sSec))!==null) suggestions.push(m[1])
      const improved = text.match(/```[\w]*\n?([\s\S]*?)```/)?.[1]?.trim()||''
      const score = parseFloat(text.match(/SCORE:\s*([\d.]+)/)?.[1]||'7')
      setResult({ issues, suggestions, improved, score })
      store.addIssues(issues.length)
      store.push({ icon:'🔍', tool:'review-code', preview:`Review: ${input.slice(0,50).replace(/\n/,' ')}` })
    } catch(e) { setError((e as Error).message) }
    setLoading(false)
  }

  const langSel = (
    <select value={lang} onChange={e=>setLang(e.target.value)} style={{ marginLeft:'auto', background:'var(--bg)', border:'1px solid var(--border)', color:'var(--text-sub)', fontSize:'11px', padding:'3px 8px', borderRadius:'6px', outline:'none' }}>
      {['JavaScript','TypeScript','Python','Go','Rust','Other'].map(l=><option key={l}>{l}</option>)}
    </select>
  )

  return (
    <PageShell title="🔍 Review code" sub="Paste your code — get issues, suggestions, an improved version, and a quality score.">
      <Panel label="Your code" extra={langSel} footer={<RunBtn onClick={run} loading={loading} label="▶ Review code" />}>
        <CodeArea value={input} onChange={setInput} placeholder={"function login(user) {\n  if(user.password == '123') {\n    return true\n  }\n}"} />
      </Panel>
      <Panel label="Review results">
        {loading ? <LoadingDots /> : error ? <ErrorMsg msg={error} /> : !result ? <EmptyState icon="🔍" text="Paste code and click review" /> : (
          <div className="fade-up">
            <Section><Tag label="Issues found" v="danger" />{result.issues.length===0?<BulletItem dot="green" text="No major issues found"/>:result.issues.map((x,i)=><BulletItem key={i} dot="red" text={x}/>)}</Section>
            <Section><Tag label="Suggestions" v="info" />{result.suggestions.map((x,i)=><BulletItem key={i} dot="violet" text={x}/>)}</Section>
            {result.improved&&<Section><Tag label="Improved version" v="success"/><CodeBlock code={result.improved}/></Section>}
            <Section><Tag label="Quality score" v="info"/><ScoreBar score={result.score}/></Section>
          </div>
        )}
      </Panel>
    </PageShell>
  )
}
