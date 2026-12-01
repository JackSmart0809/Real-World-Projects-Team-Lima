import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login.tsx'


export default function App() {


  return (
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/buisness" element={<Login />} />
        <Route path="/buisness/support" element={<div> support </div>} />
        <Route path="/buisness/:slug" element={<Login />} />
        <Route path="/academics" element={<Login />} />
        <Route path="/academics/support" element={<div> support </div>} />
        <Route path="/academics/:slug" element={<Login />} />
        <Route path="/admin" element={<Login />} />

    </Routes>
  )
}
