import { useTranslation } from "react-i18next";

const useLanguage = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("language", lang);
  };

  return { t, changeLanguage, currentLanguage: i18n.language };
};

export default useLanguage;