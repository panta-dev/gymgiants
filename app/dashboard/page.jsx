'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [influencers, setInfluencers] = useState([]);
  const [sales, setSales] = useState([]);
  const [activeTab, setActiveTab] = useState('influencers'); // 'influencers' | 'sales'
  const [showModal, setShowModal] = useState(false);
  const [editingInfluencer, setEditingInfluencer] = useState(null);

  // Form de cadastro/edição
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    instagram: '',
    coupon_code: '',
    discount_percent: 10,
    commission_percent: 10,
    pix_key_type: 'cpf',
    pix_key: '',
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resInf, resSales] = await Promise.all([
        fetch('/api/influencers'),
        fetch('/api/sales')
      ]);

      if (resInf.status === 401 || resSales.status === 401) {
        router.push('/admin');
        return;
      }

      const dataInf = await resInf.json();
      const dataSales = await resSales.json();

      setInfluencers(dataInf.influencers || []);
      setSales(dataSales.sales || []);
    } catch (err) {
      console.error('Erro ao buscar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout?type=admin', { method: 'POST' });
    router.push('/admin');
    router.refresh();
  };

  const handleSaveInfluencer = async (e) => {
    e.preventDefault();
    try {
      const method = editingInfluencer ? 'PUT' : 'POST';
      const payload = editingInfluencer ? { ...formData, id: editingInfluencer.id } : formData;

      const res = await fetch('/api/influencers', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error);

      setShowModal(false);
      setEditingInfluencer(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        instagram: '',
        coupon_code: '',
        discount_percent: 10,
        commission_percent: 10,
        pix_key_type: 'cpf',
        pix_key: '',
      });
      fetchData();
    } catch (err) {
      alert('Erro: ' + err.message);
    }
  };

  const handleDeleteInfluencer = async (id) => {
    if (!confirm('Deseja realmente excluir este influenciador?')) return;
    try {
      await fetch(`/api/influencers?id=${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) {
      alert('Erro ao excluir: ' + err.message);
    }
  };

  const handleLiquidate = async (influencerId, name) => {
    if (!confirm(`Confirmar repasse/pagamento das comissões pendentes para ${name}?`)) return;
    try {
      const res = await fetch('/api/sales', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ influencerId }),
      });
      const data = await res.json();
      if (data.success) {
        alert(`Sucesso! R$ ${Number(data.totalLiquidado).toFixed(2)} marcados como pagos via PIX.`);
        fetchData();
      }
    } catch (err) {
      alert('Erro ao liquidar: ' + err.message);
    }
  };

  // KPIs Gerais
  const totalFaturadoInfluencers = sales.reduce((acc, s) => acc + Number(s.total_amount || 0), 0);
  const totalComissoesPagas = influencers.reduce((acc, i) => acc + Number(i.paidCommission || 0), 0);
  const totalComissoesPendentes = influencers.reduce((acc, i) => acc + Number(i.pendingCommission || 0), 0);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0A0A0A', color: '#FFF', padding: '32px 20px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        
        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Image src="/logo-footer.png" alt="Gym Giants" width={120} height={35} style={{ objectFit: 'contain' }} />
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, textTransform: 'uppercase' }}>
                Painel <span style={{ color: '#E63946' }}>Diretoria</span>
              </h1>
              <p style={{ color: '#777', fontSize: '0.8125rem', margin: 0 }}>Gestão Geral de Influenciadores & Comissões</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => {
                setEditingInfluencer(null);
                setFormData({
                  name: '',
                  email: '',
                  password: '',
                  instagram: '',
                  coupon_code: '',
                  discount_percent: 10,
                  commission_percent: 10,
                  pix_key_type: 'cpf',
                  pix_key: '',
                });
                setShowModal(true);
              }}
              style={{
                backgroundColor: '#E63946',
                color: '#FFF',
                border: 'none',
                padding: '10px 18px',
                borderRadius: '8px',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              + Novo Influenciador
            </button>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: '#1E1E1E',
                color: '#CCC',
                border: '1px solid #333',
                padding: '10px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              Sair
            </button>
          </div>
        </div>

        {/* Cards de Métricas Principais */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Influenciadores Ativos</span>
            <p style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0 0', color: '#FFF' }}>{influencers.length}</p>
          </div>

          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Total Vendas por Cupons</span>
            <p style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0 0', color: '#10B981' }}>
              R$ {totalFaturadoInfluencers.toFixed(2)}
            </p>
          </div>

          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Comissões a Pagar (Pendente)</span>
            <p style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0 0', color: '#F59E0B' }}>
              R$ {totalComissoesPendentes.toFixed(2)}
            </p>
          </div>

          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Total Comissões Já Pagas</span>
            <p style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0 0', color: '#60A5FA' }}>
              R$ {totalComissoesPagas.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Abas */}
        <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid #262626', marginBottom: '24px' }}>
          <button
            onClick={() => setActiveTab('influencers')}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'influencers' ? '2px solid #E63946' : '2px solid transparent',
              color: activeTab === 'influencers' ? '#FFF' : '#777',
              padding: '12px 16px',
              fontWeight: 700,
              fontSize: '0.9375rem',
              cursor: 'pointer'
            }}
          >
            Influenciadores ({influencers.length})
          </button>
          <button
            onClick={() => setActiveTab('sales')}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'sales' ? '2px solid #E63946' : '2px solid transparent',
              color: activeTab === 'sales' ? '#FFF' : '#777',
              padding: '12px 16px',
              fontWeight: 700,
              fontSize: '0.9375rem',
              cursor: 'pointer'
            }}
          >
            Histórico de Vendas ({sales.length})
          </button>
        </div>

        {/* Tabela de Influenciadores */}
        {activeTab === 'influencers' && (
          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#1A1A1A', color: '#888', borderBottom: '1px solid #262626' }}>
                  <th style={{ padding: '16px' }}>Influenciador</th>
                  <th style={{ padding: '16px' }}>Cupom / %</th>
                  <th style={{ padding: '16px' }}>Chave PIX</th>
                  <th style={{ padding: '16px' }}>Vendas</th>
                  <th style={{ padding: '16px' }}>Faturamento</th>
                  <th style={{ padding: '16px' }}>Saldo a Pagar</th>
                  <th style={{ padding: '16px', textAlign: 'right' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {influencers.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ padding: '32px', textAlign: 'center', color: '#666' }}>
                      Nenhum influenciador cadastrado ainda. Clique em "+ Novo Influenciador" acima para adicionar o primeiro!
                    </td>
                  </tr>
                ) : (
                  influencers.map(inf => (
                    <tr key={inf.id} style={{ borderBottom: '1px solid #222' }}>
                      <td style={{ padding: '16px' }}>
                        <strong>{inf.name}</strong>
                        <div style={{ color: '#888', fontSize: '0.75rem' }}>{inf.email}</div>
                        {inf.instagram && <div style={{ color: '#E63946', fontSize: '0.75rem' }}>@{inf.instagram.replace('@', '')}</div>}
                      </td>
                      <td style={{ padding: '16px' }}>
                        <span style={{ backgroundColor: '#222', padding: '4px 8px', borderRadius: '4px', fontWeight: 700, color: '#FF858D' }}>
                          {inf.coupon_code}
                        </span>
                        <div style={{ color: '#777', fontSize: '0.75rem', marginTop: '4px' }}>
                          {inf.discount_percent}% OFF / {inf.commission_percent}% Comiss.
                        </div>
                      </td>
                      <td style={{ padding: '16px' }}>
                        <div style={{ color: '#FFF' }}>{inf.pix_key || 'Não cadastrada'}</div>
                        <div style={{ color: '#777', fontSize: '0.75rem', textTransform: 'uppercase' }}>{inf.pix_key_type}</div>
                      </td>
                      <td style={{ padding: '16px' }}>{inf.totalSalesCount} pedidos</td>
                      <td style={{ padding: '16px', color: '#10B981', fontWeight: 700 }}>
                        R$ {Number(inf.totalRevenue || 0).toFixed(2)}
                      </td>
                      <td style={{ padding: '16px' }}>
                        <div style={{ fontWeight: 800, color: Number(inf.pendingCommission) > 0 ? '#F59E0B' : '#888' }}>
                          R$ {Number(inf.pendingCommission || 0).toFixed(2)}
                        </div>
                        {Number(inf.pendingCommission) > 0 && (
                          <button
                            onClick={() => handleLiquidate(inf.id, inf.name)}
                            style={{
                              backgroundColor: '#10B981',
                              color: '#FFF',
                              border: 'none',
                              padding: '4px 8px',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              marginTop: '6px'
                            }}
                          >
                            Pagar PIX
                          </button>
                        )}
                      </td>
                      <td style={{ padding: '16px', textAlign: 'right' }}>
                        <button
                          onClick={() => {
                            setEditingInfluencer(inf);
                            setFormData({
                              name: inf.name,
                              email: inf.email,
                              password: '',
                              instagram: inf.instagram || '',
                              coupon_code: inf.coupon_code,
                              discount_percent: inf.discount_percent,
                              commission_percent: inf.commission_percent,
                              pix_key_type: inf.pix_key_type || 'cpf',
                              pix_key: inf.pix_key || '',
                            });
                            setShowModal(true);
                          }}
                          style={{
                            backgroundColor: '#262626',
                            color: '#FFF',
                            border: 'none',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            cursor: 'pointer',
                            marginRight: '8px'
                          }}
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDeleteInfluencer(inf.id)}
                          style={{
                            backgroundColor: '#3b1219',
                            color: '#FF858D',
                            border: 'none',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Tabela de Vendas */}
        {activeTab === 'sales' && (
          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#1A1A1A', color: '#888', borderBottom: '1px solid #262626' }}>
                  <th style={{ padding: '16px' }}>Pedido Yampi</th>
                  <th style={{ padding: '16px' }}>Data</th>
                  <th style={{ padding: '16px' }}>Cupom / Influenciador</th>
                  <th style={{ padding: '16px' }}>Cliente</th>
                  <th style={{ padding: '16px' }}>Valor Total</th>
                  <th style={{ padding: '16px' }}>Comissão</th>
                  <th style={{ padding: '16px' }}>Repasse PIX</th>
                </tr>
              </thead>
              <tbody>
                {sales.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ padding: '32px', textAlign: 'center', color: '#666' }}>
                      Nenhuma venda por cupom registrada ainda. Quando os clientes comprarem usando os cupons na Yampi, aparecerão automaticamente aqui!
                    </td>
                  </tr>
                ) : (
                  sales.map(s => (
                    <tr key={s.id} style={{ borderBottom: '1px solid #222' }}>
                      <td style={{ padding: '16px', fontWeight: 700 }}>#{s.yampi_order_id}</td>
                      <td style={{ padding: '16px', color: '#888' }}>{new Date(s.created_at).toLocaleDateString('pt-BR')}</td>
                      <td style={{ padding: '16px' }}>
                        <span style={{ backgroundColor: '#222', padding: '3px 6px', borderRadius: '4px', fontWeight: 700, color: '#FF858D' }}>
                          {s.coupon_code}
                        </span>
                        <div style={{ color: '#AAA', fontSize: '0.75rem', marginTop: '3px' }}>
                          {s.influencers?.name || 'Influenciador'}
                        </div>
                      </td>
                      <td style={{ padding: '16px' }}>
                        {s.customer_name}
                        <div style={{ color: '#777', fontSize: '0.75rem' }}>{s.customer_email}</div>
                      </td>
                      <td style={{ padding: '16px', fontWeight: 700 }}>R$ {Number(s.total_amount).toFixed(2)}</td>
                      <td style={{ padding: '16px', color: '#10B981', fontWeight: 700 }}>R$ {Number(s.commission_amount).toFixed(2)}</td>
                      <td style={{ padding: '16px' }}>
                        <span style={{
                          backgroundColor: s.payout_status === 'paid' ? '#064e3b' : '#78350f',
                          color: s.payout_status === 'paid' ? '#34d399' : '#fde68a',
                          padding: '4px 8px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          textTransform: 'uppercase'
                        }}>
                          {s.payout_status === 'paid' ? 'Pago' : 'Pendente'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Modal de Cadastro/Edição de Influenciador */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          zIndex: 9999
        }}>
          <div style={{
            backgroundColor: '#141414',
            border: '1px solid #333',
            borderRadius: '16px',
            width: '100%',
            maxWidth: '540px',
            padding: '28px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '0 0 20px', textTransform: 'uppercase' }}>
              {editingInfluencer ? 'Editar Influenciador' : 'Novo Influenciador'}
            </h2>

            <form onSubmit={handleSaveInfluencer} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                    E-mail (Login do Parceiro)
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                    {editingInfluencer ? 'Nova Senha (opcional)' : 'Senha de Acesso'}
                  </label>
                  <input
                    type="password"
                    required={!editingInfluencer}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                    style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                    Código do Cupom
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.coupon_code}
                    onChange={(e) => setFormData({ ...formData, coupon_code: e.target.value.toUpperCase() })}
                    placeholder="EX: RENATO10"
                    style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF', fontWeight: 700 }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                    Instagram (@)
                  </label>
                  <input
                    type="text"
                    value={formData.instagram}
                    onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                    placeholder="@perfil"
                    style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                    Desconto para o Cliente (%)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="90"
                    value={formData.discount_percent}
                    onChange={(e) => setFormData({ ...formData, discount_percent: e.target.value })}
                    style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                    Comissão do Parceiro (%)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="90"
                    value={formData.commission_percent}
                    onChange={(e) => setFormData({ ...formData, commission_percent: e.target.value })}
                    style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                    Tipo PIX
                  </label>
                  <select
                    value={formData.pix_key_type}
                    onChange={(e) => setFormData({ ...formData, pix_key_type: e.target.value })}
                    style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF' }}
                  >
                    <option value="cpf">CPF</option>
                    <option value="cnpj">CNPJ</option>
                    <option value="email">E-mail</option>
                    <option value="telefone">Telefone</option>
                    <option value="aleatoria">Aleatória</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: '#AAA', marginBottom: '4px' }}>
                    Chave PIX para Repasse
                  </label>
                  <input
                    type="text"
                    value={formData.pix_key}
                    onChange={(e) => setFormData({ ...formData, pix_key: e.target.value })}
                    placeholder="Chave para receber os repasses"
                    style={{ width: '100%', padding: '10px', backgroundColor: '#1C1C1C', border: '1px solid #333', borderRadius: '6px', color: '#FFF' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ backgroundColor: '#222', color: '#AAA', border: 'none', padding: '10px 18px', borderRadius: '6px', cursor: 'pointer' }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  style={{ backgroundColor: '#E63946', color: '#FFF', border: 'none', padding: '10px 22px', borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
