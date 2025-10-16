import AppRouter from './router/index.jsx'
import './App.css'
import { UserProvider } from './UserContext.jsx'

export default function App() {
  return (
    <UserProvider>
      <AppRouter />
    </UserProvider>
  )
}
