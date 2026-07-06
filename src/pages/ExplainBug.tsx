import { useState } from 'react'
import { askAI, PROMPTS } from '../services/puter'
import { store } from '../store/store'
import { LoadingDots, EmptyState, ErrorMsg, Tag, Section, BulletItem, CodeBlock, CodeArea, RunBtn, Panel, PageShell } from '../components/workflow/Parts'

export default function ExplainBug() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<{rootCause:string;reasons:string[];fix:string;prevention:string}|null>(null)

  async function run() {
    if (!input.trim()) return
    setLoading(true); setError(''); setResult(null)
    try {
      const text = await askAI(PROMPTS.explainBug, `Error:\n${input}`)
      const rootCause = text.match(/ROOT_CAUSE:(.*)/)?.[1]?.trim() || ''
      const reasons: string[] = []; let m: RegExpExecArray|null
      const re = /^- (.+)/gm; while ((m=re.exec(text))!==null) reasons.push(m[1])
      const fix = text.match(/```[\w]*\n?([\s\S]*?)```/)?.[1]?.trim() || ''
      const prevention = text.match(/PREVENTION:(.*)/)?.[1]?.trim() || ''
      setResult({ rootCause, reasons, fix, prevention })
      store.addIssues(reasons.length)
      store.push({ icon:'🐞', tool:'explain-bug', preview:`Bug: ${input.slice(0,50).replace(/\n/,' ')}` })
    } catch(e) { setError((e as Error).message) }
    setLoading(false)
  }

  return (
    <PageShell title="🐞 Explain bug" sub="Paste an error or stack trace — get root cause, reasons, and a fix.">
      <Panel label="Stack trace / error" footer={<RunBtn onClick={run} loading={loading} label="▶ Analyse error" />}>
        <CodeArea value={input} onChange={setInput} placeholder={"TypeError: Cannot read properties of undefined (reading 'map')\n    at Dashboard.tsx:42:18"} />
      </Panel>
      <Panel label="Analysis">
        {loading ? <LoadingDots /> : error ? <ErrorMsg msg={error} /> : !result ? <EmptyState icon="🐞" text="Paste an error and click analyse" /> : (
          <div className="fade-up">
            <Section><Tag label="Root cause" v="danger" /><p style={{ fontSize:'12px', color:'var(--danger)', lineHeight:1.7 }}>{result.rootCause}</p></Section>
            <Section><Tag label="Possible reasons" v="warning" />{result.reasons.map((r,i) => <BulletItem key={i} dot="yellow" text={r} />)}</Section>
            {result.fix && <Section><Tag label="Suggested fix" v="success" /><CodeBlock code={result.fix} /></Section>}
            {result.prevention && <Section><Tag label="Prevention" v="info" /><p style={{ fontSize:'12px', color:'var(--text-sub)', lineHeight:1.7 }}>{result.prevention}</p></Section>}
          </div>
        )}
      </Panel>
    </PageShell>
  )
}
