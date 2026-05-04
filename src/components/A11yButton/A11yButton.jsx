import styles from './A11yButton.module.css';

export default function A11yButton() {
  return (
    <button 
      className={styles.fab} 
      aria-label="Menu de Acessibilidade"
      title="Opções de Acessibilidade"
    >
      {/* Ícone universal de acessibilidade usando SVG direto para não precisar de bibliotecas extras agora */}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 16v-4"></path>
        <path d="M12 8h.01"></path>
      </svg>
    </button>
  );
}