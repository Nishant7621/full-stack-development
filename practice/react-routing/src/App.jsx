/**
 * ==============================================================================
 * App.jsx (Router Configuration: BrowserRouter, Routes, Route)
 * ==============================================================================
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Dashboard, { Courses, Reports } from './pages/Dashboard';
import StudentDetails from './pages/StudentDetails';
import NotFound from './pages/NotFound';

function App() {
    return (
        // 1. BrowserRouter listens to URL changes in the browser
        <BrowserRouter>
            <div style={{ maxWidth: '850px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
                <h1 style={{ marginBottom: '6px' }}>🧭 React Router DOM Complete Demo</h1>
                <p style={{ color: '#64748b', marginTop: 0 }}>
                    Covers: <code>BrowserRouter</code>, <code>Routes</code>, <code>Route</code>, <code>NavLink</code>, <code>Link</code>, <code>useParams</code>, <code>useNavigate</code>, <code>Outlet</code>, and <code>404 *</code>.
                </p>

                {/* Persistent Navbar rendered on every route */}
                <Navbar />

                {/* 2. Routes renders the first Route matching the current URL */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />

                    {/* Dynamic route parameter ':id' read via useParams() */}
                    <Route path="/student/:id" element={<StudentDetails />} />

                    {/* Nested routes rendered inside Dashboard's <Outlet /> */}
                    <Route path="/dashboard" element={<Dashboard />}>
                        <Route index element={<p style={{ margin: 0, color: '#666' }}>Select Courses or Reports above.</p>} />
                        <Route path="courses" element={<Courses />} />
                        <Route path="reports" element={<Reports />} />
                    </Route>

                    {/* Wildcard 404 fallback route */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
