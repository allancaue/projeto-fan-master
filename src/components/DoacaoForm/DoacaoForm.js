import React, { useState } from 'react';
import Input from '../Input/Input';
import Textarea from '../Textarea/Textarea';
import Select from '../Select/Select';
import FileInput from '../FileInput/FileInput';
import Button from '../Button/Button';
import styles from './DoacaoForm.module.css';

const DoacaoForm = ({ onSubmit, initialData = null, loading = false }) => {
  const [formData, setFormData] = useState({
    titulo: initialData?.titulo || '',
    descricao: initialData?.descricao || '',
    categoria: initialData?.categoria || '',
    localizacao: initialData?.localizacao || '',
    cidade: initialData?.cidade || '',
    estado: initialData?.estado || '',
  });
  const [foto, setFoto] = useState(null);
  const [error, setError] = useState('');

  const categoriaOptions = [
    { value: 'roupas', label: 'Roupas' },
    { value: 'alimentos', label: 'Alimentos' },
    { value: 'brinquedos', label: 'Brinquedos' },
    { value: 'moveis', label: 'Móveis' },
    { value: 'eletronicos', label: 'Eletrônicos' },
    { value: 'livros', label: 'Livros' },
    { value: 'outros', label: 'Outros' },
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

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFoto(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await onSubmit(formData, foto);
    } catch (err) {
      setError(err.message || 'Erro ao salvar doação');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2 className={styles.title}>{initialData ? 'Editar Doação' : 'Nova Doação'}</h2>
      
      {error && <div className={styles.errorAlert}>{error}</div>}

      <Input
        label="Título"
        type="text"
        name="titulo"
        value={formData.titulo}
        onChange={handleChange}
        placeholder="Digite o título da doação"
        required
      />

      <Textarea
        label="Descrição"
        name="descricao"
        value={formData.descricao}
        onChange={handleChange}
        placeholder="Descreva a doação"
        required
        rows={5}
      />

      <Select
        label="Categoria"
        name="categoria"
        value={formData.categoria}
        onChange={handleChange}
        options={categoriaOptions}
        required
      />

      <Input
        label="Localização"
        type="text"
        name="localizacao"
        value={formData.localizacao}
        onChange={handleChange}
        placeholder="Digite a localização"
        required
      />

      <Input
        label="Cidade"
        type="text"
        name="cidade"
        value={formData.cidade}
        onChange={handleChange}
        placeholder="Digite a cidade"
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

      <FileInput
        label="Foto (opcional)"
        name="foto"
        onChange={handleFileChange}
        accept="image/*"
      />

      {initialData?.foto && !foto && (
        <div className={styles.currentImage}>
          <p>Imagem atual:</p>
          <img src={initialData.foto} alt="Doação atual" />
        </div>
      )}

      <Button type="submit" variant="primary" disabled={loading} className={styles.submitButton}>
        {loading ? 'Salvando...' : initialData ? 'Atualizar' : 'Cadastrar'}
      </Button>
    </form>
  );
};

export default DoacaoForm;

