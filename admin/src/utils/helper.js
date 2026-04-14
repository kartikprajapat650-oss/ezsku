import secureLocalStorage from "react-secure-storage";
import { toast } from "react-toastify";

export const setItem = (key, value) => {
  return secureLocalStorage.setItem(key, value);
};
export const getItem = (key) => {
  return secureLocalStorage.getItem(key);
};
export const removeItem = (key) => {
  secureLocalStorage.removeItem(key);
};
export const clearStorage = () => {
  secureLocalStorage.clearStorage();
};

export const errorHandler = (error) => {
  // Ye check karega ki error unauthorized ka to nhi hai, agar hai to user ko login(/) pe redirect kar dega or local storage ko clear kar dega warna normal toast error show kar dega
  if (error?.response?.data?.status !== 401) {
    toast.error(error?.response?.data?.message);
  } else {
    clearStorage();
    window.location.href = "/";
  }
};
