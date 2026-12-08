import { useState } from 'react'
import Login from './component/Login'
import Register from './component/Register'
import Dashboard from './component/Dashboard'

function App() {
  const [page, setPage] = useState('login')

  if (page === 'register') {
    return <Register onSwitch={() => setPage('login')} />
  }

  if (page === 'dashboard') {
    return <Dashboard onLogout={() => setPage('login')} />
  }

  return (
    <Login
      onLogin={() => setPage('dashboard')}
      onSwitchToRegister={() => setPage('register')}
    />
  )
}

export default App