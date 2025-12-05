'use client';

import { Provider } from 'react-redux';
import { useEffect, useRef } from 'react';
import { store, useAppDispatch, initializeAuth, fetchCart, fetchCategories, mergeCart } from '@/lib/redux';

// Inner component to handle initialization
function AppInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Initialize auth from localStorage
    dispatch(initializeAuth()).then((result) => {
      // If user is authenticated, merge guest cart and fetch user's cart
      if (result.payload) {
        dispatch(mergeCart());
      }
      // Fetch cart (works for both authenticated and guest users)
      dispatch(fetchCart());
    });

    // Fetch categories
    dispatch(fetchCategories());
  }, [dispatch]);

  return <>{children}</>;
}

// Main provider component
export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AppInitializer>{children}</AppInitializer>
    </Provider>
  );
}

export default ReduxProvider;
