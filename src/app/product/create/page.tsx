'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateProduct() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  // เพิ่ม State สำหรับควบคุมป๊อปอัพแจ้งเตือนสำเร็จ
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      const res = await fetch('http://localhost:3001/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price: Number(price), description }),
      });

      if (res.ok) {
        // เมื่อบันทึกสำเร็จ ให้แสดงป๊อปอัพ
        setShowSuccessModal(true);
      } else {
        const errorData = await res.json();
        setErrorMessage(Array.isArray(errorData.message) ? errorData.message.join(', ') : errorData.message);
      }
    } catch (error) {
      setErrorMessage('ไม่สามารถเชื่อมต่อกับ Server ได้');
    }
  };

  // ฟังก์ชันสำหรับปิดป๊อปอัพและย้ายหน้า
  const handleCloseSuccess = () => {
    setShowSuccessModal(false);
    router.push('/product');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-900">
      <div className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
        
        {/* Premium Header */}
        <div className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 h-32 flex items-center justify-center overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="relative text-center z-10">
            <span className="block text-[10px] text-indigo-200 uppercase tracking-[0.4em] font-black mb-1 opacity-80">Inventory System</span>
            <h1 className="text-2xl font-black text-white tracking-tight drop-shadow-md">เพิ่มสินค้าใหม่</h1>
          </div>
        </div>

        <div className="p-10 -mt-8 bg-white rounded-t-[3rem] relative z-20">
          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs rounded-xl font-medium">
              <p className="font-bold uppercase tracking-wider mb-1">Error Occurred</p>
              <p>{errorMessage}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.2em] ml-1">Product Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium placeholder:text-slate-300"
                placeholder="ระบุชื่อสินค้า..."
                required 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.2em] ml-1">Price (THB)</label>
              <input 
                type="number" 
                value={price} 
                onChange={e => setPrice(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-bold text-emerald-600 placeholder:text-slate-300"
                placeholder="0.00"
                required 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.2em] ml-1">Description</label>
              <textarea 
                value={description} 
                onChange={e => setDescription(e.target.value)}
                rows={3}
                className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm leading-relaxed"
                placeholder="อธิบายสรรพสินค้าของคุณ..."
              />
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <button 
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-indigo-100 active:scale-95 uppercase tracking-widest text-xs"
              >
                บันทึกสินค้า
              </button>
              <Link 
                href="/product"
                className="w-full text-center text-slate-400 hover:text-slate-600 py-2 text-xs font-bold transition-all hover:underline uppercase tracking-tighter"
              >
                ยกเลิกและกลับหน้าหลัก
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* --- SUCCESS MODAL --- */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-2xl max-w-sm w-full p-10 text-center animate-in zoom-in duration-300 border border-slate-100">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 border border-indigo-100 shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-black text-slate-800 mb-2">เพิ่มสินค้าสำเร็จ!</h2>
            <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium">
              สินค้าใหม่ <span className="text-indigo-600 font-bold">"{name}"</span> ถูกเพิ่มเข้าสู่ระบบเรียบร้อยแล้ว
            </p>

            <button 
              onClick={handleCloseSuccess}
              className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-black transition-all shadow-xl shadow-indigo-100 active:scale-95 uppercase tracking-widest text-xs"
            >
              ตกลง
            </button>
          </div>
        </div>
      )}
    </div>
  );
}