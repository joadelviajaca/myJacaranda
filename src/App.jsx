import { useState } from 'react';
import Layout from './components/Layout';



// Avisos de partida (fase 3)
const initialNotices = [
  { id: 1, title: 'Entrega del proyecto de DWEC', date: '28/11', read: false },
  { id: 2, title: 'Simulacro de evacuación el jueves', date: '27/11', read: false },
  { id: 3, title: 'Nuevo horario de tutorías', date: '20/11', read: true },
];

// REGLA DE LA ACTIVIDAD: todo el estado compartido vive aquí, en App,
// y baja al resto de componentes por props, nivel a nivel.
export default function App() {
  // Fase 2: sesión de usuario
  const [user, setUser] = useState(null);

  const login = (name, role, group) => setUser({ name, role, group });
  const logout = () => setUser(null);

  // Fase 3: avisos
  const [notices, setNotices] = useState(initialNotices);

  const markAsRead = (id) =>
    setNotices(notices.map((n) => (n.id === id ? { ...n, read: true } : n)));

  // Valor derivado: se calcula, no se guarda en otro estado
  const unreadCount = notices.filter((n) => !n.read).length;

  return (
    <Layout
      user={user}
      login={login}
      logout={logout}
      notices={notices}
      markAsRead={markAsRead}
      unreadCount={unreadCount}
    />
  );
}
