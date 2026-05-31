'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // States สำหรับป๊อปอัพแจ้งเตือน
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`http://localhost:3001/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          setName(data.name);
          setPrice(data.price);
          setDescription(data.description);
        } else {
          router.push('/product');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id, router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      const res = await fetch(`http://localhost:3001/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name, 
          price: Number(price), 
          description 
        }),
      });

      if (res.ok) {
        setShowSuccessModal(true);
      } else {
        const errorData = await res.json();
        // ดึงข้อความ error จาก server มาโชว์
        setErrorText(Array.isArray(errorData.message) ? errorData.message.join(', ') : errorData.message || 'แก้ไขข้อมูลไม่สำเร็จ');
        setShowErrorModal(true);
      }
    } catch (error) {
      setErrorText('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้');
      setShowErrorModal(true);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccessModal(false);
    router.push(`/product/${id}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-400 animate-pulse font-black tracking-[0.3em] uppercase text-xs">Fetching Data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-900">
      <div className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
        
        {/* Header */}
        <div className="relative bg-gradient-to-br from-emerald-600 to-teal-800 h-32 flex items-center justify-center overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="relative text-center z-10 px-8 flex w-full justify-between items-center">
            <div className="text-left">
              <span className="block text-[9px] text-emerald-100 uppercase tracking-[0.3em] font-black mb-1 opacity-80">Edit Mode</span>
              <h1 className="text-2xl font-black text-white tracking-tight drop-shadow-md">แก้ไขข้อมูล</h1>
            </div>
            <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-4 py-2 rounded-2xl border border-white/20">
              ID: #{id}
            </span>
          </div>
        </div>

        <div className="p-10 -mt-8 bg-white rounded-t-[3rem] relative z-20">
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.2em] ml-1">Product Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-medium bg-slate-50 focus:bg-white"
                required 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.2em] ml-1">Price (THB)</label>
              <input 
                type="number" 
                value={price} 
                onChange={e => setPrice(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all font-black text-emerald-600 bg-slate-50 focus:bg-white"
                required 
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.2em] ml-1">Description</label>
              <textarea 
                value={description} 
                onChange={e => setDescription(e.target.value)}
                rows={3}
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-sm leading-relaxed bg-slate-50 focus:bg-white"
              />
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <button 
                type="submit"
                disabled={isUpdating}
                className={`w-full font-black py-4 rounded-2xl transition-all shadow-xl active:scale-95 uppercase tracking-widest text-xs ${
                  isUpdating 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-100'
                }`}
              >
                {isUpdating ? 'กำลังบันทึก...' : 'บันทึกการแก้ไข'}
              </button>
              <Link 
                href={`/product/${id}`}
                className="w-full text-center text-slate-400 hover:text-slate-600 py-2 text-xs font-bold transition-all hover:underline uppercase tracking-tighter"
              >
                ยกเลิก
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* --- SUCCESS MODAL --- */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-2xl max-w-sm w-full p-10 text-center animate-in zoom-in duration-300 border border-slate-100">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100 shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-2 font-sans">บันทึกสำเร็จ!</h2>
            <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium">
              ข้อมูลสินค้าถูกอัปเดตเรียบร้อยแล้ว
            </p>
            <button 
              onClick={handleCloseSuccess}
              className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black transition-all shadow-xl shadow-emerald-100 active:scale-95 uppercase tracking-widest text-xs"
            >
              ตกลง
            </button>
          </div>
        </div>
      )}

      {/* --- ERROR MODAL (ป๊อปอัพแจ้งเตือนไม่สำเร็จ) --- */}
      {showErrorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] shadow-2xl max-w-sm w-full p-10 text-center animate-in zoom-in duration-300 border border-slate-100">
            <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-rose-100 shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-10 h-10">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
              </svg>
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-2 font-sans">เกิดข้อผิดพลาด!</h2>
            <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium">
              {errorText}
            </p>
            <button 
              onClick={() => setShowErrorModal(false)}
              className="w-full py-4 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-black transition-all shadow-xl shadow-rose-100 active:scale-95 uppercase tracking-widest text-xs"
            >
              ลองใหม่อีกครั้ง
            </button>
          </div>
        </div>
      )}
    </div>
  );
}