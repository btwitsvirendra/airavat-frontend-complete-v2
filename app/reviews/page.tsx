'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Star, ThumbsUp, ThumbsDown, MessageSquare, Filter, ChevronRight, ChevronDown,
  Image as ImageIcon, CheckCircle, Flag, MoreHorizontal, Reply, Award, TrendingUp,
} from 'lucide-react';
import toast from 'react-hot-toast';

const StarRating = ({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) => {
  const sizes = { sm: 'w-3 h-3', md: 'w-4 h-4', lg: 'w-5 h-5' };
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} className={`${sizes[size]} ${i <= rating ? 'text-amber-500 fill-current' : 'text-gray-300'}`} />
      ))}
    </div>
  );
};

const RatingBar = ({ rating, count, total }: { rating: number; count: number; total: number }) => {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600 w-8">{rating} ★</span>
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${percentage}%` }} className="h-full bg-amber-500 rounded-full" />
      </div>
      <span className="text-sm text-gray-500 w-10">{count}</span>
    </div>
  );
};

const ReviewCard = ({ review, onReply, onHelpful }: any) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl border p-5 hover:shadow-md transition-all">
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
          {review.user.name.split(' ').map((n: string) => n[0]).join('')}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-gray-900">{review.user.name}</p>
            {review.user.verified && <CheckCircle className="w-4 h-4 text-blue-500" />}
          </div>
          <p className="text-xs text-gray-500">{review.date}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <StarRating rating={review.rating} />
        <button className="p-1 hover:bg-gray-100 rounded"><MoreHorizontal className="w-4 h-4 text-gray-400" /></button>
      </div>
    </div>
    
    <div className="mb-3">
      <p className="font-medium text-gray-900 mb-1">{review.title}</p>
      <p className="text-gray-600 text-sm">{review.content}</p>
    </div>

    {review.images && review.images.length > 0 && (
      <div className="flex gap-2 mb-3">
        {review.images.map((img: string, i: number) => (
          <div key={i} className="w-16 h-16 rounded-lg overflow-hidden relative bg-gray-100">
            <Image src={img} alt="Review" fill className="object-cover" />
          </div>
        ))}
      </div>
    )}

    <div className="flex items-center justify-between pt-3 border-t">
      <div className="flex items-center gap-4">
        <button onClick={() => onHelpful(review.id)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-green-600">
          <ThumbsUp className="w-4 h-4" /> Helpful ({review.helpful})
        </button>
        <button onClick={() => onReply(review.id)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600">
          <Reply className="w-4 h-4" /> Reply
        </button>
      </div>
      {review.product && (
        <Link href={`/products/${review.product.id}`} className="text-xs text-blue-600 hover:underline">{review.product.name}</Link>
      )}
    </div>

    {review.reply && (
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <Award className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-900">Seller Response</span>
          <span className="text-xs text-blue-600">{review.reply.date}</span>
        </div>
        <p className="text-sm text-blue-800">{review.reply.content}</p>
      </div>
    )}
  </motion.div>
);

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const stats = { average: 4.7, total: 1284, breakdown: { 5: 856, 4: 312, 3: 78, 2: 23, 1: 15 } };

  const reviews = [
    { id: '1', user: { name: 'Rajesh Kumar', verified: true }, rating: 5, title: 'Excellent Quality!', content: 'The LED lights are exactly as described. Very bright and energy efficient. Installation was easy and customer support was helpful.', date: '2 days ago', helpful: 24, images: ['https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=100'], product: { id: '1', name: 'Industrial LED 500W' }, reply: { content: 'Thank you for your positive feedback! We\'re glad you\'re satisfied with our products.', date: '1 day ago' } },
    { id: '2', user: { name: 'Amit Patel', verified: true }, rating: 4, title: 'Good but delayed shipping', content: 'Product quality is great, but shipping took longer than expected. Would recommend improving logistics.', date: '1 week ago', helpful: 12, images: [], product: { id: '2', name: 'Copper Wire 4mm' } },
    { id: '3', user: { name: 'Priya Singh', verified: false }, rating: 5, title: 'Best safety helmets!', content: 'Ordered 100 units for our construction site. Quality is premium and fits perfectly. Will order again.', date: '2 weeks ago', helpful: 45, images: ['https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=100'], product: { id: '3', name: 'Safety Helmet Yellow' } },
    { id: '4', user: { name: 'Vikram Shah', verified: true }, rating: 3, title: 'Average experience', content: 'Product is okay but not great. Expected better quality for the price. Communication was good though.', date: '3 weeks ago', helpful: 8, images: [], product: { id: '4', name: 'PVC Pipe 2 Inch' } },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/seller" className="hover:text-blue-600">Dashboard</Link><ChevronRight className="w-4 h-4" /><span className="text-gray-900 font-medium">Reviews</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3"><Star className="w-8 h-8 text-amber-500" /> Reviews & Ratings</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-1 bg-white rounded-2xl border p-6">
            <div className="text-center mb-6">
              <p className="text-5xl font-bold text-gray-900">{stats.average}</p>
              <StarRating rating={Math.round(stats.average)} size="lg" />
              <p className="text-sm text-gray-500 mt-2">Based on {stats.total} reviews</p>
            </div>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map(r => (
                <RatingBar key={r} rating={r} count={stats.breakdown[r as keyof typeof stats.breakdown]} total={stats.total} />
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4"><TrendingUp className="w-6 h-6" /><h2 className="text-xl font-bold">Review Insights</h2></div>
            <div className="grid grid-cols-3 gap-4">
              {[{ l: 'Response Rate', v: '94%' }, { l: 'Avg Response Time', v: '2 hours' }, { l: 'This Month', v: '+48' }].map((s, i) => (
                <div key={i} className="bg-white/20 rounded-xl p-4 text-center">
                  <p className="text-2xl font-bold">{s.v}</p><p className="text-sm opacity-80">{s.l}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl border overflow-hidden">
          <div className="p-4 border-b flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex gap-2">
              {['all', '5', '4', '3', '2', '1'].map(t => (
                <button key={t} onClick={() => setActiveTab(t)} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === t ? 'bg-amber-100 text-amber-700' : 'text-gray-500 hover:bg-gray-100'}`}>
                  {t === 'all' ? 'All' : `${t} ★`}
                </button>
              ))}
            </div>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-4 py-2 border rounded-lg text-sm bg-white">
              <option value="recent">Most Recent</option><option value="helpful">Most Helpful</option><option value="highest">Highest Rated</option><option value="lowest">Lowest Rated</option>
            </select>
          </div>

          <div className="p-4 space-y-4">
            {reviews.map(review => (
              <ReviewCard key={review.id} review={review} onReply={(id: string) => toast.success('Reply modal opened')} onHelpful={(id: string) => toast.success('Marked as helpful')} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
