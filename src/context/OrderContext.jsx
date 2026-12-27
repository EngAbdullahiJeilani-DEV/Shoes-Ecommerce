import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { INITIAL_DEMO_ORDERS } from '../data/seedOrders';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';
import { generateId, generateOrderNumber } from '../utils/format';

const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.ORDERS, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : INITIAL_DEMO_ORDERS;
  });

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  const createOrder = useCallback((orderData) => {
    const newOrder = {
      ...orderData,
      id: generateId('ord'),
      orderNumber: generateOrderNumber(),
      // Demo payment flow strictly stores Pending Verification until admin reviews
      paymentStatus: 'Pending Verification',
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }, []);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  }, []);

  const updatePaymentStatus = useCallback((orderId, paymentStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const nextStatus =
          paymentStatus === 'Verified' && order.status === 'Pending'
            ? 'Confirmed'
            : order.status;
        return { ...order, paymentStatus, status: nextStatus };
      })
    );
  }, []);

  const getOrdersByUser = useCallback(
    (userId) => orders.filter((order) => order.userId === userId),
    [orders]
  );

  const value = {
    orders,
    createOrder,
    updateOrderStatus,
    updatePaymentStatus,
    getOrdersByUser,
  };

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrders must be used inside OrderProvider');
  return ctx;
}
