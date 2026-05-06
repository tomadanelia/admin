import { useEffect } from "react"
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/shadcn-studio/blocks/navbar-component-07/navbar-component-07"
import useUIStore from "./store/ui-store"
import AuthReg from "../pages/authmain/register/authreg"
import AuthLog from "../pages/authmain/authlogpapa/mauthlog"
import AuthVerify from "../pages/authmain/codeVerification"
import AuthLoginVerify from "../pages/authmain/codeLoginVerification"
import AdminDashboard from "../pages/admin/admin"
import useAuthStore from "./store/AuthStore"
import ResetPassword from "../pages/authmain/password/reset"
import ForgotPassword from "../pages/authmain/password/forgot"
import api from "./lib/axios"

const App: React.FC = () => {
  const setLogos = useUIStore((state) => state.setLogos)
  const fetchUser = useAuthStore((state) => state.fetchUser) 
  useEffect(() => {
    api.get("/api/settings/logos")
      .then((res) => {
        const { logo_light, logo_dark } = res.data
        if (logo_light && logo_dark) {
          setLogos(logo_dark + "?v=k", logo_light + "?v=k")
        }
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])



  return (
    <div className="app-shell h-screen overflow-hidden flex flex-col">
    <div className="shrink-0 h-16 w-full z-50">
          <Navbar />
      </div>

      <div className="page-content h-[calc(100vh-64px)] flex-1 min-h-0 overflow-y-auto relative bg-background">
        <Routes>
          <Route path="/admin/admin-panel/28292" element={<AdminDashboard />} />
          <Route path="/authentication">
            <Route path="login" element={<AuthLog />} />
            <Route path="register" element={<AuthReg />} />
            <Route path="verify" element={<AuthVerify />} />
            <Route path="login-verify" element={<AuthLoginVerify />} />
            <Route path="reset-password" element={<ResetPassword />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
          </Route>
        </Routes>
      </div>
    </div>
  )
}

export default App