'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare, Search, Send, Paperclip, Image as ImageIcon, Smile, MoreVertical,
  Phone, Video, Info, ChevronLeft, Check, CheckCheck, Clock, Star, Pin,
  Archive, Trash2, Bell, BellOff, X, Plus, Filter, Settings, User, Building,
  Package, FileText, Download, Eye, Reply, Forward, Copy, ChevronDown,
} from 'lucide-react';
import { useAppSelector } from '@/lib/redux';
import toast from 'react-hot-toast';

// Message Status Icon
const MessageStatus = ({ status }: { status: 'sent' | 'delivered' | 'read' }) => {
  if (status === 'read') return <CheckCheck className="w-4 h-4 text-blue-500" />;
  if (status === 'delivered') return <CheckCheck className="w-4 h-4 text-gray-400" />;
  return <Check className="w-4 h-4 text-gray-400" />;
};

// Conversation Item
const ConversationItem = ({ conversation, isActive, onClick }: any) => (
  <motion.div
    whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
    onClick={onClick}
    className={`p-4 cursor-pointer border-b border-gray-50 transition-all ${isActive ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''}`}
  >
    <div className="flex items-start gap-3">
      <div className="relative">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
          {conversation.avatar || conversation.name.split(' ').map((n: string) => n[0]).join('')}
        </div>
        {conversation.online && (
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className={`font-semibold truncate ${isActive ? 'text-blue-900' : 'text-gray-900'}`}>{conversation.name}</h4>
          <span className="text-xs text-gray-400 flex-shrink-0">{conversation.time}</span>
        </div>
        <div className="flex items-center justify-between">
          <p className={`text-sm truncate ${conversation.unread ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
            {conversation.typing ? (
              <span className="text-blue-600 italic">typing...</span>
            ) : (
              conversation.lastMessage
            )}
          </p>
          {conversation.unread > 0 && (
            <span className="w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center font-bold flex-shrink-0">
              {conversation.unread}
            </span>
          )}
        </div>
        {conversation.product && (
          <div className="mt-2 flex items-center gap-2 p-2 bg-gray-100 rounded-lg">
            <Package className="w-4 h-4 text-gray-500" />
            <span className="text-xs text-gray-600 truncate">{conversation.product}</span>
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

// Message Bubble
const MessageBubble = ({ message, isOwn }: { message: any; isOwn: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4 group`}
  >
    <div className={`max-w-[70%] ${isOwn ? 'order-2' : 'order-1'}`}>
      {/* Product Context */}
      {message.product && (
        <div className={`mb-2 p-3 rounded-xl border ${isOwn ? 'bg-blue-50 border-blue-100' : 'bg-gray-50 border-gray-100'}`}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gray-200 overflow-hidden relative">
              <Image src={message.product.image} alt={message.product.name} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{message.product.name}</p>
              <p className="text-xs text-gray-500">{message.product.price}</p>
            </div>
          </div>
        </div>
      )}

      {/* Message Content */}
      <div className={`px-4 py-3 rounded-2xl ${
        isOwn 
          ? 'bg-blue-600 text-white rounded-br-md' 
          : 'bg-white border border-gray-100 text-gray-900 rounded-bl-md shadow-sm'
      }`}>
        {message.replyTo && (
          <div className={`mb-2 pb-2 border-b ${isOwn ? 'border-blue-500' : 'border-gray-200'}`}>
            <p className={`text-xs ${isOwn ? 'text-blue-200' : 'text-gray-400'}`}>
              Replying to: {message.replyTo}
            </p>
          </div>
        )}
        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
        
        {/* Attachment */}
        {message.attachment && (
          <div className={`mt-2 p-2 rounded-lg flex items-center gap-2 ${isOwn ? 'bg-blue-500' : 'bg-gray-100'}`}>
            <FileText className="w-4 h-4" />
            <span className="text-xs flex-1 truncate">{message.attachment.name}</span>
            <button className="p-1 hover:bg-white/20 rounded">
              <Download className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>

      {/* Time & Status */}
      <div className={`flex items-center gap-1 mt-1 ${isOwn ? 'justify-end' : 'justify-start'}`}>
        <span className="text-xs text-gray-400">{message.time}</span>
        {isOwn && <MessageStatus status={message.status} />}
      </div>
    </div>

    {/* Quick Actions */}
    <div className={`hidden group-hover:flex items-center gap-1 px-2 ${isOwn ? 'order-1' : 'order-2'}`}>
      <button className="p-1.5 hover:bg-gray-100 rounded-lg"><Reply className="w-4 h-4 text-gray-400" /></button>
      <button className="p-1.5 hover:bg-gray-100 rounded-lg"><Copy className="w-4 h-4 text-gray-400" /></button>
    </div>
  </motion.div>
);

// Date Divider
const DateDivider = ({ date }: { date: string }) => (
  <div className="flex items-center gap-4 my-6">
    <div className="flex-1 h-px bg-gray-200" />
    <span className="text-xs text-gray-500 font-medium bg-gray-100 px-3 py-1 rounded-full">{date}</span>
    <div className="flex-1 h-px bg-gray-200" />
  </div>
);

export default function MessagesPage() {
  const user = useAppSelector((state) => state.auth.user);
  const [selectedConversation, setSelectedConversation] = useState<string | null>('1');
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileChat, setShowMobileChat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation]);

  const conversations = [
    { id: '1', name: 'BrightTech Industries', lastMessage: 'Yes, we can offer bulk discount on 500+ units', time: '2m ago', unread: 2, online: true, product: 'Industrial LED 500W' },
    { id: '2', name: 'MetalCraft Supplies', lastMessage: 'Shipping will be done by Friday', time: '1h ago', unread: 0, online: true, typing: false },
    { id: '3', name: 'SafetyFirst Ltd', lastMessage: 'Please check the attached quotation', time: '3h ago', unread: 1, online: false },
    { id: '4', name: 'Global Traders', lastMessage: 'Thank you for your order!', time: 'Yesterday', unread: 0, online: false },
    { id: '5', name: 'PipeMaster Corp', lastMessage: 'The MOQ for this product is 200 units', time: '2 days ago', unread: 0, online: true },
  ];

  const messages = [
    { id: '1', senderId: 'other', text: 'Hello! I saw your RFQ for Industrial LED Lights. We can supply 500W units.', time: '10:30 AM', status: 'read' },
    { id: '2', senderId: 'me', text: 'Great! What is your best price for 500 units?', time: '10:32 AM', status: 'read' },
    { id: '3', senderId: 'other', text: 'For 500 units, we can offer ₹720 per unit including GST. Delivery within 7 days.', time: '10:35 AM', status: 'read' },
    { id: '4', senderId: 'me', text: 'That sounds good. Do you have any product specifications sheet?', time: '10:38 AM', status: 'read' },
    { id: '5', senderId: 'other', text: 'Yes, please find attached the complete specification sheet and warranty details.', time: '10:40 AM', status: 'read', attachment: { name: 'LED_500W_Specs.pdf', size: '2.4 MB' } },
    { id: '6', senderId: 'me', text: 'Perfect! Can you also share some sample images?', time: '10:45 AM', status: 'read' },
    { id: '7', senderId: 'other', text: 'Yes, we can offer bulk discount on 500+ units', time: '10:48 AM', status: 'delivered', product: { name: 'Industrial LED Light 500W', price: '₹720/unit', image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100' } },
  ];

  const currentConversation = conversations.find(c => c.id === selectedConversation);

  const handleSend = () => {
    if (!message.trim()) return;
    toast.success('Message sent!');
    setMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100vh-80px)] bg-[#F8FAFC] flex overflow-hidden">
      {/* Conversations List */}
      <div className={`w-full md:w-96 bg-white border-r border-gray-100 flex flex-col ${showMobileChat ? 'hidden md:flex' : 'flex'}`}>
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-blue-500" />
              Messages
            </h1>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Plus className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {conversations.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase())).map(conversation => (
            <ConversationItem
              key={conversation.id}
              conversation={conversation}
              isActive={selectedConversation === conversation.id}
              onClick={() => { setSelectedConversation(conversation.id); setShowMobileChat(true); }}
            />
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className={`flex-1 flex flex-col bg-gray-50 ${!showMobileChat ? 'hidden md:flex' : 'flex'}`}>
        {selectedConversation && currentConversation ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={() => setShowMobileChat(false)} className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                      {currentConversation.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    {currentConversation.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{currentConversation.name}</h3>
                    <p className="text-xs text-gray-500">{currentConversation.online ? 'Online' : 'Offline'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><Phone className="w-5 h-5 text-gray-600" /></button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><Video className="w-5 h-5 text-gray-600" /></button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><Info className="w-5 h-5 text-gray-600" /></button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><MoreVertical className="w-5 h-5 text-gray-600" /></button>
                </div>
              </div>
              
              {/* Product Context Banner */}
              {currentConversation.product && (
                <div className="mt-3 p-3 bg-blue-50 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="w-5 h-5 text-blue-600" />
                    <span className="text-sm text-blue-900">Discussing: <strong>{currentConversation.product}</strong></span>
                  </div>
                  <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">View Product →</button>
                </div>
              )}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4">
              <DateDivider date="Today" />
              {messages.map(msg => (
                <MessageBubble key={msg.id} message={msg} isOwn={msg.senderId === 'me'} />
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="bg-white border-t border-gray-100 p-4">
              <div className="flex items-end gap-3">
                <div className="flex items-center gap-1">
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><Paperclip className="w-5 h-5 text-gray-500" /></button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><ImageIcon className="w-5 h-5 text-gray-500" /></button>
                </div>
                <div className="flex-1 relative">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    rows={1}
                    className="w-full px-4 py-3 bg-gray-100 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                    style={{ minHeight: '48px', maxHeight: '120px' }}
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 rounded-lg">
                    <Smile className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                <button
                  onClick={handleSend}
                  disabled={!message.trim()}
                  className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a conversation</h3>
              <p className="text-gray-500">Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
