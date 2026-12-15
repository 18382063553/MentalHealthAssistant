import axios from "axios";
import { ElMessage } from "element-plus";
import router from "@/router";

// ============================================================
// axios 通用封装
// - 统一 baseURL（从环境变量读）
// - 请求拦截：自动注入 token
// - 响应拦截：统一拆包 { code, data, message }，统一错误提示
// - 暴露 get / post / put / del 便捷方法
// ============================================================

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  timeout: 15000,
});

// ---------- 请求拦截器 ----------
service.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      // config.headers.Authorization = `Bearer ${token}` // Bearer 方式
      config.headers["token"] = token; // 自定义方式
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ---------- 响应拦截器 ----------
service.interceptors.response.use(
  (response) => {
    const { data, config } = response;
    // 1) 后端约定的统一结构：{ code, data, message }
    if (data.code == 200) {
      return data.data;
    } else if (data.code == "-1") {
      ElMessage.error("登录已过期，请重新登录");
      localStorage.removeItem("token");
      localStorage.removeItem("userInfo");
      // 如已装 vue-router，可在此跳转登录页面
      router.push({ name: "Login" });
    } else {
      return Promise.reject(new Error(data.message || "Error"));
    }
    // 2) 非标准结构（比如直接返回纯数据 / Blob 文件流）原样返回
    // return res;
  },
  (error) => {
    let message = error.message;
    if (error.response) {
      const status = error.response.status;
      switch (status) {
        case 400:
          message = "请求参数错误";
          break;
        case 401:
          message = "未登录或登录已过期";
          break;
        case 403:
          message = "没有权限访问";
          break;
        case 404:
          message = "请求地址不存在";
          break;
        case 500:
          message = "服务器内部错误";
          break;
        case 502:
          message = "网关错误";
          break;
        case 503:
          message = "服务不可用";
          break;
        default:
          message = `请求失败 (${status})`;
      }
      if (status === 401) localStorage.removeItem("token");
      if (status === 403) {
        localStorage.removeItem("userInfo");
        router.push({ name: "Login" }); // 如已装 vue-router，可在此跳转登录页面
      }
    } else if (error.code === "ECONNABORTED") {
      message = "请求超时，请稍后重试";
    } else if (error.message.includes("Network")) {
      message = "网络异常，请检查网络连接";
    }
    ElMessage.error(message);
    return Promise.reject(error);
  },
);

// ---------- 便捷方法 ----------
export const get = (url, params, config = {}) =>
  service.get(url, { params, ...config });

export const post = (url, data, config = {}) => service.post(url, data, config);

export const put = (url, data, config = {}) => service.put(url, data, config);

export const del = (url, params, config = {}) =>
  service.delete(url, { params, ...config });

export default service;
