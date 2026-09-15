'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function PartnerDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchMe = async () => {
      try {
        const res = await fetch('/api/partner/me');
        if (!res.ok) {
          router.push('/partners');
          return;
        }
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
        router.push('/partners');
      } finally {
        setLoading(false);
      }
    };

    fetchMe();
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout?type=partner', { method: 'POST' });
    router.push('/partners');
    router.refresh();
  };

  const copyCoupon = () => {
    if (!data?.influencer?.coupon_code) return;
    navigator.clipboard.writeText(data.influencer.coupon_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
        Carregando painel do parceiro...
      </div>
    );
  }

  const { influencer, metrics, sales, payouts } = data || {};

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0A0A0A', color: '#FFF', padding: '32px 20px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1080px', margin: '0 auto' }}>

        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Image src="/logo-footer.png" alt="Gym Giants" width={120} height={35} style={{ objectFit: 'contain' }} />
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, textTransform: 'uppercase' }}>
                Olá, <span style={{ color: '#E63946' }}>{influencer?.name}</span>!
              </h1>
              <p style={{ color: '#888', fontSize: '0.8125rem', margin: 0 }}>Seu Portal Exclusivo de Parceiro Gym Giants</p>
            </div>
          </div>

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
            Sair da Conta
          </button>
        </div>

        {/* Box Destaque do Cupom */}
        <div style={{
          backgroundColor: '#141414',
          border: '1px solid #262626',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '28px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Seu Cupom de Divulgação</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
              <span style={{ fontSize: '1.75rem', fontWeight: 900, color: '#FF858D', letterSpacing: '0.05em' }}>
                {influencer?.coupon_code}
              </span>
              <button
                onClick={copyCoupon}
                style={{
                  backgroundColor: copied ? '#10B981' : '#222',
                  color: '#FFF',
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  fontWeight: 700
                }}
              >
                {copied ? 'Copiado! ✓' : 'Copiar Cupom'}
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#FFF', fontSize: '0.875rem' }}>
              Seus seguidores ganham: <strong style={{ color: '#E63946' }}>{influencer?.discount_percent}% de desconto</strong>
            </div>
            <div style={{ color: '#FFF', fontSize: '0.875rem', marginTop: '4px' }}>
              Você ganha: <strong style={{ color: '#10B981' }}>{influencer?.commission_percent}% de comissão</strong> sobre o valor vendido
            </div>
          </div>
        </div>

        {/* Métricas do Parceiro */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Vendas Geradas</span>
            <p style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0 0', color: '#FFF' }}>{metrics?.totalSalesCount || 0}</p>
          </div>

          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Faturamento Gerado</span>
            <p style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0 0', color: '#10B981' }}>
              R$ {Number(metrics?.totalRevenue || 0).toFixed(2)}
            </p>
          </div>

          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Comissão a Receber (PIX)</span>
            <p style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0 0', color: '#F59E0B' }}>
              R$ {Number(metrics?.pendingCommission || 0).toFixed(2)}
            </p>
          </div>

          <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
            <span style={{ color: '#888', fontSize: '0.8125rem', textTransform: 'uppercase', fontWeight: 600 }}>Comissões Já Pagas</span>
            <p style={{ fontSize: '2rem', fontWeight: 800, margin: '8px 0 0', color: '#60A5FA' }}>
              R$ {Number(metrics?.paidCommission || 0).toFixed(2)}
            </p>
          </div>
        </div>

        {/* Tabela de Vendas em Tempo Real */}
        <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', overflowX: 'auto', marginBottom: '32px' }}>
          <div style={{ padding: '20px', borderBottom: '1px solid #262626' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 800, margin: 0, textTransform: 'uppercase' }}>
              Histórico de Vendas com seu Cupom
            </h2>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#1A1A1A', color: '#888', borderBottom: '1px solid #262626' }}>
                <th style={{ padding: '16px' }}>Data</th>
                <th style={{ padding: '16px' }}>Valor do Pedido</th>
                <th style={{ padding: '16px' }}>Sua Comissão</th>
                <th style={{ padding: '16px' }}>Status Repasse</th>
              </tr>
            </thead>
            <tbody>
              {(!sales || sales.length === 0) ? (
                <tr>
                  <td colSpan="4" style={{ padding: '32px', textAlign: 'center', color: '#666' }}>
                    Nenhuma venda registrada ainda. Compartilhe seu cupom <strong>{influencer?.coupon_code}</strong> nas redes sociais para começar a faturar!
                  </td>
                </tr>
              ) : (
                sales.map(s => (
                  <tr key={s.id} style={{ borderBottom: '1px solid #222' }}>
                    <td style={{ padding: '16px', color: '#888' }}>{new Date(s.created_at).toLocaleDateString('pt-BR')}</td>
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
                        {s.payout_status === 'paid' ? 'PIX Efetuado' : 'Aguardando Repasse'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Informações Bancárias / PIX */}
        <div style={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 10px', color: '#FFF' }}>Dados de Recebimento (PIX)</h3>
          <p style={{ color: '#888', fontSize: '0.875rem', margin: '0 0 12px' }}>
            Seus pagamentos são enviados diretamente para a chave cadastrada abaixo:
          </p>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span style={{ backgroundColor: '#1C1C1C', border: '1px solid #333', padding: '8px 14px', borderRadius: '6px', fontSize: '0.875rem', color: '#10B981', fontWeight: 700 }}>
              {influencer?.pix_key_type?.toUpperCase()}: {influencer?.pix_key || 'Não informada'}
            </span>
            <span style={{ color: '#666', fontSize: '0.8125rem' }}>
              Para alterar sua chave, contate a diretoria da Gym Giants.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
