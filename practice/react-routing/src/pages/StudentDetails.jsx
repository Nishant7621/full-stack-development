/**
 * ==============================================================================
 * StudentDetails.jsx (Dynamic URL Parameters via useParams)
 * ==============================================================================
 * 
 * HOW useParams WORKS:
 * - In App.jsx, the route path is defined as: path="/student/:id"
 * - ":id" is a dynamic URL placeholder.
 * - useParams() extracts { id } from whatever URL the user visits.
 */

import { useParams, useNavigate } from 'react-router-dom';

function StudentDetails() {
    // Extracts 'id' matching ':id' from <Route path="/student/:id" />
    const { id } = useParams();
    const navigate = useNavigate();

    return (
        <div style={{ padding: '20px', border: '2px solid #6f42c1', borderRadius: '8px', backgroundColor: '#f8f5ff' }}>
            <h2 style={{ marginTop: 0, color: '#6f42c1' }}>🎓 Student Details (useParams)</h2>
            <p style={{ fontSize: '1.1rem' }}>
                Reading URL parameter <code>:id</code> ➔ <strong style={{ color: '#6f42c1' }}>{id}</strong>
            </p>
            <p style={{ fontSize: '0.9rem', color: '#555' }}>
                Try typing any value in the browser address bar after <code>/student/</code> (e.g. <code>/student/999</code>) and press Enter!
            </p>

            <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
                <button
                    onClick={() => navigate('/student/555')}
                    style={{
                        padding: '8px 14px',
                        backgroundColor: '#6f42c1',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Switch to ID 555 via useNavigate
                </button>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        padding: '8px 14px',
                        backgroundColor: '#6c757d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
}

export default StudentDetails;
