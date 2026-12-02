/**
 * ==============================================================================
 * Navbar.jsx (NavLink & Avoiding Anchor <a> Tags)
 * ==============================================================================
 * 
 * WHY AVOID <a href="...">?
 * - Normal HTML <a> tags cause a full browser reload and wipe out React state!
 * - <Link> and <NavLink> change the URL in JavaScript without reloading.
 * 
 * WHY USE <NavLink> INSTEAD OF <Link>?
 * - <NavLink> automatically knows if it matches the current URL!
 * - It passes an { isActive } boolean into className / style functions so
 *   we can highlight the currently active tab (e.g., applying "active-link").
 */

import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <ul className="nav-list">
                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) => (isActive ? 'nav-item active-link' : 'nav-item')}
                    >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/about"
                        className={({ isActive }) => (isActive ? 'nav-item active-link' : 'nav-item')}
                    >
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) => (isActive ? 'nav-item active-link' : 'nav-item')}
                    >
                        Dashboard
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/student/101"
                        className={({ isActive }) => (isActive ? 'nav-item active-link' : 'nav-item')}
                    >
                        Student 101 (useParams)
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/unknown-page"
                        className={({ isActive }) => (isActive ? 'nav-item active-link' : 'nav-item')}
                    >
                        Test 404
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
