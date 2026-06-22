import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';

// Helper to update localStorage
const updateLocalStorage = (items) => {
  localStorage.setItem('cartItems', JSON.stringify(items));
};

// Get initial cart from localStorage
const localCartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/cart');
    // Map backend items to frontend structure
    const formattedItems = res.data.data.items.map(i => ({
      _id: i.foodItem._id,
      name: i.foodItem.name,
      price: i.price,
      quantity: i.quantity,
      images: i.foodItem.images
    }));
    updateLocalStorage(formattedItems);
    return {
      items: formattedItems,
      totalQuantity: res.data.data.totalQuantity,
      totalAmount: res.data.data.totalAmount
    };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch cart');
  }
});

export const syncCartItem = createAsyncThunk('cart/syncCartItem', async (item, { getState }) => {
  const { auth } = getState();
  // Only sync to backend if user is logged in
  if (auth.isAuthenticated) {
    try {
      await api.post('/cart', {
        foodItem: item._id,
        quantity: item.quantity || 1,
        price: item.price
      });
    } catch (e) {
      console.error('Backend sync failed', e);
    }
  }
  return item;
});

export const removeCartItemDb = createAsyncThunk('cart/removeCartItemDb', async (id, { getState }) => {
  const { auth } = getState();
  if (auth.isAuthenticated) {
    try {
      await api.delete(`/cart/${id}`);
    } catch (e) {
      console.error('Backend sync failed', e);
    }
  }
  return id;
});

export const clearCartDb = createAsyncThunk('cart/clearCartDb', async (_, { getState }) => {
  const { auth } = getState();
  if (auth.isAuthenticated) {
    try {
      await api.delete('/cart');
    } catch (e) {}
  }
  return true;
});

const initialState = {
  items: localCartItems,
  totalQuantity: localCartItems.reduce((acc, item) => acc + item.quantity, 0),
  totalAmount: localCartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0),
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item._id === newItem._id);

      if (!existingItem) {
        state.items.push({
          ...newItem,
          quantity: newItem.quantity || 1,
        });
      } else {
        existingItem.quantity += (newItem.quantity || 1);
      }

      state.totalQuantity = state.items.reduce((acc, item) => acc + item.quantity, 0);
      state.totalAmount = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      updateLocalStorage(state.items);
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item._id !== id);
      
      state.totalQuantity = state.items.reduce((acc, item) => acc + item.quantity, 0);
      state.totalAmount = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      updateLocalStorage(state.items);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const existingItem = state.items.find((item) => item._id === id);
      
      if (existingItem && quantity > 0) {
        existingItem.quantity = quantity;
      }
      
      state.totalQuantity = state.items.reduce((acc, item) => acc + item.quantity, 0);
      state.totalAmount = state.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      updateLocalStorage(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
      localStorage.removeItem('cartItems');
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCart.fulfilled, (state, action) => {
      state.items = action.payload.items;
      state.totalQuantity = action.payload.totalQuantity;
      state.totalAmount = action.payload.totalAmount;
    });
  }
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;

// Wrapper actions that dispatch both the local reducer and the backend sync thunk
export const addToCartAndSync = (item) => (dispatch) => {
  dispatch(addToCart(item));
  dispatch(syncCartItem(item));
};

export const removeFromCartAndSync = (id) => (dispatch) => {
  dispatch(removeFromCart(id));
  dispatch(removeCartItemDb(id));
};

export const clearCartAndSync = () => (dispatch) => {
  dispatch(clearCart());
  dispatch(clearCartDb());
};

export const updateQuantityAndSync = (payload) => (dispatch) => {
  dispatch(updateQuantity(payload));
  // Find the item to sync (need full item or just id/quantity)
  // Backend addToCart handles both add and update quantity.
  // Actually backend updateQuantity needs foodItem (id) and quantity.
  dispatch(syncUpdateQuantityDb(payload));
};

export const syncUpdateQuantityDb = createAsyncThunk('cart/syncUpdateQuantityDb', async (payload, { getState }) => {
  const { auth } = getState();
  if (auth.isAuthenticated) {
    try {
      await api.put('/cart', {
        foodItem: payload.id,
        quantity: payload.quantity
      });
    } catch (e) {
      console.error('Backend sync failed', e);
    }
  }
  return payload;
});

export default cartSlice.reducer;
