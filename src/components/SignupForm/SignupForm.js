import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import Input from '../Input/Input';
import Select from '../Select/Select';
import Button from '../Button/Button';
import styles from './SignupForm.module.css';

const SignupForm = () => {
  const [formData, setFormData] = useState({
    cargo: '',
    nome: '',
    email: '',
    telefone: '',
    identidade: '',
    endereco: '',
    cidade: '',
    estado: '',
    cep: '',
    senha: '',
    confirmarSenha: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const cargoOptions = [
    { value: 'doador', label: 'Doador' },
    { value: 'receptor', label: 'Receptor' },
  ];

  const estados = [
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.senha !== formData.confirmarSenha) {
      setError('As senhas não coincidem');
      return;
    }

    if (formData.senha.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    setLoading(true);

    try {
      const { confirmarSenha, ...dataToSend } = formData;
      await signup(dataToSend);
      alert('Cadastro realizado com sucesso! Faça login para continuar.');
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Erro ao cadastrar usuário');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.title}>Cadastro</h2>
      
      {error && <div className={styles.errorAlert}>{error}</div>}

      <Select
        label="Cargo"
        name="cargo"
        value={formData.cargo}
        onChange={handleChange}
        options={cargoOptions}
        required
      />

      <Input
        label="Nome Completo"
        type="text"
        name="nome"
        value={formData.nome}
        onChange={handleChange}
        placeholder="Digite seu nome completo"
        required
      />

      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Digite seu email"
        required
      />

      <Input
        label="Telefone"
        type="tel"
        name="telefone"
        value={formData.telefone}
        onChange={handleChange}
        placeholder="(00) 00000-0000"
        required
      />

      <Input
        label="Identidade (RG)"
        type="text"
        name="identidade"
        value={formData.identidade}
        onChange={handleChange}
        placeholder="Digite seu RG"
        required
      />

      <Input
        label="Endereço"
        type="text"
        name="endereco"
        value={formData.endereco}
        onChange={handleChange}
        placeholder="Digite seu endereço"
        required
      />

      <Input
        label="Cidade"
        type="text"
        name="cidade"
        value={formData.cidade}
        onChange={handleChange}
        placeholder="Digite sua cidade"
        required
      />

      <Select
        label="Estado"
        name="estado"
        value={formData.estado}
        onChange={handleChange}
        options={estados}
        required
      />

      <Input
        label="CEP"
        type="text"
        name="cep"
        value={formData.cep}
        onChange={handleChange}
        placeholder="00000-000"
        required
      />

      <Input
        label="Senha"
        type="password"
        name="senha"
        value={formData.senha}
        onChange={handleChange}
        placeholder="Digite sua senha"
        required
      />

      <Input
        label="Confirmar Senha"
        type="password"
        name="confirmarSenha"
        value={formData.confirmarSenha}
        onChange={handleChange}
        placeholder="Confirme sua senha"
        required
      />

      <Button type="submit" variant="primary" disabled={loading} className={styles.submitButton}>
        {loading ? 'Cadastrando...' : 'Cadastrar'}
      </Button>
    </form>
  );
};

export default SignupForm;

