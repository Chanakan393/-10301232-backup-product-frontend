'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isNotFound, setIsNotFound] = useState(false); // เพิ่ม State สำหรับเช็คว่าพบสินค้าหรือไม่
  const router = useRouter();

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await fetch(`http://localhost:3001/products/${id}`);

        // 1. ตรวจสอบสถานะการตอบกลับจาก Server ก่อน
        if (!res.ok) {
          setIsNotFound(true);
          setLoading(false);
          return; // ออกจากฟังก์ชันทันที ไม่ต้องรันต่อบรรทัดล่าง
        }

        // 2. อ่านข้อมูลแบบ Text มาเช็คก่อนว่ามี Body ไหม
        const textData = await res.text();

        if (!textData || textData.trim() === "") {
          setIsNotFound(true);
        } else {
          // 3. ถ้ามีข้อมูลค่อยทำการแปลงเป็น JSON
          const data = JSON.parse(textData);
          if (!data || Object.keys(data).length === 0) {
            setIsNotFound(true);
          } else {
            setProduct(data);
            setIsNotFound(false);
          }
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setIsNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  // --- กรณีไม่พบสินค้า---
  if (isNotFound) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-900">
      <div className="max-w-md w-full bg-white rounded-[3rem] shadow-2xl p-12 text-center border border-slate-100">
        <div className="text-6xl mb-6">🔍</div>
        <h2 className="text-2xl font-black text-slate-800 mb-2 font-sans">ไม่พบสินค้านี้</h2>
        <p className="text-slate-500 mb-10 leading-relaxed font-medium">
          ขออภัย สินค้าที่คุณกำลังตามหา <br /> อาจถูกลบหรือย้ายไปที่อื่นแล้ว
        </p>
        <Link href="/product" className="inline-block w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-100 transition-all active:scale-95">
          กลับไปหน้าหลัก
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 text-slate-900">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 relative">

        {/* --- New Premium Header --- */}
        <div className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 h-36 flex items-center justify-center overflow-hidden">
          {/* เอฟเฟกต์แสงฟุ้งจางๆ ในพื้นหลัง */}
          <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

          <div className="relative text-center z-10">
            <span className="block text-[10px] text-indigo-200 uppercase tracking-[0.4em] font-black mb-1.5 opacity-70">
              Product Overview
            </span>
            <h1 className="text-white text-2xl font-black tracking-tight drop-shadow-md">
              รายละเอียดสินค้า
            </h1>
            <div className="mt-2 flex justify-center">
              <div className="h-1 w-12 bg-white/30 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-10 -mt-10 bg-white rounded-t-[3rem] relative z-20">
          <div className="space-y-8">

            {/* Name Section */}
            <div className="text-center sm:text-left">
              <label className="text-[10px] font-bold text-indigo-500 uppercase tracking-[0.2em] mb-1 block">
                Item Name
              </label>
              <p className="text-3xl font-extrabold text-slate-800 leading-tight">
                {product?.name}
              </p>
            </div>

            {/* Price Card - ปรับเป็นสีเขียว Emerald ให้ตัดกับ Header */}
            <div className="group relative p-5 bg-emerald-50 rounded-[2rem] border border-emerald-100 flex justify-between items-center transition-all hover:bg-emerald-100/50">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Price</span>
                <span className="text-gray-400 text-xs font-medium">ราคา</span>
              </div>
              <div className="text-right">
                <span className="text-3xl font-black text-emerald-600 tracking-tighter">
                  ฿{Number(product?.price).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Description Section */}
            <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-50">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] block mb-2">คำอธิบาย</label>
              <p className="text-slate-600 leading-relaxed text-sm">
                {product?.description || 'ไม่มีข้อมูลคำอธิบายเพิ่มเติมสำหรับสินค้าชิ้นนี้'}
              </p>
            </div>

            <hr className="border-slate-100" />

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-2">
              <Link
                href={`/product/${id}/edit`}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-center py-4 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-200 active:scale-95 flex items-center justify-center gap-2 group"
              >
                <span>แก้ไขข้อมูล</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>

              <Link
                href="/product"
                className="w-full text-slate-400 hover:text-slate-600 text-center py-2 text-sm font-semibold transition-colors hover:underline"
              >
                ย้อนกลับไปหน้าหลัก
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}