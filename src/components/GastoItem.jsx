import { Calendar, Tag, Edit, Trash2 } from 'lucide-react';

const GastoItem = ({ expense, onEdit, onDelete }) => {
  return (
    <div className="glass-card expense-item">
      <div className="expense-info">
        <div className="expense-title">{expense.description}</div>
        <div className="expense-meta">
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Calendar size={14} /> {new Date(expense.date).toLocaleDateString('es-AR')}
          </span>
          <span className="expense-category">
            <Tag size={12} style={{ display: 'inline', marginRight: '0.25rem' }}/> 
            {expense.category}
          </span>
        </div>
      </div>
      <div className="expense-actions">
        <div className="expense-amount">
          ${expense.amount.toLocaleString('es-AR')}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn-icon" onClick={() => onEdit(expense)} title="Editar">
            <Edit size={18} />
          </button>
          <button className="btn-icon danger" onClick={() => onDelete(expense.id)} title="Eliminar">
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GastoItem;
