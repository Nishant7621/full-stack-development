# ⚡ Event Handling in React

## 1. What are Event Handlers in React?
React handles DOM events using **SyntheticEvents** (a cross-browser wrapper) and **Event Delegation** (a single listener attached to `#root`).

---

## 2. Key Rules & Patterns Demonstrated

### 1. Reference vs Invocation (Golden Rule)
* ✅ `onClick={handleClick}` $\rightarrow$ Passes the **function reference**. Runs **only when clicked**.
* ❌ `onClick={handleClick()}` $\rightarrow$ **Invokes immediately** on render without waiting for a click!

### 2. Passing Arguments to Handlers
When an event handler requires arguments (such as an ID or name), wrap it in an inline arrow function:
```jsx
<button onClick={() => handleDelete(item.id, item.name)}>
    Delete
</button>
```

### 3. SyntheticEvent Object (`e`) & `e.preventDefault()`
* **`e.target.value`**: Accesses the current input value in an `onChange` event.
* **`e.preventDefault()`**: Prevents standard HTML form submission and full page reloads, allowing React state to remain intact.

---

## 🚀 How to Run this Standalone App:
```bash
cd event-handling
npm run dev
# Open http://localhost:5178/
```
