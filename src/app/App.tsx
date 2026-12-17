import { AuthProvider } from "./providers/AuthProvider"
import AppRouter from "./routing"

const App = () => {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  )
}

export default App
