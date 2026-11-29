/**
 * ==============================================================================
 * 2. DataFetcher.jsx (API Fetching)
 * ==============================================================================
 * Direct implementation from Image 2:
 * - Fetches posts from jsonplaceholder API.
 * - Shows loading state while request is in flight.
 * - Dependency array [] ensures fetch runs ONLY ONCE on initial mount.
 */

import { useState, useEffect } from 'react';

function DataFetcher() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
            .then(response => response.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching data:", err);
                setLoading(false);
            });
    }, []); // Runs only on 1st render

    return (
        <div style={{
            padding: '16px',
            border: '2px solid #28a745',
            borderRadius: '8px',
            backgroundColor: '#f6fff8',
            marginBottom: '16px'
        }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#28a745' }}>Image 2: API Data Fetcher</h3>
            
            {loading ? (
                <h4 style={{ color: '#007bff' }}>Loading posts...</h4>
            ) : (
                <ul style={{ paddingLeft: '20px', margin: '8px 0' }}>
                    {data.map(post => (
                        <li key={post.id} style={{ marginBottom: '6px' }}>
                            <strong>{post.title}</strong>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default DataFetcher;
