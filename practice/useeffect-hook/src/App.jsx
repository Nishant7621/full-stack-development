/**
 * ==============================================================================
 * App.jsx (Root Parent for useEffect Hook Demos)
 * ==============================================================================
 * Includes toggles so you can MOUNT and UNMOUNT the Timer and Resize components
 * and clearly see the cleanup function run in the browser console!
 */

import { useState } from 'react';
import TimerComponent from './components/TimerComponent';
import DataFetcher from './components/DataFetcher';
import ResizeComponent from './components/ResizeComponent';

function App() {
    const [showTimer, setShowTimer] = useState(true);
    const [showResize, setShowResize] = useState(true);

    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '850px', margin: '0 auto' }}>
            <h1>🎣 The useEffect Hook & Cleanup Demo</h1>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
                <code>useEffect</code> runs side effects after render. If your effect starts a timer or adds a listener, return a <strong>cleanup function</strong> to avoid memory leaks when the component unmounts.
            </p>

            <div style={{
                background: '#e9ecef',
                padding: '12px 18px',
                borderRadius: '6px',
                marginBottom: '24px',
                fontSize: '0.9rem',
                borderLeft: '4px solid #007bff'
            }}>
                💡 <strong>Test Unmounting & Cleanup:</strong> Use the buttons below to hide components. Open your DevTools Console (F12) to see <code>"Time to stop"</code> and <code>"Event Listener removed"</code> execute automatically!
            </div>

            <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #ddd' }} />

            {/* Toggle Timer Component */}
            <div style={{ marginBottom: '10px' }}>
                <button 
                    onClick={() => setShowTimer(!showTimer)}
                    style={{ padding: '6px 14px', cursor: 'pointer', marginBottom: '10px' }}
                >
                    {showTimer ? 'Unmount (Hide) Timer' : 'Mount (Show) Timer'}
                </button>
                {showTimer ? <TimerComponent /> : <p style={{ color: '#888', fontStyle: 'italic' }}>Timer unmounted — cleanup stopped the interval!</p>}
            </div>

            <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #ddd' }} />

            {/* Toggle Resize Component */}
            <div style={{ marginBottom: '10px' }}>
                <button 
                    onClick={() => setShowResize(!showResize)}
                    style={{ padding: '6px 14px', cursor: 'pointer', marginBottom: '10px' }}
                >
                    {showResize ? 'Unmount (Hide) Resize Listener' : 'Mount (Show) Resize Listener'}
                </button>
                {showResize ? <ResizeComponent /> : <p style={{ color: '#888', fontStyle: 'italic' }}>Resize unmounted — cleanup removed the window event listener!</p>}
            </div>

            <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #ddd' }} />

            {/* API Fetcher Component */}
            <DataFetcher />
        </div>
    );
}

export default App;
