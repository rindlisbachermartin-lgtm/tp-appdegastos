import { useState, useEffect } from 'react';
import { PlusCircle, Edit2, X } from 'lucide-react';

const GastoForm = ({ onSave, editingExpense, onCancelEdit, categories }) => {
  const [expense, setExpense] = useState({
    description: '',
    amount: '',
    date: '',
    category: ''
  });

  useEffect(() => {
    if (editingExpense) {
      setExpense(editingExpense);
    } else {
      setExpense({ description: '', amount: '', date: '', category: '' });
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense(prev => ({ ...prev, [name]: name === 'amount' ? Number(value) : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!expense.description || !expense.amount || !expense.date || !expense.category) return;
    onSave(expense);
    if (!editingExpense) {
      setExpense({ description: '', amount: '', date: '', category: '' });
    }
  };

  return (
    <div className="glass-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>
          {editingExpense ? 'Editar Gasto' : 'Nuevo Gasto'}
        </h2>
        {editingExpense && (
          <button type="button" className="btn-icon danger" onClick={onCancelEdit}>
            <X size={20} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Descripción</label>
          <input
            type="text"
            className="form-control"
            name="description"
            value={expense.description}
            onChange={handleChange}
            placeholder="Ej. Supermercado"
            required
          />
        </div>
        <div className="form-group">
          <label>Monto</label>
          <input
            type="number"
            className="form-control"
            name="amount"
            value={expense.amount}
            onChange={handleChange}
            placeholder="0"
            required
            min="0"
          />
        </div>
        <div className="form-group">
          <label>Fecha</label>
          <input
            type="date"
            className="form-control"
            name="date"
            value={expense.date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Categoría</label>
          <select
            className="form-control"
            name="category"
            value={expense.category}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Seleccionar...</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          {editingExpense ? <><Edit2 size={18}/> Actualizar</> : <><PlusCircle size={18}/> Registrar</>}
        </button>
      </form>
    </div>
  );
};

export default GastoForm;
