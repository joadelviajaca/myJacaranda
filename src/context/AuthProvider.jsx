import { useState, useMemo, useCallback } from 'react';
import { AuthContext } from './AuthContext';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const login = useCallback((name, role, group) =>
        setUser({ name, role, group }), []);
    const logout = useCallback(() => setUser(null), []);
    const value = useMemo(() => ({ user, login, logout }),
        [user, login, logout]);
    return (
        <AuthContext value={value}>{children}</AuthContext>
    );
}