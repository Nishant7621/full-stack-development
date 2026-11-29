# 🎣 The useEffect Hook in React

## 1. What is useEffect?
A built-in React hook used to handle **side effects** (data fetching, timers, DOM listeners) after component render.

---

## 2. The 3 Implementations from Your Lesson:

1. **`TimerComponent.jsx` (Image 1)**:
   - Starts `setInterval` on mount.
   - **Cleanup:** `clearInterval(intervalId)` executes when unmounted to stop the background timer.
2. **`DataFetcher.jsx` (Image 2)**:
   - Fetches posts from JSONPlaceholder on mount using dependency array `[]`.
   - Prevents infinite fetch loops.
3. **`ResizeComponent.jsx` (Image 3)**:
   - Adds `window.addEventListener('resize', handleResize)`.
   - **Cleanup:** `window.removeEventListener('resize', handleResize)` executes when unmounted to prevent memory leaks.

---

## 🚀 How to Run this Standalone App:
```bash
cd useeffect-hook
npm run dev
# Open http://localhost:5179/
```
