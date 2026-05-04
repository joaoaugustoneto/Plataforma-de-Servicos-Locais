import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Chat.module.css';

export default function Chat() {
  const navigate = useNavigate();
  const [novaMensagem, setNovaMensagem] = useState("");

  // Dados simulados para o cabeçalho
  const profissional = {
    nome: "Ana Silva",
    foto: "https://i.pravatar.cc/150?img=5",
    status: "Online",
  };

  // Mensagens simuladas (histórico)
  const [mensagens, setMensagens] = useState([
    {
      id: 1,
      remetente: "profissional",
      texto: "Olá! Vi que você acessou meu perfil. Como posso ajudar?",
      horario: "10:00",
    },
    {
      id: 2,
      remetente: "cliente",
      texto: "Oi, Ana! Queria saber se você tem horário para essa sexta-feira à tarde.",
      horario: "10:05",
    },
    {
      id: 3,
      remetente: "profissional",
      texto: "Tenho sim! Às 14h ou às 16h, qual fica melhor para você?",
      horario: "10:06",
    },
  ]);

  // Referência para rolar a tela sempre para a última mensagem
  const fimDasMensagensRef = useRef(null);

  useEffect(() => {
    fimDasMensagensRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensagens]);

  const handleEnviarMensagem = (e) => {
    e.preventDefault();
    if (novaMensagem.trim() === "") return;

    const msg = {
      id: mensagens.length + 1,
      remetente: "cliente",
      texto: novaMensagem,
      horario: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMensagens([...mensagens, msg]);
    setNovaMensagem("");
  };

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <button
          className={styles.backButton}
          onClick={() => navigate(-1)}
          aria-label="Voltar para o perfil"
        >
          <span aria-hidden="true">←</span>
        </button>
        <div className={styles.userInfo}>
          <img
            src={profissional.foto}
            alt=""
            className={styles.avatar}
            aria-hidden="true"
          />
          <div className={styles.userText}>
            <h1 className={styles.userName}>{profissional.nome}</h1>
            <span className={styles.userStatus}>{profissional.status}</span>
          </div>
        </div>
      </header>

      {/* Área de Mensagens (Rolável) */}
      <main className={styles.chatArea} aria-live="polite">
        {mensagens.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.messageWrapper} ${msg.remetente === "cliente" ? styles.messageRight : styles.messageLeft}`}
          >
            <div className={styles.messageBubble}>
              <p className={styles.messageText}>{msg.texto}</p>
              <span className={styles.messageTime}>{msg.horario}</span>
            </div>
          </div>
        ))}
        {/* Elemento invisível para forçar a rolagem para baixo */}
        <div ref={fimDasMensagensRef} />
      </main>

      {/* Campo de Digitação Fixo na Base */}
      <form className={styles.inputArea} onSubmit={handleEnviarMensagem}>
        <label htmlFor="mensagemInput" className="sr-only">
          Digite sua mensagem
        </label>
        <input
          id="mensagemInput"
          type="text"
          className={styles.textInput}
          placeholder="Escreva sua mensagem..."
          value={novaMensagem}
          onChange={(e) => setNovaMensagem(e.target.value)}
          autoComplete="off"
        />
        <button
          type="submit"
          className={styles.sendButton}
          disabled={novaMensagem.trim() === ""}
          aria-label="Enviar mensagem"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>
    </div>
  );
}