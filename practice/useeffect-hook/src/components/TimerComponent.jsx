/**
 * ==============================================================================
 * 1. TimerComponent.jsx (Timer with Cleanup)
 * ==============================================================================
 * Direct implementation from Image 1:
 * - Starts setInterval when component mounts.
 * - Increments seconds state using functional updater (prevSeconds => prevSeconds + 1).
 * - CLEANUP: Returns () => clearInterval(intervalId) which runs when component unmounts!
 */

import { useState, useEffect } from 'react';

function TimerComponent() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        // Setup: Start interval timer
        const intervalId = setInterval(() => {
            console.log("setInterval executed");
            setSeconds(prevSeconds => prevSeconds + 1);
        }, 1000);

        // Cleanup: Runs when component unmounts to prevent memory leak
        return () => {
            console.log("Time to stop (Timer cleanup executed)");
            clearInterval(intervalId);
        };
    }, []); // [] runs setup on mount, cleanup on unmount

    return (
        <div style={{
            padding: '16px',
            border: '2px solid #007bff',
            borderRadius: '8px',
            backgroundColor: '#f0f7ff',
            marginBottom: '16px'
        }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#007bff' }}>Image 1: Timer with Cleanup</h3>
            <h2 style={{ margin: '0 0 8px 0' }}>Seconds: {seconds}</h2>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#555' }}>
                Open browser console: notice <code>setInterval executed</code> every second. When you toggle this component off, <code>Time to stop</code> runs and stops the timer!
            </p>
        </div>
    );
}

export default TimerComponent;
