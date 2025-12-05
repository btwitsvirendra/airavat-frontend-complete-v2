/**
 * Store - Backwards compatible with Zustand interface
 * Now uses Redux under the hood via the store bridge
 * 
 * Usage remains the same:
 * import { useStore } from '@/lib/store';
 * const { user, cart, addToCart } = useStore();
 */

export { useStore } from './store-bridge';
export default { useStore: () => require('./store-bridge').useStore };
