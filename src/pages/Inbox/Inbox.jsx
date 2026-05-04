import { useNavigate } from 'react-router-dom';
import styles from './Inbox.module.css';

export default function Inbox() {
  const navigate = useNavigate();

  // Dados simulados de conversas recentes
  const conversas = [
    {
      id: 1,
      nome: 'Ana Silva',
      foto: 'https://i.pravatar.cc/150?img=5',
      ultimaMensagem: 'Tenho sim! Às 14h ou às 16h...',
      horario: '10:06',
      naoLidas: 1,
    },
    {
      id: 2,
      nome: 'Seu João',
      foto: 'https://i.pravatar.cc/150?img=11',
      ultimaMensagem: 'Obrigado por confirmar o endereço.',
      horario: 'Ontem',
      naoLidas: 0,
    },
    {
      id: 3,
      nome: 'Dona Maria',
      foto: 'https://i.pravatar.cc/150?img=47',
      ultimaMensagem: 'Posso levar os produtos de limpeza?',
      horario: 'Segunda',
      naoLidas: 0,
    }
  ];

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>Mensagens</h1>
      </header>

      <main className={styles.container}>
        <div className={styles.chatList}>
          {conversas.map((conversa) => (
            <article 
              key={conversa.id} 
              className={styles.chatItem}
              onClick={() => navigate('/chat')}
              role="button"
              tabIndex="0"
              onKeyDown={(e) => { if(e.key === 'Enter') navigate('/chat'); }}
              aria-label={`Conversa com ${conversa.nome}. ${conversa.naoLidas > 0 ? `${conversa.naoLidas} mensagens não lidas` : 'Nenhuma mensagem nova'}`}
            >
              <img src={conversa.foto} alt={`Foto de ${conversa.nome}`} className={styles.avatar} />
              
              <div className={styles.chatInfo}>
                <div className={styles.chatHeader}>
                  <h2 className={styles.contactName}>{conversa.nome}</h2>
                  <span className={styles.time}>{conversa.horario}</span>
                </div>
                
                <div className={styles.messagePreviewRow}>
                  <p className={`${styles.lastMessage} ${conversa.naoLidas > 0 ? styles.unreadText : ''}`}>
                    {conversa.ultimaMensagem}
                  </p>
                  {conversa.naoLidas > 0 && (
                    <span className={styles.badge} aria-hidden="true">
                      {conversa.naoLidas}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Barra de Navegação Inferior Fixa */}
      <nav className={styles.bottomNav} aria-label="Navegação Principal">
        <button className={styles.navItem} onClick={() => navigate('/dashboard')} aria-label="Página Inicial">
          <span aria-hidden="true">🏠</span>
          <span>Início</span>
        </button>
        <button className={styles.navItem} onClick={() => navigate('/search')} aria-label="Página de Buscas">
          <span aria-hidden="true">🔍</span>
          <span>Buscar</span>
        </button>
        <button className={`${styles.navItem} ${styles.active}`} aria-label="Suas Mensagens, página atual">
          <span aria-hidden="true">💬</span>
          <span>Mensagens</span>
        </button>
        <button className={styles.navItem} onClick={() => navigate('/settings')} aria-label="Seu Perfil">
          <span aria-hidden="true">👤</span>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  );
}