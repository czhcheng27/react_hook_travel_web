export const CHANGE_LANGUAGE = "change_language";
export const RECOMMEND_PRODUCTS_START = "RECOMMEND_PRODUCTS_START"; // 正在调用推荐信息api
export const RECOMMEND_PRODUCTS_SUCCESS = "RECOMMEND_PRODUCTS_SUCCESS"; // 推荐信息api调用成功
export const RECOMMEND_PRODUCTS_FAIL = "RECOMMEND_PRODUCTS_FAIL"; // 推荐信息api调用失败

export const changeLanguage = ( languageCode: "zh" | "en" ) => ({ type: CHANGE_LANGUAGE, languageCode });

export const recommendProductStart = () => ({type: RECOMMEND_PRODUCTS_START})

export const recommendProductSuccess = (data) => ({type: RECOMMEND_PRODUCTS_SUCCESS, data})

export const recommendProductFail = (error) => ({type: RECOMMEND_PRODUCTS_FAIL, error})
