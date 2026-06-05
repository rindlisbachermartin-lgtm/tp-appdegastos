import { DollarSign, TrendingUp } from 'lucide-react';

const Resumen = ({ total, highestExpense }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="glass-card summary-dashboard">
        <div>
          <div className="summary-label">Gastos Totales</div>
          <div className="summary-amount">${total.toLocaleString('es-AR')}</div>
        </div>
        <div className="btn-icon" style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'var(--text-primary)', padding: '1rem', borderRadius: '12px' }}>
          <DollarSign size={48} />
        </div>
      </div>
      
      <div className="glass-card summary-dashboard">
        <div>
          <div className="summary-label">Gasto Más Alto</div>
          <div className="summary-amount">${highestExpense.toLocaleString('es-AR')}</div>
        </div>
        <div className="btn-icon" style={{ background: 'rgba(255, 255, 255, 0.1)', color: 'var(--text-primary)', padding: '1rem', borderRadius: '12px' }}>
          <TrendingUp size={48} />
        </div>
      </div>
    </div>
  );
};

export default Resumen;
