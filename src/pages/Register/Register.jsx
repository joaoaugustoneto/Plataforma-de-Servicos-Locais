import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Register.module.css';

export default function Register() {
  const [userType, setUserType] = useState('morador');
  const navigate = useNavigate();

  const handleCadastro = (e) => {
    e.preventDefault();
    // Simula a criação da conta e volta para a tela inicial
    alert('Cadastro realizado com sucesso!');
    navigate('/');
  };

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Crie sua conta</h1>
        <p className={styles.subtitle}>Como você deseja usar a plataforma?</p>
      </header>

      <div className={styles.typeSelector} role="radiogroup" aria-label="Tipo de conta">
        <button
          type="button"
          className={`${styles.typeButton} ${userType === 'morador' ? styles.active : ''}`}
          onClick={() => setUserType('morador')}
          aria-checked={userType === 'morador'}
          role="radio"
        >
          Quero Contratar
        </button>
        <button
          type="button"
          className={`${styles.typeButton} ${userType === 'profissional' ? styles.active : ''}`}
          onClick={() => setUserType('profissional')}
          aria-checked={userType === 'profissional'}
          role="radio"
        >
          Quero Trabalhar
        </button>
      </div>

      <form className={styles.form} onSubmit={handleCadastro}>
        {/* DADOS PESSOAIS - COMUNS AOS DOIS PERFIS */}
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Dados Pessoais</legend>
          
          <div className={styles.inputGroup}>
            <label htmlFor="nome">Nome completo</label>
            <input type="text" id="nome" placeholder="Digite seu nome" required />
          </div>

          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <label htmlFor="cpf">CPF</label>
              <input type="text" id="cpf" placeholder="000.000.000-00" required maxLength="14" />
            </div>
            <div className={styles.inputGroup}>
              <label htmlFor="dataNascimento">Data de Nascimento</label>
              <input type="date" id="dataNascimento" required />
            </div>
          </div>
        </fieldset>

        {/* FORMAS DE CONTATO - COMUNS AOS DOIS PERFIS */}
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Preferências de Contato</legend>
          <p className={styles.helpText}>Selecione por onde os profissionais/clientes podem falar com você:</p>
          
          <div className={styles.checkboxGroup}>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" name="contato" value="whatsapp" />
              WhatsApp
            </label>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" name="contato" value="ligacao" />
              Ligação Telefônica
            </label>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" name="contato" value="telegram" />
              Telegram
            </label>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" name="contato" value="instagram" />
              Instagram
            </label>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="telefonePrincipal">Número de Telefone / WhatsApp</label>
            <input type="tel" id="telefonePrincipal" placeholder="(00) 00000-0000" required />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="instagramHandle">Perfil do Instagram (Opcional)</label>
            <input type="text" id="instagramHandle" placeholder="@seuusuario" />
          </div>
        </fieldset>

        {/* CAMPOS ESPECÍFICOS PARA PROFISSIONAIS */}
        {userType === 'profissional' && (
          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Seu Perfil Profissional</legend>

            <div className={styles.inputGroup}>
              <label htmlFor="categoria">Principal Serviço Prestado</label>
              <select id="categoria" required className={styles.select}>
                <option value="">Selecione uma categoria...</option>
                <option value="reparos">Casa e Reparos (Eletricista, Encanador, etc)</option>
                <option value="beleza">Beleza e Bem-estar (Manicure, Cabelereiro, etc)</option>
                <option value="diarista">Limpeza e Faxina</option>
                <option value="outros">Outros</option>
              </select>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="descricao">Descrição dos seus serviços</label>
              <textarea 
                id="descricao" 
                rows="4" 
                placeholder="Conte um pouco sobre sua experiência e o que você faz. Isso ajuda a passar confiança!"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="fotoPerfil">Foto de Perfil (Mostre seu rosto!)</label>
              <input type="file" id="fotoPerfil" accept="image/*" />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="comprovante">Comprovante de Residência (Segurança)</label>
              <input type="file" id="comprovante" accept=".pdf,image/*" required />
              <span className={styles.helpTextSmall}>Este documento não será público, serve apenas para validar seu perfil na comunidade.</span>
            </div>
          </fieldset>
        )}

        <button type="submit" className={styles.submitButton}>
          Finalizar Cadastro
        </button>
      </form>
    </main>
  );
}