import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Button from '../../components/Button/Button';
import Select from '../../components/Select/Select';
import Input from '../../components/Input/Input';
import styles from './Doacoes.module.css';

const Doacoes = () => {
  const [doacoes, setDoacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtros, setFiltros] = useState({
    categoria: '',
    cidade: '',
    estado: '',
    ordenar: 'recente',
  });

  const categoriaOptions = [
    { value: '', label: 'Todas as categorias' },
    { value: 'roupas', label: 'Roupas' },
    { value: 'alimentos', label: 'Alimentos' },
    { value: 'brinquedos', label: 'Brinquedos' },
    { value: 'moveis', label: 'Móveis' },
    { value: 'eletronicos', label: 'Eletrônicos' },
    { value: 'livros', label: 'Livros' },
    { value: 'outros', label: 'Outros' },
  ];

  const estados = [
    { value: '', label: 'Todos os estados' },
    { value: 'AC', label: 'Acre' },
    { value: 'AL', label: 'Alagoas' },
    { value: 'AP', label: 'Amapá' },
    { value: 'AM', label: 'Amazonas' },
    { value: 'BA', label: 'Bahia' },
    { value: 'CE', label: 'Ceará' },
    { value: 'DF', label: 'Distrito Federal' },
    { value: 'ES', label: 'Espírito Santo' },
    { value: 'GO', label: 'Goiás' },
    { value: 'MA', label: 'Maranhão' },
    { value: 'MT', label: 'Mato Grosso' },
    { value: 'MS', label: 'Mato Grosso do Sul' },
    { value: 'MG', label: 'Minas Gerais' },
    { value: 'PA', label: 'Pará' },
    { value: 'PB', label: 'Paraíba' },
    { value: 'PR', label: 'Paraná' },
    { value: 'PE', label: 'Pernambuco' },
    { value: 'PI', label: 'Piauí' },
    { value: 'RJ', label: 'Rio de Janeiro' },
    { value: 'RN', label: 'Rio Grande do Norte' },
    { value: 'RS', label: 'Rio Grande do Sul' },
    { value: 'RO', label: 'Rondônia' },
    { value: 'RR', label: 'Roraima' },
    { value: 'SC', label: 'Santa Catarina' },
    { value: 'SP', label: 'São Paulo' },
    { value: 'SE', label: 'Sergipe' },
    { value: 'TO', label: 'Tocantins' },
  ];

  const ordenarOptions = [
    { value: 'recente', label: 'Mais recentes' },
    { value: 'antiga', label: 'Mais antigas' },
  ];

  useEffect(() => {
    carregarDoacoes();
  }, []);

  const carregarDoacoes = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await api.getDoacoes();
      setDoacoes(data);
    } catch (err) {
      setError(err.message || 'Erro ao carregar doações');
    } finally {
      setLoading(false);
    }
  };

  const handleFiltroChange = (e) => {
    setFiltros({
      ...filtros,
      [e.target.name]: e.target.value,
    });
  };

  const aplicarFiltros = async () => {
    try {
      setLoading(true);
      setError('');
      const filtrosLimpos = Object.fromEntries(
        Object.entries(filtros).filter(([_, value]) => value !== '')
      );
      const data = await api.filtrarDoacoes(filtrosLimpos);
      setDoacoes(data);
    } catch (err) {
      setError(err.message || 'Erro ao filtrar doações');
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

  if (loading && doacoes.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Carregando doações...</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Doações Disponíveis</h1>

        <div className={styles.filtros}>
          <Select
            label="Categoria"
            name="categoria"
            value={filtros.categoria}
            onChange={handleFiltroChange}
            options={categoriaOptions}
          />

          <Input
            label="Cidade"
            type="text"
            name="cidade"
            value={filtros.cidade}
            onChange={handleFiltroChange}
            placeholder="Filtrar por cidade"
          />

          <Select
            label="Estado"
            name="estado"
            value={filtros.estado}
            onChange={handleFiltroChange}
            options={estados}
          />

          <Select
            label="Ordenar"
            name="ordenar"
            value={filtros.ordenar}
            onChange={handleFiltroChange}
            options={ordenarOptions}
          />

          <Button variant="primary" onClick={aplicarFiltros} className={styles.filtroButton}>
            Aplicar Filtros
          </Button>

          <Button variant="secondary" onClick={carregarDoacoes} className={styles.filtroButton}>
            Limpar Filtros
          </Button>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        {doacoes.length === 0 ? (
          <div className={styles.empty}>Nenhuma doação disponível no momento.</div>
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
                  <Link to={`/solicitar-doacao/${doacao.id}`} className={styles.solicitarLink}>
                    <Button variant="success" className={styles.solicitarButton}>
                      Solicitar Doação
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Doacoes;

