import React from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import Button from '../../components/Button/Button';
import styles from './Home.module.css';

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Bem-vindo ao Sistema de Doações!</h1>
        <p className={styles.subtitle}>
          Conectando pessoas que querem doar com quem precisa receber.
        </p>

        <div className={styles.actions}>
          <Link to="/doacoes">
            <Button variant="primary" className={styles.actionButton}>
              Ver Doações Disponíveis
            </Button>
          </Link>
          <Link to="/nova-doacao">
            <Button variant="success" className={styles.actionButton}>
              Criar Nova Doação
            </Button>
          </Link>
        </div>

        <div className={styles.stats}>
          <div className={styles.statCard}>
            <h3>Doações Disponíveis</h3>
            <Link to="/doacoes" className={styles.statLink}>Ver todas</Link>
          </div>
          <div className={styles.statCard}>
            <h3>Minhas Doações</h3>
            <Link to="/minhas-doacoes" className={styles.statLink}>Gerenciar</Link>
          </div>
          <div className={styles.statCard}>
            <h3>Minhas Solicitações</h3>
            <Link to="/solicitacoes" className={styles.statLink}>Ver histórico</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

