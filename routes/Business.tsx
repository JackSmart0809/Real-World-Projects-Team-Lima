import { Routes, Route } from 'react-router-dom'

export default function Business() {
    return (
        <>
            <Routes>
                <Route path="/" element={<h1> Business </h1>} />
                <Route path="/support" element={<h1> support </h1>} />
                <Route path="/:slug" element={<h1> card </h1>} />
            </Routes>
        </>
    )
}