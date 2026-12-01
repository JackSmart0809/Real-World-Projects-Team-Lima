import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login.tsx'


export default function App() {


  return (
    <Routes>
        <Route path="/" element={<Login />} />

    </Routes>
  )
}
