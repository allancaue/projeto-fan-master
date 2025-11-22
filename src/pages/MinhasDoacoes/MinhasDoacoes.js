import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/Button/Button';
import styles from './MinhasDoacoes.module.css';

const MinhasDoacoes = () => {
  const [doacoes, setDoacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    carregarDoacoes();
  }, []);

  const carregarDoacoes = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await api.getHistoricoDoacoes();
      setDoacoes(data);
    } catch (err) {
      setError(err.message || 'Erro ao carregar doações');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir esta doação?')) {
      return;
    }

    try {
      await api.deleteDoacao(id);
      alert('Doação excluída com sucesso!');
      carregarDoacoes();
    } catch (err) {
      alert(err.message || 'Erro ao excluir doação');
    }
  };

  const handleEdit = (doacao) => {
    navigate(`/editar-doacao/${doacao.id}`, { state: { doacao } });
  };

  const formatarData = (timestamp) => {
    if (!timestamp) return 'Data não disponível';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading && doacoes.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Carregando suas doações...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Minhas Doações</h1>
          <Button variant="primary" onClick={() => navigate('/nova-doacao')}>
            Nova Doação
          </Button>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        {doacoes.length === 0 ? (
          <div className={styles.empty}>
            <p>Você ainda não cadastrou nenhuma doação.</p>
            <Button variant="primary" onClick={() => navigate('/nova-doacao')}>
              Criar Primeira Doação
            </Button>
          </div>
        ) : (
          <div className={styles.grid}>
            {doacoes.map((doacao) => (
              <div key={doacao.id} className={styles.card}>
                {doacao.foto && (
                  <img src={doacao.foto} alt={doacao.titulo} className={styles.image} />
                )}
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{doacao.titulo}</h3>
                  <p className={styles.cardDescription}>{doacao.descricao}</p>
                  <div className={styles.cardInfo}>
                    <span className={styles.badge}>{doacao.categoria}</span>
                    <span className={styles.location}>
                      {doacao.cidade}, {doacao.estado}
                    </span>
                  </div>
                  <p className={styles.cardDate}>{formatarData(doacao.createdAt)}</p>
                  <div className={styles.actions}>
                    <Button
                      variant="primary"
                      onClick={() => handleEdit(doacao)}
                      className={styles.actionButton}
                    >
                      Editar
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleDelete(doacao.id)}
                      className={styles.actionButton}
                    >
                      Excluir
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MinhasDoacoes;

