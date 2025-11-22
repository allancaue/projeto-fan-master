import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import Textarea from '../../components/Textarea/Textarea';
import Button from '../../components/Button/Button';
import styles from './SolicitarDoacao.module.css';

const SolicitarDoacao = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [motivo, setMotivo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [doacao, setDoacao] = useState(null);

  useEffect(() => {
    // Buscar dados da doação para exibir
    const buscarDoacao = async () => {
      try {
        const doacoes = await api.getDoacoes();
        const doacaoEncontrada = doacoes.find((d) => d.id === id);
        if (doacaoEncontrada) {
          setDoacao(doacaoEncontrada);
        }
      } catch (err) {
        setError('Erro ao carregar dados da doação');
      }
    };
    buscarDoacao();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!motivo.trim()) {
      setError('Por favor, informe o motivo da solicitação');
      return;
    }

    setLoading(true);
    try {
      await api.createSolicitacao(id, motivo);
      alert('Solicitação enviada com sucesso!');
      navigate('/solicitacoes');
    } catch (err) {
      setError(err.message || 'Erro ao enviar solicitação');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Solicitar Doação</h1>

        {doacao && (
          <div className={styles.doacaoInfo}>
            <h2>{doacao.titulo}</h2>
            {doacao.foto && <img src={doacao.foto} alt={doacao.titulo} />}
            <p>{doacao.descricao}</p>
            <p className={styles.location}>
              {doacao.cidade}, {doacao.estado}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          {error && <div className={styles.error}>{error}</div>}

          <Textarea
            label="Motivo da Solicitação"
            name="motivo"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            placeholder="Explique por que você precisa desta doação..."
            required
            rows={6}
          />

          <div className={styles.actions}>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/doacoes')}
            >
              Cancelar
            </Button>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'Enviando...' : 'Enviar Solicitação'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SolicitarDoacao;

