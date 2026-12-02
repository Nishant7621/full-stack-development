/**
 * ==============================================================================
 * Dashboard.jsx (Nested Routes & <Outlet />)
 * ==============================================================================
 * 
 * HOW <Outlet /> WORKS:
 * - When a parent route (/dashboard) has child routes (/dashboard/courses,
 *   /dashboard/reports), <Outlet /> acts as the placeholder where the matching
 *   child route renders inside Dashboard!
 */

import { NavLink, Outlet } from 'react-router-dom';

function Dashboard() {
    return (
        <div style={{ padding: '20px', border: '2px solid #fd7e14', borderRadius: '8px', backgroundColor: '#fff9f5' }}>
            <h2 style={{ marginTop: 0, color: '#fd7e14' }}>📊 Dashboard (Nested Routes &amp; Outlet)</h2>
            <p style={{ color: '#555' }}>
                Click the sub-tabs below to render nested child routes inside <code>&lt;Outlet /&gt;</code>:
            </p>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                <NavLink
                    to="/dashboard/courses"
                    style={({ isActive }) => ({
                        padding: '6px 12px',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        backgroundColor: isActive ? '#fd7e14' : '#ffe8d6',
                        color: isActive ? '#fff' : '#a04000',
                        fontWeight: 'bold'
                    })}
                >
                    Courses Tab
                </NavLink>

                <NavLink
                    to="/dashboard/reports"
                    style={({ isActive }) => ({
                        padding: '6px 12px',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        backgroundColor: isActive ? '#fd7e14' : '#ffe8d6',
                        color: isActive ? '#fff' : '#a04000',
                        fontWeight: 'bold'
                    })}
                >
                    Reports Tab
                </NavLink>
            </div>

            {/* Child route components render right here */}
            <div style={{ padding: '14px', background: '#fff', borderRadius: '6px', border: '1px dashed #fd7e14' }}>
                <Outlet />
            </div>
        </div>
    );
}

export function Courses() {
    return (
        <div>
            <h4 style={{ margin: '0 0 6px 0' }}>📚 My Courses (Nested Route: /dashboard/courses)</h4>
            <p style={{ margin: 0, color: '#555' }}>React 19, Node.js, Express, MongoDB (MERN Stack)</p>
        </div>
    );
}

export function Reports() {
    return (
        <div>
            <h4 style={{ margin: '0 0 6px 0' }}>📈 Progress Reports (Nested Route: /dashboard/reports)</h4>
            <p style={{ margin: 0, color: '#555' }}>Completed Topics: Props, State Lifting, Hooks, Routing!</p>
        </div>
    );
}

export default Dashboard;
