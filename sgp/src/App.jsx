import { createContext, useContext, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import Login from './views/Login.jsx';
import Layout from './components/Layout.jsx';
import Boards from './views/Boards.jsx';
import Wizard from './views/Wizard.jsx';
import Board from './views/Board.jsx';
import Admin from './views/Admin.jsx';
import Account from './views/Account.jsx';

const SessionContext = createContext(null);
export const useSession = () => useContext(SessionContext);

export default function App({ initial }) {
  const [user, setUser] = useState(initial.user || null);

  return (
    <SessionContext.Provider value={{ user, setUser }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/app" element={user ? <Layout /> : <Navigate to="/login" replace />}>
          <Route index element={<Boards />} />
          <Route path="nuevo" element={<Wizard />} />
          <Route path="tableros/:boardId/*" element={<Board />} />
          <Route path="cuenta" element={<Account />} />
          <Route path="admin" element={user?.role === 'admin' ? <Admin /> : <Navigate to="/app" replace />} />
          <Route path="*" element={<Navigate to="/app" replace />} />
        </Route>
      </Routes>
    </SessionContext.Provider>
  );
}
