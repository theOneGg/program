import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '@/services/api';
import type { CreateOrderDTO, OrderQueryDTO } from 'shared/types/api';
import { request } from '@/services/api';

interface OrderState {
  list: any[];
  loading: boolean;
  error: string | null;
}

const initialState: OrderState = {
  list: [],
  loading: false,
  error: null
};

export const createOrder = createAsyncThunk(
  'order/create',
  async (data: CreateOrderDTO) => {
    const response = await api.order.create(data);
    return response;
  }
);

export const fetchOrders = createAsyncThunk(
  'order/fetchList',
  async (params: OrderQueryDTO) => {
    const response = await api.order.getList(params);
    return response.data;
  }
);

export const updateOrderStatus = createAsyncThunk(
  'order/updateStatus',
  async ({ orderId, status }: { orderId: string; status: string }) => {
    const response = await request.patch(`/orders/${orderId}/status`, { status });
    return response.data;
  }
);

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
        state.error = null;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch orders';
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const updatedOrder = action.payload;
        state.list = state.list.map(order => 
          order.id === updatedOrder.id ? updatedOrder : order
        );
      });
  }
});

export default orderSlice.reducer; 