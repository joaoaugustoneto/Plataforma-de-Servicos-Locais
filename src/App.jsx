import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';

// Importação das Páginas
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import Profile from './pages/Profile/Profile';
import Chat from './pages/Chat/Chat';
import Settings from './pages/Settings/Settings';
import Inbox from './pages/Inbox/Inbox';
import Search from './pages/Search/Search';

// Importação de Componentes Globais
import AccessibilityMenu from './components/AccessibilityMenu/AccessibilityMenu';

function App() {
  return (
    <Router>
      {/* O Menu de Acessibilidade fica fora das Routes para aparecer em todas as telas */}
      <AccessibilityMenu />

      <Routes>
        {/* Rota inicial: Login */}
        <Route path="/" element={<Login />} />
        
        {/* Rota de Cadastro */}
        <Route path="/register" element={<Register />} />
        
        {/* Rotas de Navegação Principal */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/search" element={<Search />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/settings" element={<Settings />} />
        
        {/* Rotas de Interação e Detalhes */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/chat" element={<Chat />} />

        {/* Redirecionamento Global: se digitar algo inexistente, volta ao Login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;