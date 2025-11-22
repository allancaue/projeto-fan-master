import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Navbar from './components/Navbar/Navbar';

// Páginas
import Login from './pages/Login/Login';
import Signup from './pages/Signup/Signup';
import Home from './pages/Home/Home';
import Doacoes from './pages/Doacoes/Doacoes';
import NovaDoacao from './pages/NovaDoacao/NovaDoacao';
import MinhasDoacoes from './pages/MinhasDoacoes/MinhasDoacoes';
import EditarDoacao from './pages/EditarDoacao/EditarDoacao';
import SolicitarDoacao from './pages/SolicitarDoacao/SolicitarDoacao';
import Solicitacoes from './pages/Solicitacoes/Solicitacoes';
import Perfil from './pages/Perfil/Perfil';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/doacoes"
              element={
                <ProtectedRoute>
                  <Doacoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/nova-doacao"
              element={
                <ProtectedRoute>
                  <NovaDoacao />
                </ProtectedRoute>
              }
            />
            <Route
              path="/minhas-doacoes"
              element={
                <ProtectedRoute>
                  <MinhasDoacoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/editar-doacao/:id"
              element={
                <ProtectedRoute>
                  <EditarDoacao />
                </ProtectedRoute>
              }
            />
            <Route
              path="/solicitar-doacao/:id"
              element={
                <ProtectedRoute>
                  <SolicitarDoacao />
                </ProtectedRoute>
              }
            />
            <Route
              path="/solicitacoes"
              element={
                <ProtectedRoute>
                  <Solicitacoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/perfil"
              element={
                <ProtectedRoute>
                  <Perfil />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

