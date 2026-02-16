
import React, { useState } from 'react';
import { PRICING_PLANS } from '../constants';

const Pricing: React.FC = () => {
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = (tier: string) => {
    setLoading(tier);
    // Simulate Stripe Redirect
    setTimeout(() => {
      alert(`Redirecting to Secure Stripe Checkout for ${tier} Plan...`);
      setLoading(null);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="text-center mb-24 fade-in-up">
        <h1 className="text-5xl font-black mb-6 uppercase">Scale Your Creative <span className="text-cyan-400">Impact</span></h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Secure cloud storage and ultra-high definition neural remastering. Pick a plan that grows with you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-24">
        {PRICING_PLANS.map((plan) => (
          <div 
            key={plan.tier} 
            className={`relative p-10 rounded-[40px] border transition-all duration-500 hover:-translate-y-3 flex flex-col ${plan.tier === 'STANDARD' ? 'bg-slate-900 border-purple-500/50 shadow-2xl' : 'bg-slate-900/40 border-white/5'}`}
          >
            {plan.tier === 'STANDARD' && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-purple-600 text-white text-[10px] font-black rounded-full tracking-[0.3em] uppercase shadow-xl">
                Most Popular
              </div>
            )}
            <h3 className="text-xs font-black text-slate-500 mb-4 tracking-[0.4em] uppercase">{plan.tier} Plan</h3>
            <div className="flex items-baseline mb-10">
              <span className="text-6xl font-black tracking-tighter">{plan.price}</span>
              <span className="text-slate-500 ml-2 font-bold uppercase text-xs">/mo</span>
            </div>
            <ul className="space-y-5 mb-12 flex-grow">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start space-x-4 text-slate-300 text-sm font-medium">
                  <div className="mt-1 w-4 h-4 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button 
              disabled={loading !== null}
              onClick={() => handleCheckout(plan.tier)}
              className={`w-full py-5 rounded-2xl font-black text-xs transition-all uppercase tracking-widest shadow-xl ${loading === plan.tier ? 'opacity-50 cursor-not-allowed' : ''} ${plan.tier === 'STANDARD' ? 'bg-purple-600 text-white hover:bg-purple-500' : (plan.tier === 'FREE' ? 'bg-slate-800 text-slate-400 cursor-default' : 'bg-white text-slate-950 hover:bg-slate-100')}`}
            >
              {loading === plan.tier ? 'Processing...' : (plan.tier === 'FREE' ? 'Included' : 'Get Started')}
            </button>
          </div>
        ))}
      </div>

      {/* Trust & Security Section */}
      <div className="max-w-4xl mx-auto bg-slate-900/20 border border-white/5 rounded-[40px] p-12 text-center">
        <div className="flex justify-center space-x-12 mb-10 opacity-40 grayscale">
          <div className="font-black text-xl italic">STRIPE</div>
          <div className="font-black text-xl italic">PAYPAL</div>
          <div className="font-black text-xl italic">VISA</div>
          <div className="font-black text-xl italic">AMEX</div>
        </div>
        <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.4em] mb-4">Secure Bank-Level Encryption</p>
        <p className="text-slate-500 text-sm leading-relaxed">
          Your payment data is processed by world-class payment gateways. We never store your card details on our servers. Subscription terms are governed by our global licensing agreement.
        </p>
      </div>
    </div>
  );
};

export default Pricing;
