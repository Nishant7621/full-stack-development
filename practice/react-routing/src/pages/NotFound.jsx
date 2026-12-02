/**
 * ==============================================================================
 * NotFound.jsx (Wildcard 404 Route: path="*")
 * ==============================================================================
 */

import { useNavigate } from 'react-router-dom';

function NotFound() {
    const navigate = useNavigate();

    return (
        <div style={{ padding: '24px', border: '2px solid #dc3545', borderRadius: '8px', backgroundColor: '#fff5f5', textAlign: 'center' }}>
            <h2 style={{ marginTop: 0, color: '#dc3545' }}>404 - Page Not Found</h2>
            <p style={{ color: '#555' }}>
                No route matched this URL, so the wildcard <code>&lt;Route path=&quot;*&quot; /&gt;</code> caught it!
            </p>
            <button
                onClick={() => navigate('/')}
                style={{
                    padding: '8px 16px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                Return Home
            </button>
        </div>
    );
}

export default NotFound;
