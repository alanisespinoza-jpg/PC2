import { AuthProvider } from "./components/auth/AuthProvider"
import { Route, Routes } from "react-router-dom"
import { ProtectedRoute } from "./routes/ProtectedRoute"
import { Layout } from "./layouts/Layout"
import { LayoutLogin } from "./layouts/LayoutLogin"
import Register from "./Pages/Register"
import Login from "./Pages/Login"

function App() {
  const NotFound = () => <h1>Pagina no encontrada</h1>

  return (
    <AuthProvider>
      <Routes>
        <Route element={<LayoutLogin />}>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/" element={<Login />} />
        </Route>
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
        </Route>
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
