import { useState, useEffect } from 'react'
import { fetchJobs, postJob as apiPostJob } from './api'
import { C } from './constants'
import Header from './components/Header'
import { JobBoard, JobDetail } from './components/teen/JobBoard'
import { DocumentChecklist, WorkPermitGuide } from './components/teen/Checklist'
import { PermitKit } from './components/teen/PermitKit'
import { EmployerHome, JDAnalyzer, PostJobForm, SuccessScreen } from './components/employer/Employer'
import { EmployerAuth, EmployerTopBar } from './components/employer/Auth'
import { HireATeen } from './components/employer/HireATeen'

function TeenApp({ jobs, loading }) {
  const [view, setView] = useState('board')
  const [selectedJob, setSelectedJob] = useState(null)
  const [checked, setChecked] = useState({})

  const toggle = id => setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  const selectJob = job => { setSelectedJob(job); setView('detail') }

  if (view === 'detail' && selectedJob) {
    return <JobDetail job={selectedJob} onBack={() => setView('board')} onChecklist={() => setView('checklist')} />
  }
  if (view === 'checklist') {
    return <DocumentChecklist checked={checked} toggle={toggle} onBack={() => setView('board')} onPermit={() => setView('permit')} />
  }
  if (view === 'permit') {
    return <WorkPermitGuide onBack={() => setView('checklist')} />
  }
  if (view === 'permitkit') {
    return <PermitKit onBack={() => setView('board')} />
  }

  return (
    <JobBoard
      jobs={jobs}
      loading={loading}
      onSelect={selectJob}
      onChecklist={() => setView('checklist')}
      onPermit={() => setView('permit')}
      onPermitKit={() => setView('permitkit')}
    />
  )
}

function EmployerApp({ onJobPosted, token }) {
  const [view, setView] = useState('home')
  const [analysis, setAnalysis] = useState(null)
  const [jdText, setJdText] = useState('')

  const handleAnalyzed = (result, jd) => {
    setAnalysis(result)
    setJdText(jd)
    setView('post')
  }

  const handlePost = async job => {
    await apiPostJob(job, token)
    onJobPosted()
    setView('success')
  }

  if (view === 'analyze')   return <JDAnalyzer onBack={() => setView('home')} onAnalyzed={handleAnalyzed} token={token} />
  if (view === 'post')      return <PostJobForm analysis={analysis} jdText={jdText} onPost={handlePost} onBack={() => setView('analyze')} />
  if (view === 'success')   return <SuccessScreen onReset={() => setView('home')} />
  if (view === 'hireateen') return <HireATeen onBack={() => setView('home')} />
  return <EmployerHome onStart={() => setView('analyze')} onHireATeen={() => setView('hireateen')} />
}

export default function App() {
  const [mode, setMode] = useState('teen')
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [backendDown, setBackendDown] = useState(false)

  const [token, setToken] = useState(() => localStorage.getItem('rvaworks_token') || null)
  const [employer, setEmployer] = useState(() => {
    try { return JSON.parse(localStorage.getItem('rvaworks_employer') || 'null') }
    catch { return null }
  })

  const loadJobs = async () => {
    try {
      setLoading(true)
      const data = await fetchJobs()
      setJobs(data)
      setBackendDown(false)
    } catch {
      setBackendDown(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadJobs() }, [])

  const handleAuth = (tok, emp) => {
    setToken(tok)
    setEmployer(emp)
  }

  const handleLogout = () => {
    localStorage.removeItem('rvaworks_token')
    localStorage.removeItem('rvaworks_employer')
    setToken(null)
    setEmployer(null)
  }

  const renderEmployer = () => {
    if (!token) return <EmployerAuth onAuth={handleAuth} />
    return (
      <>
        <EmployerTopBar employer={employer} onLogout={handleLogout} />
        <EmployerApp onJobPosted={loadJobs} token={token} />
      </>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F7F2EA' }}>
      <Header mode={mode} setMode={setMode} />
      {backendDown && (
        <div style={{ background: '#A84B2F', color: '#fff', textAlign: 'center', padding: '10px 16px', fontSize: 13 }}>
          ⚠️ Backend not running — start it with <code style={{ background: '#0003', padding: '2px 6px', borderRadius: 4 }}>npm run dev</code> inside the <code style={{ background: '#0003', padding: '2px 6px', borderRadius: 4 }}>server/</code> folder.
        </div>
      )}
      {mode === 'teen'
        ? <TeenApp jobs={jobs} loading={loading} />
        : renderEmployer()
      }
    </div>
  )
}
