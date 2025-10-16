import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MobileShell from '../components/MobileShell/MobileShell.jsx'
import Welcome from '../pages/Welcome/Welcome.jsx'
import Login from '../pages/Auth/Login.jsx'
import Signup from '../pages/Auth/Signup.jsx'
import AccountSettings from '../pages/Settings/AccountSettings.jsx'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <div className="app-bg">
        <MobileShell>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/settings" element={<AccountSettings />} />
          </Routes>
        </MobileShell>
      </div>
    </BrowserRouter>
  )
}
