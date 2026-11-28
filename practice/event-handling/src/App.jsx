/**
 * ==============================================================================
 * App.jsx (Root Parent for Event Handling Demos)
 * ==============================================================================
 */

import BasicClick from './components/BasicClick';
import ArgumentsDemo from './components/ArgumentsDemo';
import SyntheticEventDemo from './components/SyntheticEventDemo';

function App() {
    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '850px', margin: '0 auto' }}>
            <h1>⚡ Event Handling in React</h1>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
                React uses <strong>Synthetic Events</strong> and <strong>Event Delegation</strong>. Events are written in <code>camelCase</code> (e.g. <code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>) and receive function references.
            </p>

            <div style={{
                background: '#e9ecef',
                padding: '12px 18px',
                borderRadius: '6px',
                marginBottom: '24px',
                fontSize: '0.9rem',
                borderLeft: '4px solid #007bff'
            }}>
                <strong>Under the Hood:</strong> React attaches a single global listener to <code>&lt;div id="root"&gt;</code> and intercepts all bubbling events, wrapping them in cross-browser <code>SyntheticEvent</code> objects.
            </div>

            <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #ddd' }} />

            <BasicClick />
            <ArgumentsDemo />
            <SyntheticEventDemo />
        </div>
    );
}

export default App;
