import { Package, AlertCircle, DollarSign, Plus, Trash2, Filter, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { api } from './services/api'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

interface Product {
  id?: string;
  name: string;
  category: string;
  price: number;
  stockQuantity: number;
}

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [formData, setFormData] = useState({ name: '', category: '', price: '', stock: '' })
  
  // Filtros
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas')
  const [searchTerm, setSearchTerm] = useState<string>('')

  const loadProducts = async () => {
    try {
      const response = await api.get('/Products')
      setProducts(response.data)
    } catch (err) {
      console.error("Erro ao carregar produtos:", err)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      await loadProducts();
    };
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newProduct = {
        name: formData.name,
        description: "Cadastrado via Dashboard",
        price: Number(formData.price),
        category: formData.category,
        stockQuantity: Number(formData.stock)
      };

      await api.post('/Products', newProduct);
      setFormData({ name: '', category: '', price: '', stock: '' });
      await loadProducts();
      alert("Produto cadastrado com sucesso!");
    } catch (err) {

      console.error("Erro no cadastro:", err);
      alert("Erro ao cadastrar! Verifique o console.");
    }
  };


  const handleDelete = async (id: string) => {
    if (window.confirm("Deseja realmente excluir este produto?")) {
      try {
        await api.delete(`/Products/${id}`);
        loadProducts();
      } catch (err) {
        console.error("Erro na exclusão:", err);
        alert("Erro ao excluir o produto!");
      }
    }
  };

  const totalValue = products.reduce((acc, p) => acc + (p.price * p.stockQuantity), 0)
  const uniqueCategories = ['Todas', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))]


  const filteredProducts = products.filter(p => {
    const matchCategory = selectedCategory === 'Todas' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  
  const chartData = uniqueCategories.filter(c => c !== 'Todas').map(cat => ({
    name: cat,
    Quantidade: products.filter(p => p.category === cat).length
  }));

  return (
    <div className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">ShopSense Dashboard</h1>
        <p className="text-slate-500 font-medium">Controle de Estoque Fullstack</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-lg text-blue-600"><Package size={24} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Total de Produtos</p><h3 className="text-2xl font-bold">{products.length}</h3></div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="p-3 bg-red-100 rounded-lg text-red-600"><AlertCircle size={24} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Estoque Baixo</p><h3 className="text-2xl font-bold">{products.filter(p => p.stockQuantity < 10).length}</h3></div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="p-3 bg-green-100 rounded-lg text-green-600"><DollarSign size={24} /></div>
          <div><p className="text-sm text-slate-500 font-medium">Valor em Estoque</p><h3 className="text-2xl font-bold">R$ {totalValue.toFixed(2)}</h3></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
       
        <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Plus size={20} className="text-blue-600" /> Novo Produto
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="border border-slate-200 p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500" placeholder="Nome" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            <input className="border border-slate-200 p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500" placeholder="Categoria (ex: Lanches)" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
            <input className="border border-slate-200 p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500" placeholder="Preço" type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
            <input className="border border-slate-200 p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500" placeholder="Estoque" type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
            <button type="submit" className="md:col-span-2 bg-blue-600 text-white font-semibold p-2 rounded-md hover:bg-blue-700 transition-all">Cadastrar Produto</button>
          </form>
        </section>

        <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
          <h2 className="text-lg font-semibold mb-4 text-slate-700">Produtos por Categoria</h2>
          <div className="flex-1 min-h-[200px]">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                  <Tooltip cursor={{fill: '#f1f5f9'}} />
                  <Bar dataKey="Quantidade" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm">Sem dados para o gráfico</div>
            )}
          </div>
        </section>
      </div>

      <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row items-center gap-4 justify-between">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Filter size={20} className="text-slate-500" />
            <select 
              className="border border-slate-300 p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {uniqueCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          
          <div className="relative w-full md:w-64">
            <input 
              type="text" 
              placeholder="Buscar por nome..." 
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search size={18} className="absolute left-3 top-2.5 text-slate-400" />
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 font-semibold text-slate-700">Produto</th>
              <th className="p-4 font-semibold text-slate-700">Categoria</th>
              <th className="p-4 font-semibold text-slate-700">Preço</th>
              <th className="p-4 font-semibold text-slate-700">Estoque</th>
              <th className="p-4 font-semibold text-slate-700 text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? filteredProducts.map((product) => (
              <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="p-4 font-medium">{product.name}</td>
                <td className="p-4 text-slate-600"><span className="bg-slate-200 px-2 py-1 rounded-md text-xs font-semibold">{product.category}</span></td>
                <td className="p-4 text-slate-600">R$ {product.price.toFixed(2)}</td>
                <td className="p-4 text-slate-600">
                  <span className={product.stockQuantity < 10 ? "text-red-600 font-bold" : ""}>{product.stockQuantity} un.</span>
                </td>
                <td className="p-4 text-center">
                  <button onClick={() => product.id && handleDelete(product.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={5} className="p-10 text-center text-slate-400">Nenhum produto encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default App