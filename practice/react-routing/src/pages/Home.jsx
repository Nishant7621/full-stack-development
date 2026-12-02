/**
 * ==============================================================================
 * Home.jsx (Demonstrating useNavigate & Link)
 * ==============================================================================
 * 
 * HOW useNavigate WORKS:
 * - <Link> / <NavLink> work when the user clicks text.
 * - useNavigate() lets you redirect PROGRAMMATICALLY inside JavaScript functions
 *   (e.g., after clicking a button, submitting a form, or checking login).
 */

import { Link, useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    const handleGoToDashboard = () => {
        // Imagine running validation or API logic here first...
        // Then navigate via code:
        navigate('/dashboard');
    };

    return (
        <div style={{ padding: '20px', border: '2px solid #007bff', borderRadius: '8px', backgroundColor: '#f0f7ff' }}>
            <h2 style={{ marginTop: 0, color: '#007bff' }}>🏠 Home Page</h2>
            <p>
                Notice how switching tabs in the Navbar above updates the URL <strong>without reloading the page</strong>!
            </p>

            {/* 1. Programmatic Navigation with useNavigate */}
            <div style={{ marginTop: '20px', padding: '14px', background: '#fff', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                <h4 style={{ margin: '0 0 8px 0' }}>1. Programmatic Navigation (<code>useNavigate</code>)</h4>
                <p style={{ fontSize: '0.9rem', color: '#555' }}>
                    Clicking this button calls <code>navigate(&apos;/dashboard&apos;)</code> in JavaScript:
                </p>
                <button
                    onClick={handleGoToDashboard}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Go to Dashboard via useNavigate
                </button>
            </div>

            {/* 2. Dynamic Route Links for useParams */}
            <div style={{ marginTop: '16px', padding: '14px', background: '#fff', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                <h4 style={{ margin: '0 0 8px 0' }}>2. Dynamic URL Links (<code>useParams</code>)</h4>
                <p style={{ fontSize: '0.9rem', color: '#555' }}>
                    Click a student link to pass different IDs into <code>/student/:id</code>:
                </p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <Link to="/student/101" style={{ color: '#007bff', fontWeight: 'bold' }}>View Student 101</Link>
                    <Link to="/student/202" style={{ color: '#007bff', fontWeight: 'bold' }}>View Student 202</Link>
                    <Link to="/student/nishant" style={{ color: '#007bff', fontWeight: 'bold' }}>View Student &quot;nishant&quot;</Link>
                </div>
            </div>
        </div>
    );
}

export default Home;
