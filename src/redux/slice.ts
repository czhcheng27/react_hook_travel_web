import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface ProductDetailState {
  loading: boolean;
  error: string | null;
  data: any;
}

const initialState: ProductDetailState = {
  loading: true,
  error: null,
  data: null,
};



export const getProductDetail = createAsyncThunk(
  "productDetail/getProductDetail",
  async (touristRouteId:any, thunkAPI) => {
    // thunkAPI.dispatch(productDetailSlice.actions.fetchStart())
    const { data } = await axios.get(
      `http://123.56.149.216:8080/api/touristRoutes/${touristRouteId}`
    );
    return data;
  //   try {
  //     const { data } = await axios.get(
  //         `http://123.56.149.216:8080/api/touristRoutes/${touristRouteId}`
  //     );
  //     thunkAPI.dispatch(productDetailSlice.actions.fetchSuccess(data))
  // } catch (error: any) {
  //   thunkAPI.dispatch(productDetailSlice.actions.fetchFail(error.message))
  // }
  }
);

export const productDetailSlice = createSlice({
  name: "productDetail",
  initialState,
  reducers: {
    
  },
  extraReducers: {
    [getProductDetail.pending.type]: (state) => {
      // return { ...state, loading: true };
      state.loading = true;
    },
    [getProductDetail.fulfilled.type]: (state, action) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },
    [getProductDetail.rejected.type]: (state, action: PayloadAction<string | null>) => {
      //   const ddd = action.payload;
      state.loading = false;
      state.error = action.payload;
    },
  }
});