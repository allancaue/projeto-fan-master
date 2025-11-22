import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import api from '../../services/api';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import styles from './Perfil.module.css';

const Perfil = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Nota: A API não tem endpoint para buscar dados do usuário
  // Este é um exemplo de como seria se tivesse
  // Por enquanto, apenas permite atualizar

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.senha && formData.senha !== formData.confirmarSenha) {
      setError('As senhas não coincidem');
      return;
    }

    if (formData.senha && formData.senha.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    setLoading(true);

    try {
      const dataToSend = { ...formData };
      if (dataToSend.confirmarSenha) {
        delete dataToSend.confirmarSenha;
      }
      if (!dataToSend.senha) {
        delete dataToSend.senha;
      }

      await api.updateUser(user.id, dataToSend);
      setSuccess('Perfil atualizado com sucesso!');
      setFormData({
        ...formData,
        senha: '',
        confirmarSenha: '',
      });
    } catch (err) {
      setError(err.message || 'Erro ao atualizar perfil');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Meu Perfil</h1>

        {error && <div className={styles.error}>{error}</div>}
        {success && <div className={styles.success}>{success}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="Nome Completo"
            type="text"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Digite seu nome completo"
          />

          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Digite seu email"
          />

          <Input
            label="Telefone"
            type="tel"
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
            placeholder="(00) 00000-0000"
          />

          <Input
            label="Identidade (RG)"
            type="text"
            name="identidade"
            value={formData.identidade}
            onChange={handleChange}
            placeholder="Digite seu RG"
          />

          <Input
            label="Endereço"
            type="text"
            name="endereco"
            value={formData.endereco}
            onChange={handleChange}
            placeholder="Digite seu endereço"
          />

          <Input
            label="Cidade"
            type="text"
            name="cidade"
            value={formData.cidade}
            onChange={handleChange}
            placeholder="Digite sua cidade"
          />

          <Input
            label="Estado"
            type="text"
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            placeholder="Digite seu estado"
          />

          <Input
            label="CEP"
            type="text"
            name="cep"
            value={formData.cep}
            onChange={handleChange}
            placeholder="00000-000"
          />

          <div className={styles.passwordSection}>
            <h3>Alterar Senha (opcional)</h3>
            <Input
              label="Nova Senha"
              type="password"
              name="senha"
              value={formData.senha}
              onChange={handleChange}
              placeholder="Deixe em branco para não alterar"
            />

            <Input
              label="Confirmar Nova Senha"
              type="password"
              name="confirmarSenha"
              value={formData.confirmarSenha}
              onChange={handleChange}
              placeholder="Confirme a nova senha"
            />
          </div>

          <Button type="submit" variant="primary" disabled={loading} className={styles.submitButton}>
            {loading ? 'Salvando...' : 'Salvar Alterações'}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Perfil;

