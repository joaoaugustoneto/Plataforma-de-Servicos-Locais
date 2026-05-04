import { useNavigate } from 'react-router-dom'; // Importação nova
import styles from './Profile.module.css';

export default function Profile() {
  const navigate = useNavigate(); // Hook de navegação

  // Dados simulados do profissional selecionado
  const profissional = {
    nome: 'Ana Silva',
    profissao: 'Manicure e Pedicure',
    nota: '5.0',
    avaliacoes: 12,
    foto: 'https://i.pravatar.cc/150?img=5',
    descricao: 'Trabalho na comunidade há 5 anos. Faço unhas simples, decoradas e spa dos pés. Utilizo material 100% esterilizado (autoclave) e levo tudo até a sua casa!',
    contatos: ['whatsapp', 'ligacao'],
  };

  return (
    <div className={styles.wrapper}>
      {/* Cabeçalho de Navegação */}
      <header className={styles.header}>
        <button 
          className={styles.backButton} 
          onClick={() => navigate(-1)} 
          aria-label="Voltar para a tela anterior"
        >
          <span aria-hidden="true">←</span> Voltar
        </button>
        <h1 className="sr-only" style={{display: 'none'}}>Perfil de {profissional.nome}</h1>
      </header>

      <main className={styles.container}>
        {/* Cartão Principal do Profissional */}
        <section className={styles.profileCard}>
          <img src={profissional.foto} alt={`Foto de ${profissional.nome}`} className={styles.avatar} />
          <h2 className={styles.name}>{profissional.nome}</h2>
          <p className={styles.role}>{profissional.profissao}</p>
          
          <div className={styles.ratingBadge} aria-label={`Nota ${profissional.nota} de 5, com ${profissional.avaliacoes} avaliações`}>
            ⭐ <span className={styles.score}>{profissional.nota}</span> 
            <span className={styles.reviews}>({profissional.avaliacoes} avaliações)</span>
          </div>
        </section>

        {/* Sobre o Serviço */}
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Sobre o serviço</h3>
          <p className={styles.description}>{profissional.descricao}</p>
        </section>

        {/* Ações de Contato (Fora da plataforma) e Chat Interno */}
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Entrar em contato</h3>
          <div className={styles.contactGrid}>
            <button className={`${styles.contactButton} ${styles.whatsapp}`}>
              <span aria-hidden="true">📱</span> WhatsApp
            </button>
            <button className={`${styles.contactButton} ${styles.call}`}>
              <span aria-hidden="true">📞</span> Ligar
            </button>
            
            {/* Adicionado o onClick para ir para o Chat */}
            <button 
              className={`${styles.contactButton} ${styles.internalChat}`}
              onClick={() => navigate('/chat')}
            >
              <span aria-hidden="true">💬</span> Mensagem no App
            </button>
          </div>
        </section>

        {/* Área de Avaliações */}
        <section className={styles.section}>
          <div className={styles.reviewsHeader}>
            <h3 className={styles.sectionTitle}>Avaliações</h3>
            <button className={styles.addReviewButton}>+ Avaliar</button>
          </div>
          
          <div className={styles.reviewList}>
            <article className={styles.reviewItem}>
              <div className={styles.reviewUser}>
                <strong>Carlos Mendes</strong>
                <span className={styles.reviewStars} aria-label="5 estrelas">⭐⭐⭐⭐⭐</span>
              </div>
              <p className={styles.reviewText}>Excelente profissional! Muito pontual e cuidadosa com os materiais. Recomendo para todos do bairro.</p>
            </article>
            
            <article className={styles.reviewItem}>
              <div className={styles.reviewUser}>
                <strong>Juliana Costa</strong>
                <span className={styles.reviewStars} aria-label="5 estrelas">⭐⭐⭐⭐⭐</span>
              </div>
              <p className={styles.reviewText}>Atendimento maravilhoso, super simpática e o trabalho ficou lindo.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}