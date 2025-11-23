import React, { useState } from 'react';
import { User, ChatMessage, ChatRoom } from '../types';
import { Send, Phone, Video, MoreVertical, Search, Paperclip, Image as ImageIcon, Smile } from 'lucide-react';
import { MOCK_USERS } from '../constants';

interface ChatSystemProps {
  currentUser: User;
}

const ChatSystem: React.FC<ChatSystemProps> = ({ currentUser }) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>('room1');
  const [messageInput, setMessageInput] = useState('');
  
  // Mock Data for Chat
  const [rooms] = useState<ChatRoom[]>([
    {
      id: 'room1',
      participants: [currentUser, MOCK_USERS[1]], // Chat with Landlord
      lastMessage: { id: 'm1', senderId: 'u2', text: 'When can I come for inspection?', timestamp: '10:30 AM' },
      unreadCount: 1,
      type: 'Direct'
    },
    {
      id: 'room2',
      participants: [currentUser, MOCK_USERS[3]], // Chat with Maintenance
      lastMessage: { id: 'm2', senderId: currentUser.id, text: 'The sink is fixed, thanks!', timestamp: 'Yesterday' },
      unreadCount: 0,
      type: 'Support'
    }
  ]);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', senderId: 'u2', text: 'Hello! I noticed your lease is ending next month.', timestamp: '10:00 AM' },
    { id: '2', senderId: 'u2', text: 'Would you like to renew?', timestamp: '10:01 AM' },
    { id: '3', senderId: currentUser.id, text: 'Hi James. Yes, I am interested in renewing for another year.', timestamp: '10:05 AM' },
    { id: '4', senderId: 'u2', text: 'Great! I will send over the digital contract shortly.', timestamp: '10:30 AM' },
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      text: messageInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');
  };

  const selectedRoom = rooms.find(r => r.id === selectedRoomId);
  const otherParticipant = selectedRoom?.participants.find(p => p.id !== currentUser.id) || MOCK_USERS[1];

  return (
    <div className="flex h-[calc(100vh-140px)] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Sidebar List */}
      <div className="w-full md:w-80 border-r border-slate-200 flex flex-col bg-white">
        <div className="p-4 border-b border-slate-200">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {rooms.map(room => {
             const participant = room.participants.find(p => p.id !== currentUser.id);
             return (
               <div 
                key={room.id}
                onClick={() => setSelectedRoomId(room.id)}
                className={`flex items-center p-4 cursor-pointer transition-all border-l-4 hover:bg-slate-50 ${selectedRoomId === room.id ? 'bg-primary-50 border-primary-500' : 'border-transparent'}`}
               >
                 <div className="relative">
                   <img src={participant?.avatarUrl} alt="" className="w-12 h-12 rounded-full object-cover" />
                   {participant?.status === 'Active' && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>}
                 </div>
                 <div className="ml-3 flex-1 overflow-hidden">
                   <div className="flex justify-between items-baseline mb-1">
                     <h4 className={`text-sm ${selectedRoomId === room.id ? 'font-bold text-primary-900' : 'font-semibold text-slate-800'}`}>{participant?.name}</h4>
                     <span className="text-[10px] text-slate-400 font-medium">{room.lastMessage?.timestamp}</span>
                   </div>
                   <p className={`text-xs truncate ${room.unreadCount > 0 ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>
                     {room.lastMessage?.senderId === currentUser.id && 'You: '}
                     {room.lastMessage?.text}
                   </p>
                 </div>
                 {room.unreadCount > 0 && (
                   <div className="ml-2 bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[1.25rem] text-center">
                     {room.unreadCount}
                   </div>
                 )}
               </div>
             )
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-slate-50/50">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-white">
          <div className="flex items-center">
            <div className="relative">
               <img src={otherParticipant.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover" />
               <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-bold text-slate-800">{otherParticipant.name}</h3>
              <p className="text-xs text-slate-500">{otherParticipant.role} • {otherParticipant.location}</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 text-slate-400">
            <button className="p-2 hover:bg-slate-100 hover:text-primary-600 rounded-full transition-colors"><Phone className="w-5 h-5" /></button>
            <button className="p-2 hover:bg-slate-100 hover:text-primary-600 rounded-full transition-colors"><Video className="w-5 h-5" /></button>
            <div className="w-px h-6 bg-slate-200 mx-2"></div>
            <button className="p-2 hover:bg-slate-100 hover:text-primary-600 rounded-full transition-colors"><MoreVertical className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, index) => {
            const isMe = msg.senderId === currentUser.id;
            const showAvatar = !isMe && (index === 0 || messages[index - 1].senderId !== msg.senderId);
            
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} group`}>
                {!isMe && (
                   <div className="w-8 flex-shrink-0 mr-2 flex flex-col justify-end">
                      {showAvatar ? (
                        <img src={otherParticipant.avatarUrl} className="w-8 h-8 rounded-full" alt="Sender" />
                      ) : <div className="w-8" />}
                   </div>
                )}
                <div className={`max-w-[70%] relative ${isMe ? 'order-1' : 'order-2'}`}>
                  <div className={`px-5 py-3 shadow-sm text-sm ${
                    isMe 
                      ? 'bg-primary-600 text-white rounded-2xl rounded-br-none' 
                      : 'bg-white text-slate-800 rounded-2xl rounded-bl-none border border-slate-100'
                  }`}>
                    <p className="leading-relaxed">{msg.text}</p>
                  </div>
                  <p className={`text-[10px] mt-1 opacity-0 group-hover:opacity-100 transition-opacity ${isMe ? 'text-right text-slate-400' : 'text-left text-slate-400'}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-slate-200">
          <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
            <div className="flex space-x-1 pb-2">
               <button type="button" className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-100 rounded-full transition-colors">
                 <Paperclip className="w-5 h-5" />
               </button>
               <button type="button" className="p-2 text-slate-400 hover:text-primary-600 hover:bg-slate-100 rounded-full transition-colors hidden sm:block">
                 <ImageIcon className="w-5 h-5" />
               </button>
            </div>
            <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl flex items-center px-4 py-2 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-transparent transition-all">
               <input
                 type="text"
                 value={messageInput}
                 onChange={(e) => setMessageInput(e.target.value)}
                 placeholder="Type your message..."
                 className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 max-h-32 overflow-y-auto"
               />
               <button type="button" className="p-1 text-slate-400 hover:text-primary-600">
                 <Smile className="w-5 h-5" />
               </button>
            </div>
            <button type="submit" disabled={!messageInput.trim()} className="p-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105">
              <Send className="w-5 h-5 ml-0.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatSystem;
