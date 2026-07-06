export interface Activity {
  id: string
  icon: string
  tool: string
  preview: string
  at: Date
}

export interface DebugMateResult {
  meaning: string
  causes: { label: string; likelihood: 'most likely' | 'possible' | 'worth checking' }[]
  steps: string[]
  fix_explanation: string
  fix_code: string
}
