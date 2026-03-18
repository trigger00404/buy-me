"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, CreditCard, Wallet, Truck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

const FLAVOUR_DATA = [
  { id: 'golden-hour',    name: 'Golden Hour',    sub: 'Mango Fizz',     price: 49, color: '#F59E0B', image: '/images/tropical-flavour.png', colorGlow: 'rgba(245,158,11,0.12)' },
  { id: 'midnight-berry', name: 'Midnight Berry', sub: 'Wild Blueberry', price: 49, color: '#7C3AED', image: '/images/berry-flavour.png',    colorGlow: 'rgba(124,58,237,0.12)'  },
  { id: 'the-edge',       name: 'The Edge',       sub: 'Lime & Salt',    price: 49, color: '#10B981', image: '/images/citrus-flavour.png',   colorGlow: 'rgba(16,185,129,0.12)'  },
  { id: 'first-bloom',    name: 'First Bloom',    sub: 'Rose & Lychee',  price: 49, color: '#F43F5E', image: '/images/mint-flavour.png',     colorGlow: 'rgba(244,63,94,0.12)'   },
];

type CartItem    = { id: string; quantity: number };
type PayMethod   = 'upi' | 'card' | 'cod';
type OrderStage  = 'form' | 'payment' | 'confirmed';

export default function CheckoutPage() {
  const router = useRouter();
  const db = useFirestore();

  const [cart,       setCart]       = useState<CartItem[]>([]);
  const [stage,      setStage]      = useState<OrderStage>('form');
  const [payMethod,  setPayMethod]  = useState<PayMethod>('upi');
  const [processing, setProcessing] = useState(false);

  // Form fields
  const [name,    setName]    = useState('');
  const [phone,   setPhone]   = useState('');
  const [address, setAddress] = useState('');
  const [city,    setCity]    = useState('');
  const [pincode, setPincode] = useState('');
  const [upiId,   setUpiId]   = useState('');
  const [errors,  setErrors]  = useState<Record<string, string>>({});

  // Load cart from sessionStorage
  useEffect(() => {
    const stored = sessionStorage.getItem('buyme-cart');
    if (stored) {
      const parsed: CartItem[] = JSON.parse(stored);
      setCart(parsed);
    }
  }, []);

  const cartWithData = cart
    .map(item => ({ ...item, flavour: FLAVOUR_DATA.find(f => f.id === item.id) }))
    .filter(item => item.flavour);

  const subtotal = cartWithData.reduce((s, i) => s + (i.flavour!.price * i.quantity), 0);
  const delivery = subtotal >= 199 ? 0 : 40;
  const total    = subtotal + delivery;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim())    e.name    = 'Name is required';
    if (!phone.trim() || phone.length < 10) e.phone = 'Valid phone required';
    if (!address.trim()) e.address = 'Address is required';
    if (!city.trim())    e.city    = 'City is required';
    if (!pincode.trim() || pincode.length < 6) e.pincode = 'Valid pincode required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleContinue = () => {
    if (validate()) setStage('payment');
  };

  const handlePlaceOrder = () => {
    if (payMethod === 'upi' && !upiId.trim()) {
      setErrors({ upiId: 'UPI ID is required' });
      return;
    }
    setProcessing(true);

    const orderPayload = {
      customer: {
        name,
        phone,
        address,
        city,
        pincode
      },
      items: cartWithData.map(i => ({
        flavourId: i.id,
        name: i.flavour!.name,
        quantity: i.quantity,
        price: i.flavour!.price
      })),
      total,
      paymentMethod: payMethod,
      upiId: payMethod === 'upi' ? upiId : null,
      status: 'confirmed',
      createdAt: serverTimestamp()
    };

    // Save to back end
    addDoc(collection(db, 'orders'), orderPayload)
      .then(() => {
        setProcessing(false);
        setStage('confirmed');
        sessionStorage.removeItem('buyme-cart');
      })
      .catch((err) => {
        console.error("Order save failed", err);
        setProcessing(false);
        alert("Failed to place order. Please try again.");
      });
  };

  // ── Input style helper ──
  const inputClass = (field: string) => cn(
    "w-full bg-transparent border-b py-3 text-white/70 text-sm font-light placeholder:text-white/20 focus:outline-none transition-colors duration-300",
    errors[field]
      ? "border-red-400/50 focus:border-red-400"
      : "border-white/10 focus:border-white/35"
  );

  if (stage === 'confirmed') {
    return (
      <main className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-8 bg-white/5 animate-pulse">
          <Check size={32} strokeWidth={1} className="text-white/60" />
        </div>
        <h1 className="font-headline text-4xl md:text-6xl font-extralight mb-4 tracking-tight">Order Confirmed.</h1>
        <p className="text-white/30 text-[10px] uppercase tracking-[0.5em] mb-12 font-light">Your luxury refreshment is on its way.</p>
        <button 
          onClick={() => router.push('/')}
          className="border border-white/15 text-white/50 hover:text-white px-14 h-14 text-[9px] uppercase tracking-[0.5em] font-light transition-all duration-500"
        >
          Return Home
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center px-6 md:px-16 bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/[0.05]">
        <button
          onClick={() => stage === 'payment' ? setStage('form') : router.back()}
          className="flex items-center gap-2 text-white/30 hover:text-white transition-colors text-[9px] uppercase tracking-[0.4em] font-light"
        >
          <ArrowLeft size={14} strokeWidth={1.2} />
          <span>{stage === 'payment' ? 'Back' : 'Continue Shopping'}</span>
        </button>
        <div className="flex-1 flex justify-center">
          <p className="font-headline text-lg tracking-[0.5em] text-white/80 select-none">BUY ME</p>
        </div>
        <div className="flex-1" />
      </nav>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left: Forms */}
        <div className="lg:col-span-7 space-y-12">
          {stage === 'form' ? (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div>
                <p className="text-[8px] uppercase tracking-[0.6em] text-white/20 font-light mb-2">Checkout Step 1</p>
                <h2 className="font-headline text-3xl font-light tracking-wide">Shipping Details</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                <div className="space-y-1">
                  <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className={inputClass('name')} />
                  {errors.name && <p className="text-[8px] text-red-400/60 uppercase tracking-widest">{errors.name}</p>}
                </div>
                <div className="space-y-1">
                  <input placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} className={inputClass('phone')} />
                  {errors.phone && <p className="text-[8px] text-red-400/60 uppercase tracking-widest">{errors.phone}</p>}
                </div>
                <div className="md:col-span-2 space-y-1">
                  <input placeholder="Complete Address" value={address} onChange={e => setAddress(e.target.value)} className={inputClass('address')} />
                  {errors.address && <p className="text-[8px] text-red-400/60 uppercase tracking-widest">{errors.address}</p>}
                </div>
                <div className="space-y-1">
                  <input placeholder="City" value={city} onChange={e => setCity(e.target.value)} className={inputClass('city')} />
                  {errors.city && <p className="text-[8px] text-red-400/60 uppercase tracking-widest">{errors.city}</p>}
                </div>
                <div className="space-y-1">
                  <input placeholder="Pincode" value={pincode} onChange={e => setPincode(e.target.value)} className={inputClass('pincode')} />
                  {errors.pincode && <p className="text-[8px] text-red-400/60 uppercase tracking-widest">{errors.pincode}</p>}
                </div>
              </div>

              <button
                onClick={handleContinue}
                className="w-full bg-white text-black h-14 text-[9px] uppercase tracking-[0.5em] font-medium transition-all duration-300 hover:bg-white/90"
              >
                Continue to Payment
              </button>
            </div>
          ) : (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div>
                <p className="text-[8px] uppercase tracking-[0.6em] text-white/20 font-light mb-2">Checkout Step 2</p>
                <h2 className="font-headline text-3xl font-light tracking-wide">Select Payment</h2>
              </div>

              <div className="space-y-4">
                <div 
                  onClick={() => setPayMethod('upi')}
                  className={cn(
                    "flex items-center gap-5 p-6 border cursor-pointer transition-all duration-300",
                    payMethod === 'upi' ? "border-white/30 bg-white/5" : "border-white/5 hover:border-white/10"
                  )}
                >
                  <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", payMethod === 'upi' ? "border-white" : "border-white/10")}>
                    {payMethod === 'upi' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <Wallet size={18} strokeWidth={1} className="text-white/40" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase tracking-widest font-light">UPI / GPay / PhonePe</p>
                    <p className="text-[8px] text-white/20 tracking-widest uppercase mt-1">Instant confirmation</p>
                  </div>
                </div>

                {payMethod === 'upi' && (
                  <div className="px-6 py-4 animate-in fade-in duration-500">
                    <input 
                      placeholder="Enter UPI ID (e.g. user@okaxis)" 
                      value={upiId} 
                      onChange={e => setUpiId(e.target.value)} 
                      className={inputClass('upiId')} 
                    />
                    {errors.upiId && <p className="text-[8px] text-red-400/60 uppercase tracking-widest mt-2">{errors.upiId}</p>}
                  </div>
                )}

                <div 
                  onClick={() => setPayMethod('card')}
                  className={cn(
                    "flex items-center gap-5 p-6 border cursor-pointer transition-all duration-300",
                    payMethod === 'card' ? "border-white/30 bg-white/5" : "border-white/5 hover:border-white/10"
                  )}
                >
                  <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", payMethod === 'card' ? "border-white" : "border-white/10")}>
                    {payMethod === 'card' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <CreditCard size={18} strokeWidth={1} className="text-white/40" />
                  <p className="text-[10px] uppercase tracking-widest font-light">Credit / Debit Card</p>
                </div>

                <div 
                  onClick={() => setPayMethod('cod')}
                  className={cn(
                    "flex items-center gap-5 p-6 border cursor-pointer transition-all duration-300",
                    payMethod === 'cod' ? "border-white/30 bg-white/5" : "border-white/5 hover:border-white/10"
                  )}
                >
                  <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", payMethod === 'cod' ? "border-white" : "border-white/10")}>
                    {payMethod === 'cod' && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <Truck size={18} strokeWidth={1} className="text-white/40" />
                  <p className="text-[10px] uppercase tracking-widest font-light">Cash on Delivery</p>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={processing}
                className="w-full bg-white text-black h-14 text-[9px] uppercase tracking-[0.5em] font-medium transition-all duration-300 hover:bg-white/90 disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {processing ? 'Processing...' : `Pay ₹${total}`}
              </button>
            </div>
          )}
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-32 space-y-8 p-10 border border-white/[0.05] bg-white/[0.02]">
            <div>
              <p className="text-[8px] uppercase tracking-[0.6em] text-white/20 font-light mb-6 text-left">Order Summary</p>
              <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {cartWithData.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-12 h-16 bg-white/5 rounded flex-shrink-0">
                      <Image src={item.flavour!.image} alt={item.flavour!.name} fill className="object-contain p-2" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-headline text-sm font-light">{item.flavour!.name}</p>
                      <p className="text-[7px] uppercase tracking-widest text-white/30">{item.flavour!.sub}</p>
                      <p className="text-[9px] text-white/40 mt-1">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-headline text-sm font-light text-white/60">₹{item.flavour!.price * item.quantity}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-white/5">
              <div className="flex justify-between text-[9px] uppercase tracking-widest text-white/30">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[9px] uppercase tracking-widest">
                <span className="text-white/30">Delivery</span>
                <span className={delivery === 0 ? "text-green-400" : "text-white/30"}>
                  {delivery === 0 ? 'FREE' : `₹${delivery}`}
                </span>
              </div>
              <div className="h-px bg-white/5 my-4" />
              <div className="flex justify-between items-baseline">
                <p className="text-[9px] uppercase tracking-[0.4em] text-white/50">Total</p>
                <p className="font-headline text-3xl font-light">₹{total}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}