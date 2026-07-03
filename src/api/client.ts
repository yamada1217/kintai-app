import axios from "axios";
import { API_BASE_URL } from "@/config/api";

const client = axios.create({
  baseURL: API_BASE_URL,
});

// TODO: 必要に応じてリクエスト/レスポンスの interceptor を追加する

export default client;
