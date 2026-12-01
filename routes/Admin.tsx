// this ones unecessary but it keeps the convention

import { Routes, Route } from 'react-router-dom'

export default function Admin() {
    return (
        <>
            <Routes>
                <Route path="/" element={<h1> Admin </h1>} />
            </Routes>
        </>
    )
}