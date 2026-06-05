import { useState, useEffect } from 'react';
import { getGastos, createGasto, updateGasto, deleteGasto, getCategorias } from './services/gastos';
import Resumen from './components/Resumen';
import GastoForm from './components/GastoForm';
import GastoList from './components/GastoList';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterCategory, setFilterCategory] = useState('');
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [gastosData, categoriasData] = await Promise.all([
        getGastos(),
        getCategorias()
      ]);
      setExpenses(gastosData);
      setCategories(categoriasData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveExpense = async (expenseData) => {
    try {
      if (editingExpense) {
        const updated = await updateGasto(editingExpense.id, expenseData);
        setExpenses(expenses.map(e => e.id === updated.id ? updated : e));
        setEditingExpense(null);
      } else {
        const created = await createGasto(expenseData);
        setExpenses([...expenses, created]);
      }
    } catch (error) {
      console.error('Error saving expense:', error);
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este gasto?')) {
      try {
        await deleteGasto(id);
        setExpenses(expenses.filter(e => e.id !== id));
        if (editingExpense && editingExpense.id === id) {
          setEditingExpense(null);
        }
      } catch (error) {
        console.error('Error deleting expense:', error);
      }
    }
  };

  const totalAmount = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  const highestExpense = expenses.length > 0 ? Math.max(...expenses.map(e => Number(e.amount))) : 0;

  return (
    <div className="app-container">
      <header className="header">
        <h1>Mis Gastos</h1>
        <p>Controla tus finanzas personales de manera sencilla</p>
      </header>

      {loading ? (
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>Cargando gastos...</div>
      ) : (
        <main className="main-content">
          <aside className="sidebar">
            <Resumen total={totalAmount} highestExpense={highestExpense} />
            <GastoForm 
              onSave={handleSaveExpense} 
              editingExpense={editingExpense} 
              onCancelEdit={handleCancelEdit}
              categories={categories}
            />
          </aside>
          
          <section className="content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Historial de Gastos</h2>
              <select 
                className="form-control" 
                style={{ width: 'auto', background: 'var(--surface-color)', cursor: 'pointer' }}
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="">Todas las categorías</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>
            <GastoList 
              expenses={expenses.filter(e => !filterCategory || e.category === filterCategory)} 
              onEdit={handleEdit} 
              onDelete={handleDelete} 
            />
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
