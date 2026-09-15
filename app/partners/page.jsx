'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function PartnerLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Credenciais inválidas');
      }

      router.push('/partners/dashboard');
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0A0A0A',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      color: '#FFFFFF'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        backgroundColor: '#141414',
        border: '1px solid #262626',
        borderRadius: '16px',
        padding: '36px 32px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <Image 
            src="/logo-footer.png" 
            alt="Gym Giants Logo" 
            width={140} 
            height={40} 
            style={{ objectFit: 'contain', margin: '0 auto 16px' }}
          />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
            Portal do <span style={{ color: '#E63946' }}>Parceiro</span>
          </h1>
          <p style={{ color: '#888', fontSize: '0.875rem', marginTop: '6px' }}>
            Acompanhe suas vendas e comissões da Gym Giants
          </p>
        </div>

        {error && (
          <div style={{
            backgroundColor: '#3b1219',
            border: '1px solid #E63946',
            color: '#FF858D',
            padding: '12px',
            borderRadius: '8px',
            fontSize: '0.875rem',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '6px' }}>
              Seu E-mail Cadastrado
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seuemail@exemplo.com"
              style={{
                width: '100%',
                padding: '12px 14px',
                backgroundColor: '#1C1C1C',
                border: '1px solid #333',
                borderRadius: '8px',
                color: '#FFF',
                fontSize: '0.9375rem',
                outline: 'none'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '6px' }}>
              Sua Senha
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '12px 14px',
                backgroundColor: '#1C1C1C',
                border: '1px solid #333',
                borderRadius: '8px',
                color: '#FFF',
                fontSize: '0.9375rem',
                outline: 'none'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: loading ? '#555' : '#E63946',
              color: '#FFF',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '8px',
              transition: 'all 0.2s',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            {loading ? 'Entrando...' : 'Acessar Meu Painel'}
          </button>
        </form>
      </div>
    </div>
  );
}
