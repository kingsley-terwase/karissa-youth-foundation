import { HomePage } from "../Pages/Public"
import { Routes, Route } from "react-router-dom"
import { DashboardPage } from "../Pages/Admin"

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashboardPage/>} />
    </Routes>
  )
}

export default AdminRoutes
