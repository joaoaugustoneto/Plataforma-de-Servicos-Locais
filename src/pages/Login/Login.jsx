import { useNavigate, Link } from 'react-router-dom';
import styles from './Login.module.css';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simula o login e redireciona para o Dashboard
    navigate('/dashboard');
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logoPlaceholder}>Logo da Comunidade</div>
        <h1 className={styles.title}>Bem-vindo de volta!</h1>
        <p className={styles.subtitle}>Acesse sua conta para continuar.</p>
      </header>

      <form className={styles.form} onSubmit={handleLogin}>
        <div className={styles.inputGroup}>
          <label htmlFor="identificacao">Email, CPF ou Telefone</label>
          <input type="text" id="identificacao" placeholder="Digite seu email, CPF ou telefone" required />
        </div>

        <div className={styles.inputGroup}>
          <div className={styles.passwordHeader}>
            <label htmlFor="senha">Senha</label>
            <a href="#recuperar" className={styles.forgotPassword}>Esqueci minha senha</a>
          </div>
          <input type="password" id="senha" placeholder="Digite sua senha" required />
        </div>

        <button type="submit" className={styles.submitButton}>Entrar</button>
      </form>

      <div className={styles.footer}>
        <p className={styles.registerText}>
          Ainda não tem uma conta?{' '}
          <Link to="/register" className={styles.registerLink}>
            Cadastre-se aqui
          </Link>
        </p>
      </div>
    </main>
  );
}