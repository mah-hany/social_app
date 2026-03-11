export interface PostUser {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface Posts {
  body: string;
  bookmarked: boolean;
  commentsCount: number;
  createdAt: string;
  id: string;
  image: string | null;
  isShare: boolean;
  likes: string[];
  likesCount: number;
  privacy: "public" | "friends" | "only_me";
  sharedPost: string | null;
  sharesCount: number;
  topComment: Comment | null;
  user: PostUser;
  _id: string;
}

export interface CommentCreator {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface Comment {
  commentCreator: CommentCreator;
  content: string;
  createdAt: string;
  likes: string[];
  parentComment: string | null;
  post: string;
  repliesCount: number;
  _id: string;
}