import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Search.module.css';

export default function Search() {
  const navigate = useNavigate();
  const [termoBusca, setTermoBusca] = useState('');
  const [filtroAtivo, setFiltroAtivo] = useState('Todos');

  // Dados simulados para os filtros
  const categorias = ['Todos', 'Reparos', 'Beleza', 'Faxina', 'Aulas', 'Culinária'];

  // Dados simulados para os resultados
  const todosProfissionais = [
    { id: 1, nome: 'Dona Maria', profissao: 'Diarista', categoria: 'Faxina', nota: '4.9', foto: 'https://i.pravatar.cc/150?img=47' },
    { id: 2, nome: 'Seu João', profissao: 'Eletricista', categoria: 'Reparos', nota: '4.8', foto: 'https://i.pravatar.cc/150?img=11' },
    { id: 3, nome: 'Ana Silva', profissao: 'Manicure', categoria: 'Beleza', nota: '5.0', foto: 'https://i.pravatar.cc/150?img=5' },
    { id: 4, nome: 'Carlos', profissao: 'Professor de Inglês', categoria: 'Aulas', nota: '4.7', foto: 'https://i.pravatar.cc/150?img=12' },
  ];

  // Lógica simples de filtro
  const resultadosFiltrados = todosProfissionais.filter(prof => {
    const bateCategoria = filtroAtivo === 'Todos' || prof.categoria === filtroAtivo;
    const bateBusca = prof.nome.toLowerCase().includes(termoBusca.toLowerCase()) || 
                      prof.profissao.toLowerCase().includes(termoBusca.toLowerCase());
    return bateCategoria && bateBusca;
  });

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.searchContainer}>
          <label htmlFor="buscaInput" className="sr-only" style={{display: 'none'}}>O que você está procurando?</label>
          <span className={styles.searchIcon} aria-hidden="true">🔍</span>
          <input 
            type="search" 
            id="buscaInput"
            className={styles.searchInput}
            placeholder="Buscar serviços ou profissionais..."
            value={termoBusca}
            onChange={(e) => setTermoBusca(e.target.value)}
          />
        </div>
      </header>

      <main className={styles.container}>
        {/* Filtros Rápidos (Scroll Horizontal) */}
        <section className={styles.filtersSection} aria-label="Filtrar por categoria">
          <ul className={styles.filtersList}>
            {categorias.map(categoria => (
              <li key={categoria}>
                <button 
                  className={`${styles.filterChip} ${filtroAtivo === categoria ? styles.activeChip : ''}`}
                  onClick={() => setFiltroAtivo(categoria)}
                  aria-pressed={filtroAtivo === categoria}
                >
                  {categoria}
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Resultados da Busca */}
        <section className={styles.resultsSection} aria-live="polite">
          <h2 className={styles.resultsTitle}>
            {resultadosFiltrados.length} {resultadosFiltrados.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
          </h2>
          
          <div className={styles.resultsList}>
            {resultadosFiltrados.map(prof => (
              <article 
                key={prof.id} 
                className={styles.resultCard}
                onClick={() => navigate('/profile')}
                role="button"
                tabIndex="0"
                onKeyDown={(e) => { if(e.key === 'Enter') navigate('/profile'); }}
              >
                <img src={prof.foto} alt={`Foto de ${prof.nome}`} className={styles.profImage} />
                <div className={styles.profInfo}>
                  <h3 className={styles.profName}>{prof.nome}</h3>
                  <p className={styles.profRole}>{prof.profissao}</p>
                </div>
                <div className={styles.profRating} aria-label={`Nota ${prof.nota} de 5`}>
                  ⭐ <span aria-hidden="true">{prof.nota}</span>
                </div>
              </article>
            ))}
            
            {resultadosFiltrados.length === 0 && (
              <div className={styles.noResults}>
                <span aria-hidden="true" className={styles.noResultsIcon}>😕</span>
                <p>Nenhum profissional encontrado com esses filtros.</p>
                <button className={styles.clearButton} onClick={() => {setTermoBusca(''); setFiltroAtivo('Todos');}}>
                  Limpar busca
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Barra de Navegação Inferior Fixa */}
      <nav className={styles.bottomNav} aria-label="Navegação Principal">
        <button className={styles.navItem} onClick={() => navigate('/dashboard')} aria-label="Página Inicial">
          <span aria-hidden="true">🏠</span>
          <span>Início</span>
        </button>
        <button className={`${styles.navItem} ${styles.active}`} aria-label="Página de Buscas, página atual">
          <span aria-hidden="true">🔍</span>
          <span>Buscar</span>
        </button>
        <button className={styles.navItem} onClick={() => navigate('/inbox')} aria-label="Suas Mensagens">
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