import { Routes, Route } from 'react-router-dom'

import AcademicsHome from '../src/pages/academics/home.tsx'
import AcademicsCard from '../src/pages/academics/AcademicPage.tsx'
import Support from '../src/pages/academics/support.tsx'

import Nav from '../components/academics/Nav.tsx'
import Footer from '../components/Footer.tsx'

export default function Academics() {
    return (
        <>
            <Nav />
                <Routes>
                    <Route path="/" element={<AcademicsHome/>} />
                    <Route path="/support" element={<Support />} />
                    <Route path="/:slug" element={<AcademicsCard />} />
                </Routes>
            <Footer />
        </>
    )
}