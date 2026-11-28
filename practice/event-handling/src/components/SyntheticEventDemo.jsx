/**
 * ==============================================================================
 * 3. SyntheticEventDemo.jsx
 * ==============================================================================
 * Demonstrates:
 * - The SyntheticEvent object (e / event)
 * - Reading input values: e.target.value
 * - Form submission and stopping page refresh: e.preventDefault()
 */

import { useState } from 'react';

function SyntheticEventDemo() {
    const [name, setName] = useState("");
    const [submittedData, setSubmittedData] = useState(null);

    const handleFormSubmit = (e) => {
        // e is the SyntheticEvent wrapper provided by React
        e.preventDefault(); // 🛑 Stops standard browser reload so state isn't lost!
        setSubmittedData(name);
    };

    return (
        <div style={{
            padding: '20px',
            border: '2px solid #fd7e14',
            borderRadius: '8px',
            backgroundColor: '#fff9f5',
            marginBottom: '20px'
        }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#fd7e14' }}>3. SyntheticEvent & e.preventDefault()</h3>
            
            <form onSubmit={handleFormSubmit}>
                <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem' }}>
                        Type something (calls <code>onChange</code> and reads <code>e.target.value</code>):
                    </label>
                    <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter text..." 
                        style={{
                            width: '90%',
                            padding: '8px',
                            borderRadius: '4px',
                            border: '1px solid #ccc'
                        }}
                    />
                </div>

                <button 
                    type="submit"
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#fd7e14',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Submit Form (e.preventDefault())
                </button>
            </form>

            {submittedData && (
                <div style={{ marginTop: '12px', padding: '10px', background: '#ffe8d6', borderRadius: '4px', color: '#a04000' }}>
                    ✅ <strong>Submitted without page reload:</strong> {submittedData}
                </div>
            )}
        </div>
    );
}

export default SyntheticEventDemo;
