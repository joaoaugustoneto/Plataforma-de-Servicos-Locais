import { useState, useEffect } from 'react';
import styles from './AccessibilityMenu.module.css';

export default function AccessibilityMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSizeMultiplier, setFontSizeMultiplier] = useState(1);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);

  // Efeito para aplicar o Alto Contraste no Body
  useEffect(() => {
    if (isHighContrast) {
      document.body.classList.add('alto-contraste');
    } else {
      document.body.classList.remove('alto-contraste');
    }
  }, [isHighContrast]);

  // Efeito para aplicar o Tamanho da Fonte no Root (HTML)
  useEffect(() => {
    document.documentElement.style.setProperty('--font-multiplier', fontSizeMultiplier);
  }, [fontSizeMultiplier]);

  // Funções de Controle
  const handleIncreaseFont = () => setFontSizeMultiplier(prev => Math.min(prev + 0.2, 1.6));
  const handleDecreaseFont = () => setFontSizeMultiplier(prev => Math.max(prev - 0.2, 0.8));
  const handleResetFont = () => setFontSizeMultiplier(1);

  // Lógica Simples de Leitura em Voz Alta usando a Web Speech API nativa
  const handleVoiceToggle = () => {
    const newState = !isVoiceEnabled;
    setIsVoiceEnabled(newState);
    
    if (newState) {
      const aviso = new SpeechSynthesisUtterance("Modo de leitura em voz alta ativado.");
      aviso.lang = 'pt-BR';
      window.speechSynthesis.speak(aviso);
    } else {
      window.speechSynthesis.cancel(); // Para de falar se for desativado
    }
  };

  return (
    <div className={styles.wrapper}>
      {/* O Painel que abre e fecha */}
      {isOpen && (
        <div className={styles.menuPanel} role="dialog" aria-label="Menu de Acessibilidade">
          <header className={styles.menuHeader}>
            <h2>Acessibilidade</h2>
            <button 
              className={styles.closeButton} 
              onClick={() => setIsOpen(false)}
              aria-label="Fechar menu"
            >
              ✕
            </button>
          </header>

          <div className={styles.menuContent}>
            {/* Controle de Fonte */}
            <section className={styles.controlSection}>
              <h3>Tamanho do Texto</h3>
              <div className={styles.buttonRow}>
                <button className={styles.actionButton} onClick={handleDecreaseFont} aria-label="Diminuir texto">A-</button>
                <button className={styles.actionButton} onClick={handleResetFont} aria-label="Tamanho original">Padrão</button>
                <button className={styles.actionButton} onClick={handleIncreaseFont} aria-label="Aumentar texto">A+</button>
              </div>
            </section>

            <hr className={styles.divider} />

            {/* Controle de Contraste */}
            <section className={styles.controlSection}>
              <h3>Cores e Contraste</h3>
              <button 
                className={`${styles.toggleButton} ${isHighContrast ? styles.activeToggle : ''}`}
                onClick={() => setIsHighContrast(!isHighContrast)}
                aria-pressed={isHighContrast}
              >
                <span aria-hidden="true">🌗</span> 
                {isHighContrast ? 'Desativar Alto Contraste' : 'Ativar Alto Contraste'}
              </button>
            </section>

            <hr className={styles.divider} />

            {/* Controle de Leitura de Tela (Voz) */}
            <section className={styles.controlSection}>
              <h3>Leitura em Voz</h3>
              <p className={styles.helpText}>Lê o texto do aplicativo em voz alta.</p>
              <button 
                className={`${styles.toggleButton} ${isVoiceEnabled ? styles.activeToggle : ''}`}
                onClick={handleVoiceToggle}
                aria-pressed={isVoiceEnabled}
              >
                <span aria-hidden="true">🔊</span> 
                {isVoiceEnabled ? 'Desativar Leitura' : 'Ativar Leitura'}
              </button>
            </section>
          </div>
        </div>
      )}

      {/* O Botão Flutuante (FAB) */}
      <button 
        className={styles.fab} 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Abrir opções de acessibilidade"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 16v-4"></path>
          <path d="M12 8h.01"></path>
        </svg>
      </button>
    </div>
  );
}