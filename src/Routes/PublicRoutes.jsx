import Layout from "../Layout/Layout"
import { HomePage } from "../Pages/Public"
import { Routes, Route } from "react-router-dom"
const PublicRoutes = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Layout>
  )
}

export default PublicRoutes
