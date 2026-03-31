const enToBnMap = {
  "0":"০","1":"১","2":"২","3":"৩","4":"৪",
  "5":"৫","6":"৬","7":"৭","8":"৮","9":"৯"
};

const bnToEnMap = {
  "০":"0","১":"1","২":"2","৩":"3","৪":"4",
  "৫":"5","৬":"6","৭":"7","৮":"8","৯":"9"
};

// English → Bangla
export const toBanglaNumber = (value) => {
  return value?.toString().split("")
    .map(d => enToBnMap[d] || d)
    .join("");
};

// Bangla → English
export const toEnglishNumber = (value) => {
  return value?.toString().split("")
    .map(d => bnToEnMap[d] || d)
    .join("");
};