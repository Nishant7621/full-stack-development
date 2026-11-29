# 🌐 The useContext Hook in React

## 1. What is useContext?
A built-in hook that eliminates **Prop Drilling** by allowing components anywhere in your tree to read and update global state directly.

---

## 2. The 3-Step Process:
1. **Create Context (`src/context/UserContext.js`)**:
   ```javascript
   export const UserContext = createContext(null);
   ```
2. **Provide Context (`src/App.jsx`)**:
   ```jsx
   <UserContext.Provider value={{ user, setUser }}>
       <Layout />
   </UserContext.Provider>
   ```
3. **Consume Context (`src/components/UserProfile.jsx`)**:
   ```jsx
   const { user, setUser } = useContext(UserContext);
   ```

---

## 3. Why It's Better than Prop Drilling:
Notice that `Layout`, `Sidebar`, and `DashboardPanel` do not pass any props. They remain clean and decoupled, while `UserProfile` grabs the data straight from `UserContext`.

---

## 🚀 How to Run this Standalone App:
```bash
cd usecontext-hook
npm run dev
# Open http://localhost:5180/
```
