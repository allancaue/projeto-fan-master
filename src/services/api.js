const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    
    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    const response = await fetch(`${API_URL}${endpoint}`, config);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro na requisição' }));
      throw new Error(error.message || 'Erro na requisição');
    }

    return response.json();
  },

  async requestWithFile(endpoint, formData, options = {}) {
    const token = localStorage.getItem('token');
    
    const config = {
      ...options,
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    // Remove Content-Type para o browser definir automaticamente com boundary
    delete config.headers['Content-Type'];

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...config,
      body: formData,
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro na requisição' }));
      throw new Error(error.message || 'Erro na requisição');
    }

    return response.json();
  },

  // Autenticação
  async signup(data) {
    return this.request('/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async login(email, senha) {
    return this.request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha }),
    });
  },

  // Usuários
  async updateUser(userId, data) {
    return this.request(`/usuarios/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  // Doações
  async createDoacao(data, foto) {
    const formData = new FormData();
    formData.append('titulo', data.titulo);
    formData.append('descricao', data.descricao);
    formData.append('categoria', data.categoria);
    formData.append('localizacao', data.localizacao);
    formData.append('cidade', data.cidade);
    formData.append('estado', data.estado);
    if (foto) {
      formData.append('foto', foto);
    }

    return this.requestWithFile('/doacoes', formData, {
      method: 'POST',
    });
  },

  async getDoacoes() {
    return this.request('/doacoes');
  },

  async getHistoricoDoacoes() {
    return this.request('/api/doacoes/historico');
  },

  async updateDoacao(doacaoId, data, foto) {
    const formData = new FormData();
    if (data.titulo) formData.append('titulo', data.titulo);
    if (data.descricao) formData.append('descricao', data.descricao);
    if (data.categoria) formData.append('categoria', data.categoria);
    if (data.localizacao) formData.append('localizacao', data.localizacao);
    if (data.cidade) formData.append('cidade', data.cidade);
    if (data.estado) formData.append('estado', data.estado);
    if (foto) {
      formData.append('foto', foto);
    }

    return this.requestWithFile(`/doacoes/${doacaoId}`, formData, {
      method: 'PUT',
    });
  },

  async deleteDoacao(doacaoId) {
    return this.request(`/doacoes/${doacaoId}`, {
      method: 'DELETE',
    });
  },

  async filtrarDoacoes(filtros) {
    const params = new URLSearchParams(filtros).toString();
    return this.request(`/doacoes/filtrar?${params}`);
  },

  // Solicitações
  async createSolicitacao(doacao_id, motivo) {
    return this.request('/solicitacoes', {
      method: 'POST',
      body: JSON.stringify({ doacao_id, motivo }),
    });
  },

  async getHistoricoSolicitacoes() {
    return this.request('/solicitacoes/historico');
  },
};

export default api;

