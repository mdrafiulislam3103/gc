
import React, { useState } from 'react';
import { PAYMENT_METHODS } from '../constants';

interface BuyModalProps {
  onClose: () => void;
  showNotification: (msg: string) => void;
}

const BuyModal: React.FC<BuyModalProps> = ({ onClose, showNotification }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    crypto: 'USDT',
    amount: '',
    method: 'bkash',
    senderNumber: '',
    txId: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showNotification("Buy request submitted! Admin will review shortly.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-card w-full max-w-lg rounded-2xl border border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="p-8 relative">
          <button onClick={onClose} className="absolute top-6 right-6 text-2xl hover:text-primary">&times;</button>
          <h2 className="text-2xl font-bold mb-6">Buy Crypto</h2>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-8">
            <h4 className="flex items-center gap-2 text-primary font-bold mb-4">
              <i className="fas fa-info-circle"></i> Send Payment To:
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg">
                <span>Rocket</span>
                <strong className="font-mono">01306755110</strong>
              </div>
              <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg">
                <span>bKash, Nagad</span>
                <strong className="font-mono">01917142350</strong>
              </div>
              <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg">
                <span>Upay, Rocket, Nagad</span>
                <strong className="font-mono">01865467486</strong>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500 italic">Send money with transaction cost included. Take a screenshot after payment.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm text-slate-400">Crypto Type</label>
                <select className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none">
                  <option value="USDT">USDT (Tether)</option>
                  <option value="BTC">Bitcoin (BTC)</option>
                  <option value="ETH">Ethereum (ETH)</option>
                  <option value="BNB">BNB</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm text-slate-400">Amount (USD)</label>
                <input 
                  type="number" 
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none"
                  placeholder="100"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm text-slate-400">Payment Method</label>
              <select className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none">
                {PAYMENT_METHODS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm text-slate-400">Your Sender Number</label>
              <input 
                type="tel" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none"
                placeholder="01XXXXXXXXX"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-slate-400">Transaction ID</label>
              <input 
                type="text" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none"
                placeholder="TRX123456"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm text-slate-400">Payment Screenshot</label>
              <input 
                type="file" 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none file:bg-primary file:border-none file:rounded-lg file:text-white file:px-4 file:py-1 file:mr-4 file:cursor-pointer"
                accept="image/*"
                required
              />
            </div>

            <button className="w-full bg-primary hover:bg-blue-600 py-4 rounded-xl font-bold transition shadow-lg mt-6">
              Submit Buy Request
            </button>
          </form>
          <p className="mt-6 text-center text-slate-500 text-xs">
            Admin will review within 30 minutes. Wallet will be updated after approval.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BuyModal;
