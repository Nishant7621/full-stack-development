/**
 * ==============================================================================
 * UserProfile.jsx (Step 3: Consumer Component)
 * ==============================================================================
 * Notice: This component accesses 'user' and 'setUser' DIRECTLY via useContext!
 * It didn't receive them from props! No prop drilling!
 */

import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

function UserProfile() {
    // Grab user and setUser straight from UserContext!
    const { user, setUser } = useContext(UserContext);

    const toggleRole = () => {
        setUser(prev => ({
            ...prev,
            role: prev.role === 'Admin' ? 'Developer' : 'Admin'
        }));
    };

    return (
        <div style={{
            padding: '16px',
            border: '2px solid #28a745',
            borderRadius: '8px',
            backgroundColor: '#f6fff8',
            marginTop: '10px'
        }}>
            <h4 style={{ margin: '0 0 8px 0', color: '#28a745' }}>Deep Child: UserProfile.jsx</h4>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Role:</strong> <span style={{ color: '#007bff', fontWeight: 'bold' }}>{user.role}</span></p>

            <button 
                onClick={toggleRole}
                style={{
                    padding: '8px 14px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                Switch Role via Context
            </button>
        </div>
    );
}

export default UserProfile;
