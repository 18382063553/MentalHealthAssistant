import { get, post, put, del } from "@/utils/request";


export function loginRegister(data) {
  return post("/user/add", data);
}