
import React, { useState } from 'react';
import { User, Transaction } from '../types';

interface AdminDashboardProps {
  admin: User;
  allTransactions: Transaction[];
  allUsers: User[];
  onUpdateTransactions: (txs: Transaction[]) => void;
  onUpdateUsers: (users: User[]) => void;
  onLogout: () => void;
  showNotification: (msg: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  admin, 
  allTransactions, 
  allUsers, 
  onUpdateTransactions, 
  onUpdateUsers, 
  onLogout,
  showNotification 
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const approveTx = (id: string) => {
    const newTxs = allTransactions.map(tx => {
      if (tx.id === id) {
        // Update user balance if applicable
        const userIndex = allUsers.findIndex(u => u.id === tx.userId);
        if (userIndex !== -1) {
          const updatedUsers = [...allUsers];
          if (tx.type === 'Buy' || tx.type === 'Deposit' || tx.type === 'Bonus') {
            updatedUsers[userIndex].balance += tx.amount;
          } else if (tx.type === 'Withdraw') {
             // Balance already checked/deducted at request or here? Let's say deducted at request.
             // For simplicity, we just mark as approved.
          }
          onUpdateUsers(updatedUsers);
        }
        return { ...tx, status: 'Approved' as const };
      }
      return tx;
    });
    onUpdateTransactions(newTxs);
    showNotification("Request approved successfully");
    setSelectedTx(null);
  };

  const rejectTx = (id: string) => {
    const newTxs = allTransactions.map(tx => 
      tx.id === id ? { ...tx, status: 'Rejected' as const } : tx
    );
    onUpdateTransactions(newTxs);
    showNotification("Request rejected", "error");
    setSelectedTx(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-card p-6 rounded-2xl border border-slate-800">
                  <div className="text-3xl font-bold mb-1">{allTransactions.filter(t => t.status === 'Pending').length}</div>
                  <div className="text-slate-500 text-sm">Pending Requests</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-slate-800">
                  <div className="text-3xl font-bold mb-1 text-success">{allTransactions.filter(t => t.status === 'Approved').length}</div>
                  <div className="text-slate-500 text-sm">Approved Today</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-slate-800">
                  <div className="text-3xl font-bold mb-1 text-danger">{allTransactions.filter(t => t.status === 'Rejected').length}</div>
                  <div className="text-slate-500 text-sm">Rejected Today</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-slate-800">
                  <div className="text-3xl font-bold mb-1 text-primary">{allUsers.length}</div>
                  <div className="text-slate-500 text-sm">Total Users</div>
                </div>
             </div>

             <div className="bg-card rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                   <h3 className="font-bold">Pending User Requests</h3>
                </div>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                     <thead className="bg-slate-900/50 text-slate-500 text-xs uppercase tracking-wider">
                       <tr>
                         <th className="px-6 py-4">User</th>
                         <th className="px-6 py-4">Type</th>
                         <th className="px-6 py-4">Amount</th>
                         <th className="px-6 py-4">Status</th>
                         <th className="px-6 py-4">Action</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-800">
                       {allTransactions.filter(t => t.status === 'Pending').map(tx => (
                         <tr key={tx.id} className="hover:bg-slate-800/30 transition">
                           <td className="px-6 py-4">
                             <div className="font-bold">{tx.userName}</div>
                             <div className="text-xs text-slate-500">ID: {tx.userId}</div>
                           </td>
                           <td className="px-6 py-4 font-bold">{tx.type}</td>
                           <td className="px-6 py-4 font-mono font-bold">${tx.amount}</td>
                           <td className="px-6 py-4">
                             <span className="px-2 py-1 bg-accent/20 text-accent text-[10px] font-bold uppercase rounded-full">Pending</span>
                           </td>
                           <td className="px-6 py-4">
                             <button 
                               onClick={() => setSelectedTx(tx)}
                               className="text-primary hover:underline text-sm font-bold"
                             >
                               View Details
                             </button>
                           </td>
                         </tr>
                       ))}
                       {allTransactions.filter(t => t.status === 'Pending').length === 0 && (
                         <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-500">No pending requests</td></tr>
                       )}
                     </tbody>
                   </table>
                </div>
             </div>
          </div>
        );
      case 'users':
        return (
          <div className="bg-card rounded-2xl border border-slate-800 overflow-hidden shadow-xl animate-fade-in">
             <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                <h3 className="font-bold">All Users</h3>
                <button className="bg-primary hover:bg-blue-600 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
                  <i className="fas fa-user-plus"></i> Add New User
                </button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead className="bg-slate-900/50 text-slate-500 text-xs uppercase tracking-wider">
                     <tr>
                       <th className="px-6 py-4">ID</th>
                       <th className="px-6 py-4">Name</th>
                       <th className="px-6 py-4">Contact</th>
                       <th className="px-6 py-4">Balance</th>
                       <th className="px-6 py-4">Status</th>
                       <th className="px-6 py-4">Action</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-800">
                     {allUsers.map(user => (
                       <tr key={user.id} className="hover:bg-slate-800/30 transition">
                         <td className="px-6 py-4 text-xs font-mono">{user.id}</td>
                         <td className="px-6 py-4 font-bold">{user.name}</td>
                         <td className="px-6 py-4 text-sm">
                           <div>{user.email}</div>
                           <div className="text-xs text-slate-500">{user.phone}</div>
                         </td>
                         <td className="px-6 py-4 font-mono font-bold">${user.balance}</td>
                         <td className="px-6 py-4">
                           <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                             user.status === 'Active' ? 'bg-success/20 text-success' : 'bg-slate-800 text-slate-400'
                           }`}>
                             {user.status}
                           </span>
                         </td>
                         <td className="px-6 py-4">
                           <button className="text-slate-400 hover:text-white"><i className="fas fa-edit"></i></button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                </table>
             </div>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-card p-8 rounded-2xl border border-slate-800 max-w-2xl animate-fade-in shadow-xl">
             <h2 className="text-2xl font-bold mb-6">System Settings</h2>
             <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs text-slate-500">USD to BDT Rate</label>
                    <input type="number" defaultValue="130" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-slate-500">Commission Rate (%)</label>
                    <input type="number" defaultValue="2.5" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs text-slate-500">Min Deposit (USD)</label>
                    <input type="number" defaultValue="10" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-slate-500">Min Withdrawal (USD)</label>
                    <input type="number" defaultValue="20" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none" />
                  </div>
                </div>
                <button 
                  type="button" 
                  onClick={() => showNotification("Settings saved successfully")}
                  className="w-full bg-primary py-4 rounded-xl font-bold shadow-lg shadow-primary/20"
                >
                  Save Settings
                </button>
             </form>
          </div>
        );
      default:
        return <div className="p-12 text-center text-slate-500">Feature coming soon</div>;
    }
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-72 bg-card border-r border-slate-800 flex flex-col fixed h-screen z-40">
        <div className="p-8">
          <div className="text-2xl font-bold text-accent tracking-tight">ADMIN PANEL</div>
        </div>
        <nav className="flex-grow px-4 space-y-2">
          {[
            { id: 'overview', icon: 'fa-tachometer-alt', label: 'Dashboard' },
            { id: 'users', icon: 'fa-users', label: 'Users' },
            { id: 'requests', icon: 'fa-file-invoice-dollar', label: 'Pending Requests' },
            { id: 'wallet', icon: 'fa-wallet', label: 'Wallet Mgmt' },
            { id: 'transactions', icon: 'fa-history', label: 'History' },
            { id: 'settings', icon: 'fa-cog', label: 'Settings' }
          ].map(item => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl font-medium transition ${
                activeTab === item.id ? 'bg-accent text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} w-6 text-center`}></i>
              {item.label}
              {item.id === 'requests' && allTransactions.filter(t => t.status === 'Pending').length > 0 && (
                <span className="ml-auto w-5 h-5 bg-danger text-[10px] flex items-center justify-center rounded-full text-white">
                  {allTransactions.filter(t => t.status === 'Pending').length}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="p-4">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-xl font-medium text-danger hover:bg-danger/10 transition"
          >
            <i className="fas fa-sign-out-alt w-6 text-center"></i>
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-grow ml-72 bg-background p-12 overflow-y-auto">
        <header className="flex items-center justify-between mb-12">
          <h1 className="text-3xl font-bold capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
             <div className="text-right">
                <div className="font-bold">{admin.name}</div>
                <div className="text-xs text-accent uppercase tracking-widest font-bold">System Administrator</div>
             </div>
             <div className="w-12 h-12 bg-accent/20 text-accent rounded-full flex items-center justify-center border border-accent/30 font-bold">
               {admin.name.charAt(0)}
             </div>
          </div>
        </header>

        {renderContent()}
      </main>

      {/* Details Modal */}
      {selectedTx && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm animate-fade-in">
           <div className="bg-card w-full max-w-lg rounded-2xl border border-slate-800 shadow-2xl overflow-hidden p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Request Details</h3>
                <button onClick={() => setSelectedTx(null)} className="text-2xl">&times;</button>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between py-2 border-b border-slate-800">
                   <span className="text-slate-500">User</span>
                   <span className="font-bold">{selectedTx.userName}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                   <span className="text-slate-500">Type</span>
                   <span className="font-bold">{selectedTx.type}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                   <span className="text-slate-500">Amount</span>
                   <span className="font-bold text-success">${selectedTx.amount}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                   <span className="text-slate-500">Method</span>
                   <span className="font-bold">{selectedTx.paymentMethod}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800">
                   <span className="text-slate-500">Transaction ID</span>
                   <span className="font-mono">{selectedTx.transactionId || 'N/A'}</span>
                </div>
              </div>

              <div className="flex gap-4">
                 <button 
                  onClick={() => approveTx(selectedTx.id)}
                  className="flex-1 bg-success hover:bg-green-600 py-3 rounded-xl font-bold transition shadow-lg shadow-success/20"
                 >
                   Approve & Credit
                 </button>
                 <button 
                  onClick={() => rejectTx(selectedTx.id)}
                  className="flex-1 bg-danger hover:bg-red-600 py-3 rounded-xl font-bold transition"
                 >
                   Reject
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
