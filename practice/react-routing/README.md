# 🧭 React Routing (`react-router-dom`)

## 1. What is Routing in React?
Routing allows a Single-Page Application (SPA) to navigate between multiple views (`/`, `/about`, `/dashboard`, `/student/:id`) by updating the browser URL and swapping components **without reloading the entire page**.

---

## 2. Key Concepts Demonstrated in This Project

1. **Avoid `<a href="...">` Anchor Tags**:
   - Standard `<a>` tags force a full page refresh, wiping out React state.
   - Use `<Link>` or `<NavLink>` instead.
2. **`<NavLink>` with `isActive` (`src/components/Navbar.jsx`)**:
   - Automatically highlights the currently active navigation item using `className={({ isActive }) => isActive ? 'active-link' : ''}`.
3. **`useParams()` (`src/pages/StudentDetails.jsx`)**:
   - Reads dynamic URL segments like `/student/:id` directly inside the component.
4. **`useNavigate()` (`src/pages/Home.jsx`)**:
   - Programmatic navigation inside JavaScript functions (`navigate('/dashboard')`, `navigate(-1)`).
5. **Nested Routes & `<Outlet />` (`src/pages/Dashboard.jsx`)**:
   - Renders child tabs (`/dashboard/courses`, `/dashboard/reports`) inside a parent layout.
6. **Wildcard 404 Route (`src/pages/NotFound.jsx`)**:
   - `<Route path="*" element={<NotFound />} />` catches any unknown URL.

---

## 🚀 How to Run This Standalone App:
```bash
cd react-routing
npm run dev
# Open http://localhost:5181/
```
