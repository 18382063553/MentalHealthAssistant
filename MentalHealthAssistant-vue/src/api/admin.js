// api/knowledge.js
import { get, post, put, del } from "@/utils/request";

export function login(data) {
  return post("/user/login", data);
}

export function categoryTree() {
  return get("/knowledge/category/tree");
}

export function articlePage(params) {
  return get("/knowledge/article/page", params);
}

// 上传文件
export function uploadFile(file, businessInfo) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("businessType", "ARTICLE");
  formData.append("businessId", businessInfo.businessId);
  formData.append("businessField", "cover");
  return post("/file/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}

// 新增文章
export function saveArticle(data) {
  return post("/knowledge/article", data);
}
// 编辑文章
export function updateArticle(id, data) {
  return put(`/knowledge/article/${id}`, data);
}

// 获取文章详情
export function getArticleDetail(params) {
  return get(`/knowledge/article/${params.id}`);
}
// 删除文章
export function deleteArticle(id) {
  return del(`/knowledge/article/${id}`);
}

// 更新文章状态
export function changeArticleStatus(id, data) {
  return put(`/knowledge/article/${id}/status`, data);
}
// 质询会话查询
export function getSessionList(params) {
  return get("/psychological-chat/sessions", params);
}
// 获取会话详情
export function getSessionDetail(id) {
  return get(`/psychological-chat/sessions/${id}/messages`);
}

//获取情绪日志
export function getEmotionDiary(params) {
  return get("/emotion-diary/admin/page", params);
}

//删除情绪日志
export function deleteEmotionDiary(id) {
  return del(`/emotion-diary/admin/${id}`);
}

//获取综合数据分析
export function getAnalyticsOverviewData() {
  return get("/data-analytics/overview");
}

// 退出登录
export function logout(data) {
  return post("/user/logout", data);
}
