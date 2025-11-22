import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import api from '../../services/api';
import DoacaoForm from '../../components/DoacaoForm/DoacaoForm';
import styles from './EditarDoacao.module.css';

const EditarDoacao = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [doacao, setDoacao] = useState(location.state?.doacao || null);

  useEffect(() => {
    if (!doacao) {
      // Se não veio pelo state, poderia buscar pela API
      // Por enquanto, redireciona se não tiver dados
      navigate('/minhas-doacoes');
    }
  }, [doacao, navigate]);

  const handleSubmit = async (formData, foto) => {
    setLoading(true);
    try {
      await api.updateDoacao(id, formData, foto);
      alert('Doação atualizada com sucesso!');
      navigate('/minhas-doacoes');
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  if (!doacao) {
    return null;
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <DoacaoForm onSubmit={handleSubmit} initialData={doacao} loading={loading} />
      </div>
    </div>
  );
};

export default EditarDoacao;

