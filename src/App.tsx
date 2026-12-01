import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login.tsx'

import Business from '../routes/Business.tsx'
import Academics from '../routes/Academics.tsx'
import Admin from '../routes/Admin.tsx'

export default function App() {


  return (
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/business/*" element={<Business />} />
        <Route path="/academics/*" element={<Academics />} />
        <Route path="/admin/*" element={<Admin />} />

    </Routes>
  )
}
