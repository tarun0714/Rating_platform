import React, { useState, useEffect } from 'react';
import { Store as StoreIcon, Search, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { storesService } from '../services/stores.service';
import { ratingsService } from '../services/ratings.service';
import type { Store } from '../types';
import StarRating from '../components/StarRating';

const UserDashboard: React.FC = () => {
    const [stores, setStores] = useState<Store[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [selectedStore, setSelectedStore] = useState<Store | null>(null);
    const [rating, setRating] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadStores();
    }, []);

    const loadStores = async () => {
        try {
            const data = await storesService.getAll();
            setStores(data);
        } catch (error) {
            console.error('Failed to load stores:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRateStore = async () => {
        if (!selectedStore || rating === 0) return;

        setIsSubmitting(true);
        try {
            await ratingsService.create({ storeId: selectedStore.id, rating });
            setSelectedStore(null);
            setRating(0);
            loadStores(); // Reload to get updated ratings
        } catch (error) {
            console.error('Failed to submit rating:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const filteredStores = stores.filter(
        (store) =>
            store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            store.address?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl font-bold text-gradient mb-2">Discover Amazing Stores</h1>
                    <p className="text-gray-600 dark:text-gray-400">Rate your favorite stores and help others</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Left Column: Store List */}
                    <div className="space-y-6">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input-field pl-12"
                                placeholder="Search stores by name or address..."
                            />
                        </div>

                        {isLoading ? (
                            <div className="space-y-4">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="glass-card p-6 skeleton h-32"></div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredStores.map((store, index) => (
                                    <motion.div
                                        key={store.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className={`glass-card p-6 cursor-pointer transition-all ${selectedStore?.id === store.id
                                                ? 'ring-2 ring-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/20'
                                                : 'hover:bg-white/50 dark:hover:bg-slate-800/50'
                                            }`}
                                        onClick={() => {
                                            setSelectedStore(store);
                                            setRating(store.userRating || 0);
                                            // Optional: Scroll to top on mobile if needed
                                        }}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                                                    <StoreIcon className="w-6 h-6 text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-lg">{store.name}</h3>
                                                    {store.address && (
                                                        <p className="text-sm text-gray-500 flex items-center gap-1">
                                                            <MapPin className="w-3 h-3" />
                                                            {store.address.substring(0, 30)}...
                                                        </p>
                                                    )}
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <StarRating rating={store.averageRating || 0} readonly size="sm" />
                                                        <span className="text-xs text-gray-500">({store.totalRatings || 0} reviews)</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                {store.userRating ? (
                                                    <span className="inline-block px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs rounded-full font-medium">
                                                        Rated
                                                    </span>
                                                ) : (
                                                    <span className="text-indigo-500 text-sm font-medium">Rate</span>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Rating Panel */}
                    <div className="sticky top-8 self-start">
                        <div className="glass-card p-8 min-h-[400px] flex flex-col justify-center items-center text-center transition-all duration-300">
                            {selectedStore ? (
                                <motion.div
                                    key="rating-form"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="w-full"
                                >
                                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mx-auto mb-6 shadow-lg flex items-center justify-center">
                                        <StoreIcon className="w-10 h-10 text-white" />
                                    </div>

                                    <h2 className="text-3xl font-bold mb-2">{selectedStore.name}</h2>
                                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                                        {selectedStore.address || 'Rate your experience with this store'}
                                    </p>

                                    <div className="mb-8">
                                        <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Select Rating</p>
                                        <div className="flex justify-center">
                                            <StarRating rating={rating} onRatingChange={setRating} size="lg" />
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => {
                                                setSelectedStore(null);
                                                setRating(0);
                                            }}
                                            className="flex-1 btn-outline"
                                            disabled={isSubmitting}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleRateStore}
                                            className="flex-1 btn-gradient"
                                            disabled={rating === 0 || isSubmitting}
                                        >
                                            {isSubmitting ? 'Submitting...' : 'Submit Rating'}
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="empty-state"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-gray-400"
                                >
                                    <div className="w-24 h-24 bg-gray-100 dark:bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                                        <StoreIcon className="w-10 h-10 text-gray-300 dark:text-gray-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2 text-gray-500 dark:text-gray-400">Select a Store</h3>
                                    <p className="max-w-xs mx-auto text-sm">
                                        Click on any store from the list on the left to view details and submit your rating.
                                    </p>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
