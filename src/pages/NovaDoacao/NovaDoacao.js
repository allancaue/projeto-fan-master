import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import DoacaoForm from '../../components/DoacaoForm/DoacaoForm';
import styles from './NovaDoacao.module.css';

const NovaDoacao = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData, foto) => {
    setLoading(true);
    try {
      await api.createDoacao(formData, foto);
      alert('Doação cadastrada com sucesso!');
      navigate('/minhas-doacoes');
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <DoacaoForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default NovaDoacao;

