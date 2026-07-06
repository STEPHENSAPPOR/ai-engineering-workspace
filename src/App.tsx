import { Routes, Route } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import Overview from './pages/Overview'
import ExplainBug from './pages/ExplainBug'
import ReviewCode from './pages/ReviewCode'
import GenerateTests from './pages/GenerateTests'
import DebugMate from './pages/DebugMate'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/"               element={<Overview />} />
        <Route path="/explain-bug"    element={<ExplainBug />} />
        <Route path="/review-code"    element={<ReviewCode />} />
        <Route path="/generate-tests" element={<GenerateTests />} />
        <Route path="/debugmate"      element={<DebugMate />} />
        <Route path="*"               element={<Overview />} />
      </Route>
    </Routes>
  )
}
