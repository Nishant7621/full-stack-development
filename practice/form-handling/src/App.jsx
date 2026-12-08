/**
 * ==============================================================================
 * App.jsx (Form Handling Practice: React Hook Form + Controlled Form)
 * ==============================================================================
 */

import HookFormDemo from './components/HookFormDemo';
import ControlledFormDemo from './components/ControlledFormDemo';
import './App.css';

function App() {
    return (
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '30px 20px', fontFamily: 'sans-serif' }}>
            <h1 style={{ marginBottom: '6px' }}>📝 Form Handling in React</h1>
            <p style={{ color: '#475569', marginTop: 0, marginBottom: '24px' }}>
                Comparing <strong>React Hook Form (useForm)</strong> vs. traditional <strong>Controlled Components (useState)</strong>.
            </p>

            <HookFormDemo />
            <ControlledFormDemo />
        </div>
    );
}

export default App;
