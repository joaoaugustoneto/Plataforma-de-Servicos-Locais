import { useNavigate } from 'react-router-dom';
import styles from './ProfessionalProfile.module.css';

export default function ProfessionalProfile() {
  const navigate = useNavigate();

  // Dados simulados do profissional selecionado
  const profissional = {
    nome: 'Seu João',
    profissao: 'Eletricista Residencial',
    nota: '4.8',
    totalAvaliacoes: 12,
    foto: 'https://i.pravatar.cc/150?img=11',
    sobre: 'Trabalho com elétrica há mais de 20 anos na comunidade. Faço instalação de chuveiros, troca de fiação, conserto de tomadas e painéis elétricos. Segurança em primeiro lugar!',
    contatos: ['WhatsApp', 'Ligação']
  };

  // Avaliações simuladas
  const avaliacoes = [
    { id: 1, autor: 'Carlos M.', data: '12/04/2026', texto: 'Muito rápido e cobrou um preço justo para arrumar meu chuveiro.', nota: 5 },
    { id: 2, autor: 'Mariana S.', data: '05/04/2026', texto: 'Excelente profissional, deixou tudo limpo depois do serviço.', nota: 5 },
  ];

  return (
    <div className={styles.wrapper}>
      {/* Botão de voltar acessível */}
      <header className={styles.header}>
        <button 
          className={styles.backButton} 
          onClick={() => navigate(-1)} 
          aria-label="Voltar para a página anterior"
        >
          <span aria-hidden="true">←</span> Voltar
        </button>
      </header>

      <main className={styles.container}>
        {/* Cabeçalho do Perfil */}
        <section className={styles.profileHeader}>
          <img src={profissional.foto} alt={`Foto de ${profissional.nome}`} className={styles.photo} />
          <h1 className={styles.name}>{profissional.nome}</h1>
          <p className={styles.role}>{profissional.profissao}</p>
          <div className={styles.ratingBadge} aria-label={`Nota média de ${profissional.nota} com ${profissional.totalAvaliacoes} avaliações`}>
            <span aria-hidden="true">⭐ {profissional.nota}</span>
            <span className={styles.reviewCount}>({profissional.totalAvaliacoes} avaliações)</span>
          </div>
        </section>

        {/* Ações de Contato */}
        <section className={styles.contactSection}>
          <h2 className={styles.sectionTitle}>Entrar em Contato</h2>
          <div className={styles.actionButtons}>
            <button 
              className={`${styles.actionBtn} ${styles.primaryBtn}`}
              onClick={() => navigate('/chat')}
            >
              <span aria-hidden="true">💬</span> Enviar Mensagem
            </button>
            <button className={`${styles.actionBtn} ${styles.secondaryBtn}`}>
              <span aria-hidden="true">📞</span> Ligar
            </button>
          </div>
          <p className={styles.paymentNotice}>
            ℹ️ O pagamento deve ser combinado e feito diretamente com o profissional.
          </p>
        </section>

        {/* Sobre o Profissional */}
        <section className={styles.aboutSection}>
          <h2 className={styles.sectionTitle}>Sobre o serviço</h2>
          <p className={styles.bio}>{profissional.sobre}</p>
        </section>

        {/* Seção de Avaliações */}
        <section className={styles.reviewsSection}>
          <div className={styles.reviewsHeader}>
            <h2 className={styles.sectionTitle}>Avaliações da Comunidade</h2>
            <button className={styles.addReviewBtn}>+ Avaliar</button>
          </div>
          
          <div className={styles.reviewsList}>
            {avaliacoes.map(av => (
              <article key={av.id} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <span className={styles.reviewerName}>{av.autor}</span>
                  <span className={styles.reviewDate}>{av.data}</span>
                </div>
                <div className={styles.reviewStars} aria-label={`Nota ${av.nota} de 5`}>
                  {'⭐'.repeat(av.nota)}
                </div>
                <p className={styles.reviewText}>{av.texto}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}