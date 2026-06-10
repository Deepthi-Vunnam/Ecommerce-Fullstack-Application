import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

const apiError = (error) => ({
    status: error.response?.status,
    message: error.response?.data?.message || error.message,
});

export const loadCart = createAsyncThunk("cart/loadCart", async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get("/cart");
        return data.items || [];
    } catch (error) {
        return rejectWithValue(apiError(error));
    }
});

export const addCartItem = createAsyncThunk("cart/addCartItem", async (product, { rejectWithValue }) => {
    try {
        const { data } = await api.post("/cart", product);
        return data.items || [];
    } catch (error) {
        return rejectWithValue(apiError(error));
    }
});

export const updateCartQuantity = createAsyncThunk(
    "cart/updateCartQuantity",
    async ({ id, quantity }, { rejectWithValue }) => {
        try {
            const { data } = await api.patch(`/cart/${id}`, { quantity });
            return data.items || [];
        } catch (error) {
            return rejectWithValue(apiError(error));
        }
    }
);

export const removeCartItem = createAsyncThunk("cart/removeCartItem", async (id, { rejectWithValue }) => {
    try {
        const { data } = await api.delete(`/cart/${id}`);
        return data.items || [];
    } catch (error) {
        return rejectWithValue(apiError(error));
    }
});

const CartSlice = createSlice({
    name: "cart",
    initialState: [],
    reducers: {
        CLEARCART: () => [],
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadCart.fulfilled, (_state, action) => action.payload)
            .addCase(addCartItem.fulfilled, (_state, action) => action.payload)
            .addCase(updateCartQuantity.fulfilled, (_state, action) => action.payload)
            .addCase(removeCartItem.fulfilled, (_state, action) => action.payload);
    },
});

export const { CLEARCART } = CartSlice.actions;

export default CartSlice.reducer;
