import i18n from "i18next";
import { CHANGE_LANGUAGE } from "./languageAction";

interface LanguageState {
    language: 'en' | 'zh';
    languageList: { name: string, code: string }[]
}

const defaultState: LanguageState = {
    language: 'zh',
    languageList: [
        { name: '中文', code: 'zh' },
        { name: 'English', code: 'en' }
    ]
}

export default (state = defaultState, action) => {
    switch (action.type) {
        case CHANGE_LANGUAGE:
            i18n.changeLanguage(action.payload); // 这样处理是不标准的，有副作用
            return { ...state, language: action.payload };
        default:
            return state;
    }
}