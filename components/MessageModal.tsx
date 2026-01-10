import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface MessageModalProps {
  recipientName: string;
  onClose: () => void;
}

const MessageModal: React.FC<MessageModalProps> = ({ recipientName, onClose }) => {
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Simulate API call delay
    setTimeout(() => {
        setIsSent(true);
        // Auto close after showing success message
        setTimeout(() => {
            onClose();
        }, 2000);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
           <h3 className="font-bold text-gray-900">Message {recipientName}</h3>
           <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
             <X size={20} />
           </button>
        </div>

        {isSent ? (
            <div className="p-12 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h4>
                <p className="text-gray-500">Your message has been successfully sent to {recipientName}.</p>
            </div>
        ) : (
            <form onSubmit={handleSubmit} className="p-6">
                <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
                    <textarea 
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none h-32 resize-none text-sm transition"
                        placeholder="Hi, I'd like to discuss a project..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        autoFocus
                    />
                </div>
                
                <div className="flex justify-end gap-3 pt-2">
                    <button 
                        type="button"
                        onClick={onClose} 
                        className="px-4 py-2 text-gray-600 font-bold text-sm hover:bg-gray-100 rounded-lg transition"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        disabled={!message.trim()}
                        className={`px-6 py-2 bg-blue-600 text-white font-bold text-sm rounded-lg flex items-center gap-2 shadow-sm transition ${!message.trim() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
                    >
                        <Send size={16} /> Send Message
                    </button>
                </div>
            </form>
        )}
      </div>
    </div>
  );
};

export default MessageModal;