export interface NotificationActor {
  _id: string;
  name: string;
  photo: string;
}

export interface NotificationEntity {
  _id: string;
  body: string;
  image: string;
  user: string;
  commentsCount: number;
}

export interface NotificationRecipient {
  _id: string;
  name: string;
  photo: string;
}

export interface AppNotification {
  _id: string;
  actor: NotificationActor;      
  entity: NotificationEntity;
  entityId: string;
  entityType: string;
  isRead: boolean;
  recipient: NotificationRecipient;
  type: 'comment_post' | 'like_post' | 'follow' | 'share_post' | string;
  createdAt: string;
}