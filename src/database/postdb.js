const posts = [
  {
    id: 1,
    title: "ChatGPT",
    description:
      "The world's most popular AI assistant by OpenAI. Versatile for writing, coding, reasoning, and creative tasks.",
    price: 20,
  },
  {
    id: 2,
    title: "Claud",
    description:
      "Anthropic's thoughtful and safe AI model. Best for long-context writing, analysis, and coding",
    price: 20,
  },
  {
    id: 3,
    title: "OpenClaw",
    description:
      "The world's most popular AI assistant by OpenAI. Versatile for writing, coding, reasoning, and creative tasks.",
    price: 20,
  },
  {
    id: 4,
    title: "DeepSeek",
    description:
      "AI-powered search engine with real-time web access. Delivers accurate answers with sources.",
    price: 0,
  },
];

export const addPost = (newPost) => {
  newPost.id = posts.length + 1;
  posts.push(newPost);
};
export const getPosts = () => {
  return posts;
};
