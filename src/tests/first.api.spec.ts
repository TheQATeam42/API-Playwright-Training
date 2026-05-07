import { expect } from "@playwright/test";
import baseTest from "../fixtures/apiFixtures";
import Timeouts from "../utils/timeouts.util";
import TestType from "../utils/testTypes.util";
import { Post } from "../models/post.model";

const apiTest = baseTest.extend({});

apiTest(
  `GET post #1 — status 200 and id equals 1 ${TestType.Smoke}`,
  async ({ postsClient }) => {
    const res = await postsClient.getPost(1);
    expect(res.status()).toBe(200);
    const body: Post = await res.json();
    expect(body.id).toBe(1);
  },
);

apiTest(
  `create a new post and check the response ${TestType.Regression}`,
  async ({ postsClient }) => {
    const newPost: Omit<Post, "id"> = {
      title: "foo",
      body: "bar",
      userId: 1,
    };
    const res = await postsClient.createPost(newPost);
    expect(res.status()).toBe(201);
    const body: Post = await res.json();
    expect(body.title).toBe("foo");
    expect(body.body).toBe("bar");
    expect(body.userId).toBe(1);
  },
);

apiTest(
  `update post #1 and check the response ${TestType.Regression}`,
  async ({ postsClient }) => {
    const updatedPost: Partial<Post> = {
      id: 1,
      title: "updated title",
      body: "updated body",
      userId: 1,
    };
    const res = await postsClient.updatePost(1, updatedPost);
    expect(res.status()).toBe(200);
    const body: Post = await res.json();
    expect(body.title).toBe("updated title");
    expect(body.body).toBe("updated body");
    expect(body.userId).toBe(1);
  },
);

apiTest(
  `delete post #1 and check the response ${TestType.Regression}`,
  async ({ postsClient }) => {
    const res = await postsClient.deletePost(1);
    expect([200, 204]).toContain(res.status());
    const body = await res.json();
    expect(body).toEqual({});
  },
);

apiTest(
  `boundary test ${TestType.Negative}`,
  async ({ postsClient }) => {
    const res = await postsClient.getPost(99999);
    const body = await res.json();
    expect(body).toEqual({});
    expect(res.status()).toBe(404);
  },
);

apiTest(
  `negative test ${TestType.Negative}`,
  async ({ postsClient }) => {
    // Empty body — API should still return 201 (mock API accepts anything)
    const emptyRes = await postsClient.createPost({} as Omit<Post, "id">);
    expect(emptyRes.status()).toBe(201);

    // Invalid field values — API should still return 201
    const invalidData = { title: "", body: "", id: "abc!@#", userId: 1 };
    const invalidRes = await postsClient.createPost(invalidData as Omit<Post, "id">);
    expect(invalidRes.status()).toBe(201);
  },
);

apiTest(
  `get all posts and check the response ${TestType.Regression}`,
  async ({ postsClient }) => {
    const startTime = performance.now();
    const res = await postsClient.getAllPosts();
    expect(res.status()).toBe(200);  
    const body: Post[] = await res.json();
    expect(body.length).toBe(100);
    const duration = performance.now() - startTime;
    console.log(`Response time: ${duration} ms`);
    expect(duration).toBeLessThan(Timeouts.TESTS_PROJECT_TIMEOUT);
  },
);

apiTest(
  `do a 10 get requests and check the response ${TestType.Secondary}`,
  async ({ postsClient }) => {
    const startTime = performance.now();
    const requests = Array.from({ length: 10 }, () => postsClient.getAllPosts());
    const responses = await Promise.all(requests);
    for (const res of responses) {
      expect(res.status()).toBe(200);
    }
    const duration = performance.now() - startTime;
    console.log(`Response time: ${duration} ms`);
    expect(duration).toBeLessThan(Timeouts.TESTS_PROJECT_TIMEOUT);
  },
);
