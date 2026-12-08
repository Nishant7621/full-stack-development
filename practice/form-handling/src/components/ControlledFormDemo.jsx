/**
 * ==============================================================================
 * 2. ControlledFormDemo.jsx (Traditional useState Controlled Form)
 * ==============================================================================
 * Interview comparison against React Hook Form:
 * - React's useState is the "Single Source of Truth" for input values.
 * - Uses single handleChange with computed property [name]: value.
 * - Handles checkboxes via e.target.checked.
 * - Manually calls e.preventDefault() inside handleSubmit.
 */

import { useState } from 'react';

function ControlledFormDemo() {
    const [formData, setFormData] = useState({
        name: '',
        role: 'developer',
        agreeTerms: false,
    });
    const [errors, setErrors] = useState({});
    const [savedMessage, setSavedMessage] = useState('');

    // Single scalable handler for multiple input types
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            // Computed property key [name] updates only the changed field
            [name]: type === 'checkbox' ? checked : value,
        }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Name cannot be empty';
        }
        if (!formData.agreeTerms) {
            newErrors.agreeTerms = 'You must accept the terms';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // Stops default browser page reload!
        setSavedMessage('');

        if (validate()) {
            console.log('Controlled Form Submitted:', formData);
            setSavedMessage(`Saved ${formData.name} (${formData.role})!`);
        }
    };

    return (
        <div className="form-card" style={{ borderTop: '4px solid #16a34a' }}>
            <h2 style={{ marginTop: 0, color: '#15803d' }}>2. Controlled Form (useState Pattern)</h2>
            <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '20px' }}>
                React controls every keystroke via <code>value={'{state}'}</code> + <code>onChange</code> and <code>[e.target.name]</code>.
            </p>

            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="ctrl-name">Full Name</label>
                    <input
                        id="ctrl-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter full name"
                        className={errors.name ? 'input-error' : ''}
                    />
                    {errors.name && <p className="error-msg">{errors.name}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="ctrl-role">Role (Select Dropdown)</label>
                    <select
                        id="ctrl-role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                    >
                        <option value="developer">Full-Stack Developer</option>
                        <option value="frontend">Frontend Engineer</option>
                        <option value="backend">Backend Engineer</option>
                    </select>
                </div>

                <div className="form-group">
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                        <input
                            name="agreeTerms"
                            type="checkbox"
                            checked={formData.agreeTerms}
                            onChange={handleChange}
                            style={{ width: 'auto' }}
                        />
                        I accept the terms &amp; conditions
                    </label>
                    {errors.agreeTerms && <p className="error-msg">{errors.agreeTerms}</p>}
                </div>

                <button type="submit" className="submit-btn" style={{ backgroundColor: '#16a34a' }}>
                    Submit Controlled Form
                </button>
            </form>

            {savedMessage && <div className="success-banner">✅ {savedMessage}</div>}
        </div>
    );
}

export default ControlledFormDemo;
