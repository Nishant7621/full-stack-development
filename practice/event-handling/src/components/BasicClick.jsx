/**
 * ==============================================================================
 * 1. BasicClick.jsx
 * ==============================================================================
 * Demonstrates:
 * - Reference vs Invocation (Golden Rule):
 *   onClick={handleClick}   -> PASSES REFERENCE (Runs only on click)
 *   onClick={handleClick()} -> BUG! Invokes immediately on render
 */

import { useState } from 'react';

function BasicClick() {
    const [message, setMessage] = useState("Click the button to test event handling!");
    const [clickCount, setClickCount] = useState(0);

    const handleSimpleClick = () => {
        setClickCount(prev => prev + 1);
        setMessage(`Button clicked! Total clicks: ${clickCount + 1}`);
    };

    return (
        <div style={{
            padding: '20px',
            border: '2px solid #007bff',
            borderRadius: '8px',
            backgroundColor: '#f0f7ff',
            marginBottom: '20px'
        }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#007bff' }}>1. Basic Click (Reference vs Invocation)</h3>
            <p style={{ margin: '0 0 12px 0', color: '#333' }}><strong>Status:</strong> {message}</p>
            
            {/* PASSING REFERENCE: onClick={handleSimpleClick} */}
            <button 
                onClick={handleSimpleClick}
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
                Click Me (onClick={'{handleSimpleClick}'})
            </button>
        </div>
    );
}

export default BasicClick;
