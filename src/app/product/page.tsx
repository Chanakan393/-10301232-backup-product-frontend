'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Interface ตรงกับ Backend (ใช้ _id)
interface Product {
  _id: string;
  name: string;
  price: number;
  description?: string;
  colors?: string[];
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // --- Search & Filter States ---
  const [keyword, setKeyword] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('desc');

  // --- Modal States ---
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const API_URL = 'http://localhost:3001/products';

  useEffect(() => {
    fetchProducts();
  }, []); // โหลดครั้งแรก

  // ฟังก์ชันดึงข้อมูล (รองรับ Search)
  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      // สร้าง Query String
      const params = new URLSearchParams();
      if (keyword) params.append('keyword', keyword);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);
      if (sort) params.append('sort', sort);

      const res = await fetch(`${API_URL}?${params.toString()}`);
      
      if (!res.ok) throw new Error('Failed to fetch');
      
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // ฟังก์ชันกด Submit ค้นหา
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts();
  };

  // ฟังก์ชันเปิด Modal ลบ
  const openDeleteModal = (product: Product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  // ฟังก์ชันยืนยันลบ
  const confirmDelete = async () => {
    if (!productToDelete) return;
    try {
      const res = await fetch(`${API_URL}/${productToDelete._id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts(products.filter(p => p._id !== productToDelete._id));
        setIsDeleteModalOpen(false);
      }
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการลบ');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 sm:p-12 text-slate-900 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* --- Header (Premium Style) --- */}
        <div className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-[2.5rem] p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between shadow-2xl shadow-indigo-100 overflow-hidden">
          <div className="relative z-10 text-center sm:text-left mb-6 sm:mb-0">
            <span className="block text-xs text-indigo-200 uppercase tracking-[0.3em] font-bold mb-2">Inventory System</span>
            <h1 className="text-3xl sm:text-4xl font-black text-white">Product List</h1>
          </div>
          <Link href="/product/create" className="relative z-10">
            <button className="bg-white hover:bg-indigo-50 text-indigo-600 px-6 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95 text-sm tracking-wide">
              + ADD NEW PRODUCT
            </button>
          </Link>
        </div>

        {/* --- Search Bar Section (New) --- */}
        <form onSubmit={handleSearch} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Keyword</label>
            <input 
              type="text" 
              placeholder="ค้นหาชื่อสินค้า..." 
              className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <div className="w-full md:w-32">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Min Price</label>
            <input 
              type="number" 
              placeholder="0" 
              className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>
          <div className="w-full md:w-32">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Max Price</label>
            <input 
              type="number" 
              placeholder="MAX" 
              className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
          <div className="w-full md:w-40">
            <label className="text-xs font-bold text-slate-400 uppercase ml-1">Sort By</label>
            <select 
              className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="desc">Price: High to Low</option>
              <option value="asc">Price: Low to High</option>
            </select>
          </div>
          <button type="submit" className="w-full md:w-auto px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition-all shadow-lg active:scale-95">
            SEARCH
          </button>
        </form>

        {/* --- Product Grid --- */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-white rounded-[2rem] animate-pulse border border-slate-100"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p._id} className="group bg-white rounded-[2rem] border border-slate-100 p-6 hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col justify-between">
                <div>
                  {/* ID & Name */}
                  <div className="mb-4">
                    <span className="text-[10px] font-bold bg-indigo-50 text-indigo-500 px-2 py-1 rounded-md border border-indigo-100">#{p._id.slice(-4)}</span>
                    <h3 className="text-xl font-bold text-slate-800 mt-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">{p.name}</h3>
                  </div>

                  {/* Colors (แสดงผลสีตรงนี้) */}
                  <div className="flex flex-wrap gap-1 mb-4 h-6">
                    {p.colors && p.colors.length > 0 ? p.colors.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 text-[10px] font-bold border border-slate-200 rounded text-slate-500 bg-slate-50 uppercase">
                        {c}
                      </span>
                    )) : <span className="text-[10px] text-slate-300 italic">No colors</span>}
                  </div>
                </div>

                {/* Price & Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-2">
                  <div className="text-2xl font-black text-emerald-500 tracking-tight">
                    ฿{p.price.toLocaleString()}
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/product/${p._id}`} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </Link>
                    <button onClick={() => openDeleteModal(p)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m3.328-3.32a9.136 9.136 0 011.336-.089h3.812a9.136 9.136 0 011.336.089m-6.484 0l-.132.895a1.815 1.815 0 01-1.797 1.625h10.998a1.815 1.815 0 01-1.797-1.625l-.132-.895" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in zoom-in duration-200">
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full text-center shadow-2xl border border-slate-100">
            <h3 className="text-xl font-black text-slate-800 mb-2">ยืนยันการลบ?</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">คุณต้องการลบรายการ <br/><span className="text-slate-900 font-bold">"{productToDelete?.name}"</span> ใช่หรือไม่?</p>
            <div className="flex gap-3">
              <button onClick={confirmDelete} className="flex-1 py-3.5 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-red-100">DELETE</button>
              <button onClick={() => setIsDeleteModalOpen(false)} className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold text-sm transition-all active:scale-95">CANCEL</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}