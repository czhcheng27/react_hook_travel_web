import { combineReducers } from '@reduxjs/toolkit'
import i18n from "i18next";
import {
    CHANGE_LANGUAGE,
    RECOMMEND_PRODUCTS_START, // 正在调用推荐信息api
    RECOMMEND_PRODUCTS_SUCCESS, // 推荐信息api调用成功
    RECOMMEND_PRODUCTS_FAIL, // 推荐信息api调用失败
} from "./actions";
import { orderSlice } from './slice/orderSlice';
import { productDetailSlice } from './slice/productDetailSlice';
import { productSearchSlice } from './slice/productSearchSlice';
import { shoppingCartSlice } from './slice/shoppingCartSlice';
import { userSlice } from './slice/userSlice';

interface LanguageState {
    language: 'en' | 'zh';
    languageList: { name: string, code: string }[]
}

const initchangeLanguage: LanguageState = {
    language: 'zh',
    languageList: [
        { name: '中文', code: 'zh' },
        { name: 'English', code: 'en' }
    ]
}

function changeLanguage(state = initchangeLanguage, action) {
    switch (action.type) {
        case CHANGE_LANGUAGE:
            i18n.changeLanguage(action.languageCode); // 这样处理是不标准的，有副作用
            return { ...state, language: action.languageCode };
        default:
            return state;
    }
}


// HomePage首页推荐产品的redux-reducer

interface RecommendProductsState {
    productList: any[];
    loading: boolean;
    error: string | null;
}

const initrecommondProducts: RecommendProductsState = {
    loading: true,
    error: null,
    productList: []
}

function recommondProducts(state = initrecommondProducts, action) {
    switch (action.type) {
        case RECOMMEND_PRODUCTS_START:
            return { ...state, loading: true }
        case RECOMMEND_PRODUCTS_SUCCESS:
            return { ...state, loading: false, productList: action.data };
        case RECOMMEND_PRODUCTS_FAIL:
            return { ...state, loading: false, error: action.error };

        default:
            return state
    }
}

export default combineReducers({
    changeLanguage,
    recommondProducts,
    productDetail: productDetailSlice.reducer,
    searchProduct: productSearchSlice.reducer,
    signIn: userSlice.reducer,
    shoppingCart: shoppingCartSlice.reducer,
    order: orderSlice.reducer
})

// export default changeLanguage