/**
 * ==============================================================================
 * IntermediateComponents.jsx (Demonstrating NO Prop Drilling)
 * ==============================================================================
 * Look at Layout, Sidebar, and DashboardPanel below:
 * NONE of them accept or pass any user props!
 * They stay 100% clean, while UserProfile grabs the data from context!
 */

import UserProfile from './UserProfile';

export function DashboardPanel() {
    return (
        <div style={{ padding: '12px', border: '1px dashed #fd7e14', borderRadius: '6px', background: '#fff9f5' }}>
            <h5 style={{ margin: '0 0 6px 0', color: '#fd7e14' }}>Level 3: DashboardPanel.jsx (No props handled here!)</h5>
            <UserProfile />
        </div>
    );
}

export function Sidebar() {
    return (
        <div style={{ padding: '12px', border: '1px dashed #007bff', borderRadius: '6px', background: '#f0f7ff', marginTop: '10px' }}>
            <h5 style={{ margin: '0 0 6px 0', color: '#007bff' }}>Level 2: Sidebar.jsx (No props handled here!)</h5>
            <DashboardPanel />
        </div>
    );
}

export function Layout() {
    return (
        <div style={{ padding: '16px', border: '2px solid #6c757d', borderRadius: '8px', background: '#f8f9fa' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>Level 1: Layout.jsx (No props handled here!)</h4>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
                Normally, with prop drilling, Layout would have to receive and pass user down. With useContext, Layout doesn't even know user exists!
            </p>
            <Sidebar />
        </div>
    );
}
