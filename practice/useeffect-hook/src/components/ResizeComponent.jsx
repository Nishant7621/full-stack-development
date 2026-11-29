/**
 * ==============================================================================
 * 3. ResizeComponent.jsx (Window Event Listener + Cleanup)
 * ==============================================================================
 * Direct implementation from Image 3:
 * - Listens to browser 'resize' event on window.
 * - Updates windowWidth state in real time.
 * - CLEANUP: Returns () => window.removeEventListener('resize', handleResize)
 *   so orphan listeners aren't left behind when the component unmounts!
 */

import { useState, useEffect } from 'react';

function ResizeComponent() {
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);

        console.log("Event Listener Added");
        window.addEventListener('resize', handleResize);

        // Cleanup: remove the event listener on unmount
        return () => {
            console.log("Event Listener removed (Resize cleanup executed)");
            window.removeEventListener('resize', handleResize);
        };
    }, []); // Runs setup on 1st render, cleanup on unmount

    return (
        <div style={{
            padding: '16px',
            border: '2px solid #fd7e14',
            borderRadius: '8px',
            backgroundColor: '#fff9f5',
            marginBottom: '16px'
        }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#fd7e14' }}>Image 3: Window Resize with Cleanup</h3>
            <h2 style={{ margin: '0 0 8px 0' }}>Window width: {windowWidth}px</h2>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#555' }}>
                Try resizing your browser window! The width updates live. When unmounted, the listener is cleanly removed.
            </p>
        </div>
    );
}

export default ResizeComponent;
