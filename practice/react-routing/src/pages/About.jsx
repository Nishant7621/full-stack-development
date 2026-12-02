/**
 * ==============================================================================
 * About.jsx
 * ==============================================================================
 */

import { useNavigate } from 'react-router-dom';

function About() {
    const navigate = useNavigate();

    return (
        <div style={{ padding: '20px', border: '2px solid #28a745', borderRadius: '8px', backgroundColor: '#f6fff8' }}>
            <h2 style={{ marginTop: 0, color: '#28a745' }}>ℹ️ About React Routing (SPA)</h2>
            <p style={{ lineHeight: '1.6', color: '#333' }}>
                In a traditional website, clicking <code>&lt;a href=&quot;/about&quot;&gt;</code> asks the server for a new HTML page and reloads the entire browser, erasing all React state.
            </p>
            <p style={{ lineHeight: '1.6', color: '#333' }}>
                With <strong>React Router</strong> (<code>Link</code>, <code>NavLink</code>, <code>useNavigate</code>), the URL changes in the address bar and React swaps only the needed component instantaneously.
            </p>

            <button
                onClick={() => navigate(-1)}
                style={{
                    marginTop: '10px',
                    padding: '8px 14px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                ⬅ Go Back (navigate(-1))
            </button>
        </div>
    );
}

export default About;
