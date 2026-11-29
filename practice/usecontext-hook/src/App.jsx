/**
 * ==============================================================================
 * App.jsx (Step 2: Provide the Context at the Top Level)
 * ==============================================================================
 */

import { useState } from 'react';
import { UserContext } from './context/UserContext';
import { Layout } from './components/IntermediateComponents';

function App() {
    const [user, setUser] = useState({ name: "Nishant", role: "Admin" });

    return (
        // Wrap the component tree with UserContext.Provider
        <UserContext.Provider value={{ user, setUser }}>
            <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '850px', margin: '0 auto' }}>
                <h1>🌐 useContext Hook (Eliminating Prop Drilling)</h1>
                <p style={{ color: '#555', lineHeight: '1.6' }}>
                    <code>useContext</code> provides global state. It teleports data directly from <code>App.jsx</code> down to <code>UserProfile.jsx</code> without drilling props through <code>Layout</code>, <code>Sidebar</code>, or <code>DashboardPanel</code>!
                </p>

                <div style={{
                    background: '#e7f1ff',
                    borderLeft: '4px solid #007bff',
                    padding: '12px 18px',
                    borderRadius: '4px',
                    marginBottom: '20px'
                }}>
                    <strong>Current Global Context State in App.jsx:</strong><br/>
                    User: <code>{user.name}</code> | Role: <code>{user.role}</code>
                </div>

                {/* Notice: No props passed into Layout! */}
                <Layout />
            </div>
        </UserContext.Provider>
    );
}

export default App;
