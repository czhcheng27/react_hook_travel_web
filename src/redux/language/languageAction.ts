export const CHANGE_LANGUAGE = "change_language";

export const changeLanguageActionCreator = ( languageCode: "zh" | "en" ) => {
    return {
      type: CHANGE_LANGUAGE,
      payload: languageCode,
    };
  };