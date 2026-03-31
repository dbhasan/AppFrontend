import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  withCredentials: true,
});
// const api = axios.create({
//   baseURL: "https://coldstoragebackend.softqry.com/api/v1",
//   withCredentials: true,
// });
const logout = () => {
  localStorage.removeItem("authenticated");
  window.location.href = '/login';
};
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      logout()
    }

    return Promise.reject(error);
  }
);

export default api;