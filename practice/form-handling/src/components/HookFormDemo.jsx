/**
 * ==============================================================================
 * 1. HookFormDemo.jsx (React Hook Form — Modern Industry Standard)
 * ==============================================================================
 * Covers all 6 core features + bonus utilities:
 *   1. Field Register:        {...register("firstName", { ... })}
 *   2. On Submit:             <form onSubmit={handleSubmit(onSubmit)}>
 *   3. Validation:            required, minLength, maxLength, pattern, validate
 *   4. Error Handling:        {errors.firstName && <p>{errors.firstName.message}</p>}
 *   5. Styling Error:         className={errors.firstName ? "input-error" : ""}
 *   6. Prevent Multi-Submit:  disabled={isSubmitting} during async submit
 *   + Bonus:                  watch("password") for confirm password + reset()
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';

function HookFormDemo() {
    const [submittedResult, setSubmittedResult] = useState(null);

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            firstName: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    });

    // Bonus: watch() reads live value of password for confirmPassword matching
    const passwordValue = watch('password');

    // 2. ON SUBMIT (async so isSubmitting stays true until Promise resolves)
    async function onSubmit(data) {
        setSubmittedResult(null);

        // Simulate 2-second backend API request
        await new Promise((resolve) => setTimeout(resolve, 2000));

        console.log('React Hook Form Submitted:', data);
        setSubmittedResult(data);
        reset(); // Clear form after success
    }

    return (
        <div className="form-card" style={{ borderTop: '4px solid #2563eb' }}>
            <h2 style={{ marginTop: 0, color: '#1e40af' }}>1. React Hook Form (useForm)</h2>
            <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '20px' }}>
                Uses uncontrolled <code>ref</code>s under the hood via <code>register()</code> — zero re-renders while typing!
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* FIRST NAME */}
                <div className="form-group">
                    <label htmlFor="rhf-firstName">First Name</label>
                    <input
                        id="rhf-firstName"
                        type="text"
                        placeholder="Enter 3 to 12 characters"
                        /* 5. STYLING ERROR */
                        className={errors.firstName ? 'input-error' : ''}
                        /* 1. FIELD REGISTER + 3. VALIDATION */
                        {...register('firstName', {
                            required: 'First Name is required',
                            minLength: { value: 3, message: 'Minimum length is 3 characters' },
                            maxLength: { value: 12, message: 'Maximum length is 12 characters' },
                        })}
                    />
                    {/* 4. ERROR HANDLING */}
                    {errors.firstName && <p className="error-msg">{errors.firstName.message}</p>}
                </div>

                {/* EMAIL */}
                <div className="form-group">
                    <label htmlFor="rhf-email">Email Address</label>
                    <input
                        id="rhf-email"
                        type="email"
                        placeholder="example@domain.com"
                        className={errors.email ? 'input-error' : ''}
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Please enter a valid email address',
                            },
                        })}
                    />
                    {errors.email && <p className="error-msg">{errors.email.message}</p>}
                </div>

                {/* PASSWORD */}
                <div className="form-group">
                    <label htmlFor="rhf-password">Password</label>
                    <input
                        id="rhf-password"
                        type="password"
                        placeholder="Minimum 6 characters"
                        className={errors.password ? 'input-error' : ''}
                        {...register('password', {
                            required: 'Password is required',
                            minLength: { value: 6, message: 'Password must be at least 6 characters' },
                        })}
                    />
                    {errors.password && <p className="error-msg">{errors.password.message}</p>}
                </div>

                {/* CONFIRM PASSWORD (using watch) */}
                <div className="form-group">
                    <label htmlFor="rhf-confirm">Confirm Password</label>
                    <input
                        id="rhf-confirm"
                        type="password"
                        placeholder="Re-enter password"
                        className={errors.confirmPassword ? 'input-error' : ''}
                        {...register('confirmPassword', {
                            required: 'Please confirm your password',
                            validate: (val) => val === passwordValue || 'Passwords do not match',
                        })}
                    />
                    {errors.confirmPassword && (
                        <p className="error-msg">{errors.confirmPassword.message}</p>
                    )}
                </div>

                {/* 6. PREVENT MULTIPLE SUBMISSIONS */}
                <button type="submit" disabled={isSubmitting} className="submit-btn">
                    {isSubmitting ? 'Submitting (Locked for 2s)...' : 'Register (React Hook Form)'}
                </button>
            </form>

            {submittedResult && (
                <div className="success-banner">
                    <strong>✅ Submitted Successfully!</strong>
                    <pre style={{ margin: '6px 0 0 0', fontSize: '0.8rem' }}>
                        {JSON.stringify(
                            { firstName: submittedResult.firstName, email: submittedResult.email },
                            null,
                            2
                        )}
                    </pre>
                </div>
            )}
        </div>
    );
}

export default HookFormDemo;
