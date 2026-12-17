export type ChatMessage = {
  id: string;
  text: string;
  createdAt: string;
  author: {
    id: string;
    name: string | null;
    email: string;
  };
};
