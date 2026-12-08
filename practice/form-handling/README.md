# 📝 Form Handling in React (`useForm` & Controlled Forms)

This standalone project demonstrates both interview-standard form approaches in React:

---

## 1. React Hook Form (`src/components/HookFormDemo.jsx`)
Covers all 6 core `useForm()` concepts:
1. **Field Register**: `{...register('firstName', { ... })}` binds inputs via refs without re-rendering on every keystroke.
2. **On Submit**: `<form onSubmit={handleSubmit(onSubmit)}>` calls `e.preventDefault()` and validates automatically.
3. **Validation**: `required`, `minLength`, `maxLength`, `pattern`, and custom `validate` with `watch('password')`.
4. **Error Handling**: `{errors.firstName && <p className="error-msg">{errors.firstName.message}</p>}`.
5. **Styling Error**: `className={errors.firstName ? 'input-error' : ''}` highlights invalid inputs in red.
6. **Prevent Multi-Submit**: `disabled={isSubmitting}` locks the button while async `onSubmit` runs.

---

## 2. Controlled Form (`src/components/ControlledFormDemo.jsx`)
Demonstrates traditional React `useState` forms:
- Single `formData` object with computed property updates (`[e.target.name]: value`).
- Handling checkboxes (`e.target.checked`) and `<select>` dropdowns.
- Manual `e.preventDefault()` and custom `validate()`.

---

## 🚀 How to Run This Standalone App:
```bash
cd form-handling
npm run dev
# Open http://localhost:5182/
```
