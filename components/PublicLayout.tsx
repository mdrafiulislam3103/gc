
import React, { useState, useEffect } from 'react';
import { CryptoPrice, User } from '../types';
import { USD_TO_BDT_RATE, PAYMENT_METHODS, MOCK_USERS } from '../constants';
import AuthModal from './AuthModal';
import BuyModal from './BuyModal';
import SellerModal from './SellerModal';

interface PublicLayoutProps {
  prices: CryptoPrice[];
  onLogin: (user: User) => void;
  showNotification: (msg: string, type?: 'success' | 'error') => void;
}

const PublicLayout: React.FC<PublicLayoutProps> = ({ prices, onLogin, showNotification }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<'login' | 'buy' | 'seller' | null>(null);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-slate-800">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary tracking-tight cursor-pointer" onClick={() => scrollToSection('home')}>
            axcrypto
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="hover:text-primary transition">Home</button>
            <button onClick={() => scrollToSection('how-it-works')} className="hover:text-primary transition">How It Works</button>
            <button onClick={() => scrollToSection('features')} className="hover:text-primary transition">Features</button>
            <button onClick={() => scrollToSection('seller')} className="hover:text-primary transition">Become Seller</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-primary transition">Contact</button>
            <button 
              onClick={() => setActiveModal('login')}
              className="bg-primary hover:bg-blue-600 px-5 py-2 rounded-full flex items-center gap-2 font-semibold transition"
            >
              <i className="fas fa-user"></i> Login / Register
            </button>
          </nav>

          <button className="md:hidden text-2xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-background pt-24 px-6 flex flex-col space-y-6 animate-fade-in md:hidden">
          <button onClick={() => scrollToSection('home')} className="text-xl text-left border-b border-slate-800 pb-2">Home</button>
          <button onClick={() => scrollToSection('how-it-works')} className="text-xl text-left border-b border-slate-800 pb-2">How It Works</button>
          <button onClick={() => scrollToSection('features')} className="text-xl text-left border-b border-slate-800 pb-2">Features</button>
          <button onClick={() => scrollToSection('seller')} className="text-xl text-left border-b border-slate-800 pb-2">Become Seller</button>
          <button onClick={() => scrollToSection('contact')} className="text-xl text-left border-b border-slate-800 pb-2">Contact</button>
          <button 
            onClick={() => { setActiveModal('login'); setIsMobileMenuOpen(false); }}
            className="w-full bg-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <i className="fas fa-user"></i> Login / Register
          </button>
        </div>
      )}

      <main className="flex-grow pt-20">
        {/* Hero */}
        <section id="home" className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 animate-fade-in">
            Buy & Sell Crypto <span className="text-primary">Instantly</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-10">
            Secure P2P cryptocurrency trading platform. Buy and sell USDT, Bitcoin, and other cryptocurrencies with local payment methods in Bangladesh.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => setActiveModal('buy')}
              className="bg-primary hover:bg-blue-600 px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
            >
              <i className="fas fa-shopping-cart"></i> Buy Crypto Now
            </button>
            <button 
              onClick={() => scrollToSection('seller')}
              className="bg-slate-800 hover:bg-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2"
            >
              <i className="fas fa-user-tie"></i> Become a Seller
            </button>
          </div>
        </section>

        {/* Pricing/Rates */}
        <section className="bg-slate-900/50 py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="bg-card p-8 rounded-2xl border border-slate-800 text-center shadow-xl">
                <h3 className="text-slate-400 uppercase tracking-widest text-sm font-bold mb-4">USD TO BDT RATE</h3>
                <div className="text-5xl font-extrabold text-primary mb-2">$1 = {USD_TO_BDT_RATE} TK</div>
                <div className="text-slate-500 text-sm flex items-center justify-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
                   Updated: Just now • Admin controlled rate
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {prices.filter(p => p.symbol !== 'USDT').map(price => (
                  <div key={price.symbol} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 flex justify-between items-center hover:border-primary/50 transition cursor-default">
                    <div>
                      <div className="font-bold text-lg">{price.name} ({price.symbol})</div>
                      <div className={`text-sm ${price.change24h >= 0 ? 'text-success' : 'text-danger'}`}>
                        {price.change24h >= 0 ? '+' : ''}{price.change24h}% (24h)
                      </div>
                    </div>
                    <div className="text-xl font-mono font-bold">${price.price.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section id="features" className="py-20 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Accepted Payment Methods</h2>
            <p className="text-slate-400 mb-12">We support major mobile financial services in Bangladesh</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {PAYMENT_METHODS.map(method => (
                <div key={method.id} className="bg-card p-8 rounded-2xl border border-slate-800 hover:border-primary/50 transition group shadow-lg">
                  <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-3xl text-primary mb-4 mx-auto group-hover:bg-primary group-hover:text-white transition">
                    {method.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{method.name}</h3>
                  <p className="text-slate-500 text-sm mb-2">Instant Payments</p>
                  <div className="font-mono text-primary font-bold">{method.number}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 bg-slate-900/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">How It Works</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { n: 1, t: 'Create Account', d: 'Register with your mobile number and complete verification' },
                { n: 2, t: 'Choose Amount', d: 'Select how much crypto you want to buy or sell' },
                { n: 3, t: 'Make Payment', d: 'Send payment via bKash/Rocket/Nagad/Upay' },
                { n: 4, t: 'Get Crypto', d: 'Receive crypto instantly after admin approval' }
              ].map(step => (
                <div key={step.n} className="relative p-8 bg-card rounded-2xl border border-slate-800">
                  <div className="absolute -top-5 left-8 w-10 h-10 bg-primary rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                    {step.n}
                  </div>
                  <h3 className="text-xl font-bold mb-4 mt-2">{step.t}</h3>
                  <p className="text-slate-400">{step.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Seller Section */}
        <section id="seller" className="py-20 container mx-auto px-4">
          <div className="bg-gradient-to-br from-primary/20 to-slate-900 p-8 md:p-12 rounded-3xl border border-primary/20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Become a Verified Seller</h2>
                <p className="text-slate-300 text-lg mb-8">
                  Join our network of verified sellers and start earning. We provide 24/7 support and a secure platform for your crypto trading business.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    'Security Deposit: 1.5 Lakh BDT (Negotiable)',
                    'Bank Blank Cheque (Scanned Copy)',
                    'Passport / NID Copy',
                    'Last Month Bank Statement',
                    'WhatsApp Verification Required'
                  ].map(req => (
                    <li key={req} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-success/20 text-success rounded-full flex items-center justify-center text-xs">
                        <i className="fas fa-check"></i>
                      </div>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setActiveModal('seller')}
                  className="bg-primary hover:bg-blue-600 px-8 py-4 rounded-xl font-bold text-lg transition w-full sm:w-auto"
                >
                  <i className="fas fa-user-check mr-2"></i> Apply as Seller Now
                </button>
              </div>
              <div className="hidden md:block">
                 <img src="https://picsum.photos/600/400?grayscale" alt="Seller Program" className="rounded-2xl shadow-2xl border border-slate-700" />
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 text-center container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Contact Support</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Need help? Our support team is available 24/7 to assist you with any questions or issues regarding your transactions.
          </p>
          <a 
            href="https://wa.me/8801865467486" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-success hover:bg-green-600 px-8 py-4 rounded-full font-bold text-lg transition shadow-xl shadow-success/20 mb-6"
          >
            <i className="fab fa-whatsapp text-2xl"></i> WhatsApp Support: 01865467486
          </a>
          <p className="text-slate-500">Email: support@axcrypto.com • Hours: 24/7 (GMT+6)</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold text-primary mb-6">axcrypto</div>
              <p className="text-slate-400">
                Secure P2P cryptocurrency trading platform for Bangladesh. Buy and sell crypto instantly with local payment methods.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-500">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-primary transition">Home</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-primary transition">How It Works</button></li>
                <li><button onClick={() => scrollToSection('features')} className="hover:text-primary transition">Features</button></li>
                <li><button onClick={() => scrollToSection('seller')} className="hover:text-primary transition">Become Seller</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Legal</h4>
              <ul className="space-y-4 text-slate-500">
                <li><button className="hover:text-primary transition">Terms of Service</button></li>
                <li><button className="hover:text-primary transition">Privacy Policy</button></li>
                <li><button className="hover:text-primary transition">Risk Disclaimer</button></li>
                <li><button className="hover:text-primary transition">KYC Policy</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Payment</h4>
              <ul className="space-y-4 text-slate-500">
                <li>bKash</li>
                <li>Rocket</li>
                <li>Nagad</li>
                <li>Upay</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            © 2024 axcrypto. All rights reserved. | P2P Crypto Trading Platform
          </div>
        </div>
      </footer>

      {/* Modals */}
      {activeModal === 'login' && (
        <AuthModal 
          onClose={() => setActiveModal(null)} 
          onSuccess={onLogin} 
        />
      )}
      {activeModal === 'buy' && (
        <BuyModal 
          onClose={() => setActiveModal(null)} 
          showNotification={showNotification}
        />
      )}
      {activeModal === 'seller' && (
        <SellerModal 
          onClose={() => setActiveModal(null)} 
          showNotification={showNotification}
        />
      )}
    </div>
  );
};

export default PublicLayout;
