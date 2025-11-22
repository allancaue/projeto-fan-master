import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import Button from '../Button/Button';
import styles from './Navbar.module.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/home" className={styles.logo}>
          Sistema de Doações
        </Link>
        <div className={styles.menu}>
          <Link to="/home" className={styles.link}>
            Home
          </Link>
          <Link to="/doacoes" className={styles.link}>
            Doações
          </Link>
          <Link to="/minhas-doacoes" className={styles.link}>
            Minhas Doações
          </Link>
          <Link to="/solicitacoes" className={styles.link}>
            Minhas Solicitações
          </Link>
          <Link to="/perfil" className={styles.link}>
            Perfil
          </Link>
          <Button variant="outline" onClick={handleLogout} className={styles.logoutButton}>
            Sair
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

