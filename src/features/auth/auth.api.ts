import http from "../../api/http";
import type { LoginRequest } from "./auth.types";


export const loginApi = (data: LoginRequest) => {
  return http.post("/Auth/login", data);
};
