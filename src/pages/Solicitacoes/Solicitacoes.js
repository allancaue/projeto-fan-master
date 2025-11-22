import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import styles from './Solicitacoes.module.css';

const Solicitacoes = () => {
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    carregarSolicitacoes();
  }, []);

  const carregarSolicitacoes = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await api.getHistoricoSolicitacoes();
      setSolicitacoes(data);
    } catch (err) {
      setError(err.message || 'Erro ao carregar solicitações');
    } finally {
      setLoading(false);
    }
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'pendente':
        return '#ffc107';
      case 'aprovada':
        return '#28a745';
      case 'rejeitada':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  if (loading && solicitacoes.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Carregando suas solicitações...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Minhas Solicitações</h1>

        {error && <div className={styles.error}>{error}</div>}

        {solicitacoes.length === 0 ? (
          <div className={styles.empty}>
            Você ainda não fez nenhuma solicitação de doação.
          </div>
        ) : (
          <div className={styles.list}>
            {solicitacoes.map((solicitacao) => (
              <div key={solicitacao.id} className={styles.card}>
                {solicitacao.doacao && (
                  <div className={styles.doacaoInfo}>
                    {solicitacao.doacao.foto && (
                      <img
                        src={solicitacao.doacao.foto}
                        alt={solicitacao.doacao.titulo}
                        className={styles.image}
                      />
                    )}
                    <div>
                      <h3 className={styles.doacaoTitle}>
                        {solicitacao.doacao.titulo}
                      </h3>
                      <p className={styles.doacaoDescription}>
                        {solicitacao.doacao.descricao}
                      </p>
                    </div>
                  </div>
                )}
                <div className={styles.solicitacaoInfo}>
                  <div className={styles.motivo}>
                    <strong>Motivo:</strong>
                    <p>{solicitacao.motivo}</p>
                  </div>
                  <div className={styles.statusContainer}>
                    <span
                      className={styles.status}
                      style={{ backgroundColor: getStatusColor(solicitacao.status) }}
                    >
                      {solicitacao.status.toUpperCase()}
                    </span>
                    <span className={styles.date}>
                      {formatarData(solicitacao.createdAt)}
                    </span>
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

export default Solicitacoes;

