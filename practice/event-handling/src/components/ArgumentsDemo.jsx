/**
 * ==============================================================================
 * 2. ArgumentsDemo.jsx
 * ==============================================================================
 * Demonstrates:
 * - How to pass custom arguments (like ID, name) to an event handler:
 *   onClick={() => handleDelete(item.id)}
 * 
 * If you write onClick={handleDelete(item.id)}, it runs immediately on page load!
 * Wrapping in () => delays execution until the actual user click.
 */

import { useState } from 'react';

function ArgumentsDemo() {
    const [items, setItems] = useState([
        { id: 101, name: "React Basics" },
        { id: 102, name: "Node.js & Express" },
        { id: 103, name: "MongoDB & Mongoose" }
    ]);
    const [log, setLog] = useState("");

    const handleDelete = (id, name) => {
        setItems(prev => prev.filter(item => item.id !== id));
        setLog(`Deleted "${name}" (ID: ${id})`);
    };

    return (
        <div style={{
            padding: '20px',
            border: '2px solid #28a745',
            borderRadius: '8px',
            backgroundColor: '#f6fff8',
            marginBottom: '20px'
        }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#28a745' }}>2. Passing Arguments to Handlers</h3>
            <p style={{ color: '#555', fontSize: '0.9rem' }}>
                Syntax: <code>onClick={`{() => handleDelete(item.id, item.name)}`}</code>
            </p>

            {log && (
                <div style={{ padding: '8px', background: '#d4edda', color: '#155724', borderRadius: '4px', marginBottom: '10px' }}>
                    {log}
                </div>
            )}

            <ul style={{ listStyle: 'none', padding: 0 }}>
                {items.map(item => (
                    <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #ddd' }}>
                        <span><strong>{item.name}</strong> (ID: {item.id})</span>
                        {/* Inline Arrow wrapper allows passing arguments */}
                        <button 
                            onClick={() => handleDelete(item.id, item.name)}
                            style={{
                                padding: '4px 10px',
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
            {items.length === 0 && <p style={{ color: '#888' }}>All items deleted! Refresh to reset.</p>}
        </div>
    );
}

export default ArgumentsDemo;
