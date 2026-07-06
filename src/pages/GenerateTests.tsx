import { useState } from 'react'
import { askAI, PROMPTS } from '../services/puter'
import { store } from '../store/store'
import { LoadingDots, EmptyState, ErrorMsg, Tag, Section, CodeBlock, CodeArea, RunBtn, Panel, PageShell } from '../components/workflow/Parts'

export default function GenerateTests() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')
  const [result, setResult] = useState<{summary:string;tests:string}|null>(null)

  async function run() {
    if (!input.trim()) return
    setLoading(true); setError(''); setResult(null)
    try {
      const text = await askAI(PROMPTS.generateTests, `Generate unit tests for:\n${input}`)
      const summary = text.match(/SUMMARY:(.*)/)?.[1]?.trim()||''
      const tests = text.match(/```[\w]*\n?([\s\S]*?)```/)?.[1]?.trim()||text
      const count = tests.split('\n').filter(l=>l.trim().startsWith('it(')||l.trim().startsWith('test(')).length
      setResult({ summary, tests })
      store.addTests(count||3)
      store.push({ icon:'🧪', tool:'generate-tests', preview:`Tests: ${input.slice(0,50).replace(/\n/,' ')}` })
    } catch(e) { setError((e as Error).message) }
    setLoading(false)
  }

  return (
    <PageShell title="🧪 Generate tests" sub="Paste a function — get a Jest/Vitest suite covering normal, edge, and failure cases.">
      <Panel label="Function to test" footer={<RunBtn onClick={run} loading={loading} label="▶ Generate tests" />}>
        <CodeArea value={input} onChange={setInput} placeholder={"function calculateTax(price: number, rate = 0.15): number {\n  if (price < 0) throw new Error('Price cannot be negative')\n  return price * rate\n}"} />
      </Panel>
      <Panel label="Generated tests">
        {loading ? <LoadingDots /> : error ? <ErrorMsg msg={error} /> : !result ? <EmptyState icon="🧪" text="Paste a function and click generate" /> : (
          <div className="fade-up">
            {result.summary&&<Section><Tag label="Coverage summary" v="info"/><p style={{fontSize:'12px',color:'var(--text-sub)',lineHeight:1.7}}>{result.summary}</p></Section>}
            <Section><Tag label="Test suite" v="success"/><CodeBlock code={result.tests}/></Section>
          </div>
        )}
      </Panel>
    </PageShell>
  )
}
