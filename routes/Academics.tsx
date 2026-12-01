import { Routes, Route } from 'react-router-dom'
import Nav from '../components/academics/Nav.tsx'
import Footer from '../components/Footer.tsx'

export default function Academics() {
    return (
        <>
            <Nav />
                <Routes>
                    <Route path="/" element={<h1> Academics </h1>} />
                    <Route path="/support" element={<h1> support </h1>} />
                    <Route path="/:slug" element={<h1> card </h1>} />
                </Routes>
            <Footer />
        </>
    )
}