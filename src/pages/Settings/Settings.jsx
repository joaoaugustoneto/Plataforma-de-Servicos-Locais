import { useNavigate } from 'react-router-dom';
import styles from './Settings.module.css';

export default function Settings() {
  const navigate = useNavigate();

  // Dados simulados do utilizador logado
  const usuarioLogado = {
    nome: 'Visitante da Comunidade',
    email: 'visitante@email.com',
    iniciais: 'VC'
  };

  const handleLogout = () => {
    // Futura implementação de limpeza de sessão
    const confirmar = window.confirm('Tem certeza que deseja sair da sua conta?');
    if (confirmar) {
      navigate('/');
    }
  };

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>Seu Perfil</h1>
      </header>

      <main className={styles.container}>
        {/* Cartão Resumo do Utilizador */}
        <section className={styles.userCard}>
          <div className={styles.avatar} aria-hidden="true">
            {usuarioLogado.iniciais}
          </div>
          <div className={styles.userInfo}>
            <h2 className={styles.userName}>{usuarioLogado.nome}</h2>
            <p className={styles.userEmail}>{usuarioLogado.email}</p>
          </div>
          <button className={styles.editButton} aria-label="Editar dados do perfil">
            Editar
          </button>
        </section>

        {/* Lista de Configurações */}
        <section className={styles.settingsGroup}>
          <h3 className={styles.groupTitle}>Conta e Segurança</h3>
          <ul className={styles.settingsList}>
            <li className={styles.settingItem}>
              <button className={styles.settingButton}>
                <span aria-hidden="true">🔒</span> Alterar Senha
              </button>
            </li>
            <li className={styles.settingItem}>
              <button className={styles.settingButton}>
                <span aria-hidden="true">📄</span> Meus Documentos / Comprovantes
              </button>
            </li>
          </ul>
        </section>

        <section className={styles.settingsGroup}>
          <h3 className={styles.groupTitle}>Preferências</h3>
          <ul className={styles.settingsList}>
            <li className={styles.settingItem}>
              <button className={styles.settingButton}>
                <span aria-hidden="true">🔔</span> Notificações
              </button>
            </li>
            <li className={styles.settingItem}>
              <button className={styles.settingButton}>
                <span aria-hidden="true">📜</span> Termos de Uso e Privacidade
              </button>
            </li>
          </ul>
        </section>

        {/* Botão de Sair Destacado */}
        <section className={styles.logoutSection}>
          <button className={styles.logoutButton} onClick={handleLogout}>
            <span aria-hidden="true">🚪</span> Sair da Conta
          </button>
        </section>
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
        <button className={styles.navItem} onClick={() => navigate('/inbox')} aria-label="Suas Mensagens">
          <span aria-hidden="true">💬</span>
          <span>Mensagens</span>
        </button>
        <button className={`${styles.navItem} ${styles.active}`} aria-label="Seu Perfil, página atual">
          <span aria-hidden="true">👤</span>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  );
}