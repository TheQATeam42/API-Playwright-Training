import { APIRequestContext } from "@playwright/test";
import { BaseApiClient } from "./baseApiClient";
import { EnvironmentConfig } from "../utils/parseEnv.util";
import { Post } from "../models/post.model";
import Timeouts from "../utils/timeouts.util";


export class PostsApiClient extends BaseApiClient {
  constructor(request: APIRequestContext) {
    super(request, EnvironmentConfig.url);
  }


  getPost(id: number) {
    return this.get(`/posts/${id}`, { timeout: Timeouts.TESTS_PROJECT_TIMEOUT });
  }

  getAllPosts() {
    return this.get("/posts", { timeout: Timeouts.TESTS_PROJECT_TIMEOUT });
  }
  createPost(data: Omit<Post, "id">) {
    return this.post("/posts", { data, timeout: Timeouts.TESTS_PROJECT_TIMEOUT });
  }

  updatePost(id: number, data: Partial<Post>) {
    return this.patch(`/posts/${id}`, { data, timeout: Timeouts.TESTS_PROJECT_TIMEOUT });
  }


  deletePost(id: number) {
    return this.delete(`/posts/${id}`, { timeout: Timeouts.TESTS_PROJECT_TIMEOUT });
  }
}
