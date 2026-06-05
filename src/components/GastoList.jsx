import GastoItem from './GastoItem';
import { Receipt } from 'lucide-react';

const GastoList = ({ expenses, onEdit, onDelete }) => {
  if (expenses.length === 0) {
    return (
      <div className="glass-card empty-state">
        <Receipt size={48} opacity={0.5} />
        <p>No hay gastos registrados aún. ¡Añade tu primer gasto!</p>
      </div>
    );
  }

  // Sort by date descending
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="expense-list">
      {sortedExpenses.map(expense => (
        <GastoItem 
          key={expense.id} 
          expense={expense} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
};

export default GastoList;
