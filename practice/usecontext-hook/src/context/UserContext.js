/**
 * ==============================================================================
 * UserContext.js (Step 1: Create the Context Container)
 * ==============================================================================
 */

import { createContext } from 'react';

// Create and export the context so any component can subscribe to it
export const UserContext = createContext(null);
export const ThemeContext = createContext('light');
