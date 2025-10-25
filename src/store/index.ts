// src/store/index.ts
'use client';

import { configureStore, createSlice } from '@reduxjs/toolkit';

// Create orders slice
const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    syncedOrders: [],
    statusUpdates: [],
  },
  reducers: {
    syncOrders: (state: any, action: any) => {
      const newOrders = action.payload.filter(
        (newOrder: any) => !state.syncedOrders.some((existingOrder: any) => existingOrder._id === newOrder._id)
      );
      state.syncedOrders = [...state.syncedOrders, ...newOrders];
    },
    updateOrderStatus: (state: any, action: any) => {
      const { orderId, status, deliveryStatus } = action.payload;
      
      state.syncedOrders = state.syncedOrders.map((order: any) =>
        order._id === orderId ? { ...order, status, deliveryStatus } : order
      );
      
      state.statusUpdates.push({
        orderId,
        status,
        deliveryStatus,
        timestamp: new Date().toISOString(),
      });
    },
    clearSyncedOrders: (state: any) => {
      state.syncedOrders = [];
    },
  },
});

export const { syncOrders, updateOrderStatus, clearSyncedOrders } = ordersSlice.actions;

export const store = configureStore({
  reducer: {
    orders: ordersSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;