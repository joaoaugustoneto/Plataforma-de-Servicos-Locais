import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const navigate = useNavigate();

  // Dados simulados (Mock) para podermos visualizar a tela antes de ter um backend
  const categorias = [
    { id: 1, nome: "Reparos", cor: "blue", icone: "🔧" },
    { id: 2, nome: "Beleza", cor: "purple", icone: "✂️" },
    { id: 3, nome: "Faxina", cor: "yellow", icone: "🧹" },
    { id: 4, nome: "Outros", cor: "green", icone: "📦" },
  ];

  const profissionais = [
    {
      id: 1,
      nome: "Dona Maria",
      profissao: "Diarista",
      nota: "4.9",
      foto: "https://i.pravatar.cc/150?img=47",
    },
    {
      id: 2,
      nome: "Seu João",
      profissao: "Eletricista",
      nota: "4.8",
      foto: "https://i.pravatar.cc/150?img=11",
    },
    {
      id: 3,
      nome: "Ana Silva",
      profissao: "Manicure",
      nota: "5.0",
      foto: "https://i.pravatar.cc/150?img=5",
    },
  ];

  return (
    <div className={styles.wrapper}>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.greeting}>Olá, Visitante! 👋</h1>
            <p className={styles.location}>📍 Comunidade Local</p>
          </div>
          <div className={styles.profileAvatar} aria-label="Seu Perfil">
            V
          </div>
        </header>

        <section className={styles.searchSection}>
          <label
            htmlFor="busca"
            className="sr-only"
          >
            Buscar serviços
          </label>
          <div className={styles.searchBar}>
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              id="busca"
              placeholder="Qual serviço você precisa hoje?"
              className={styles.searchInput}
            />
          </div>
        </section>

        <section className={styles.categoriesSection}>
          <h2 className={styles.sectionTitle}>Categorias</h2>
          <div className={styles.categoriesGrid}>
            {categorias.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.categoryCard} ${styles[cat.cor]}`}
                aria-label={`Buscar categoria ${cat.nome}`}
              >
                <span className={styles.categoryIcon} aria-hidden="true">
                  {cat.icone}
                </span>
                <span className={styles.categoryName}>{cat.nome}</span>
              </button>
            ))}
          </div>
        </section>

        <section className={styles.professionalsSection}>
          <h2 className={styles.sectionTitle}>Profissionais em Destaque</h2>
          <div className={styles.professionalsList}>
            {profissionais.map((prof) => (
              <article
                key={prof.id}
                className={styles.professionalCard}
                onClick={() => navigate("/profile")}
                role="button"
                tabIndex="0"
                onKeyDown={(e) => {
                  if (e.key === "Enter") navigate("/profile");
                }}
              >
                <img
                  src={prof.foto}
                  alt={`Foto de ${prof.nome}`}
                  className={styles.profImage}
                />
                <div className={styles.profInfo}>
                  <h3 className={styles.profName}>{prof.nome}</h3>
                  <p className={styles.profRole}>{prof.profissao}</p>
                </div>
                <div
                  className={styles.profRating}
                  aria-label={`Nota ${prof.nota} de 5`}
                >
                  ⭐ <span aria-hidden="true">{prof.nota}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Barra de Navegação Inferior Fixa */}
      <nav className={styles.bottomNav} aria-label="Navegação Principal">
        <button
          className={`${styles.navItem} ${styles.active}`}
          aria-label="Início, página atual"
        >
          <span aria-hidden="true">🏠</span>
          <span>Início</span>
        </button>
        <button 
          className={styles.navItem} 
          onClick={() => navigate("/search")}
          aria-label="Página de Buscas"
        >
          <span aria-hidden="true">🔍</span>
          <span>Buscar</span>
        </button>
        <button 
          className={styles.navItem} 
          onClick={() => navigate("/inbox")}
          aria-label="Suas Mensagens"
        >
          <span aria-hidden="true">💬</span>
          <span>Mensagens</span>
        </button>
        <button
          className={styles.navItem}
          onClick={() => navigate("/settings")}
          aria-label="Seu Perfil"
        >
          <span aria-hidden="true">👤</span>
          <span>Perfil</span>
        </button>
      </nav>
    </div>
  );
}