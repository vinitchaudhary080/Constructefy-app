export type NotificationStatus = 'safety' | 'progress' | 'alert' | 'task' | 'briefing';

export type NotificationItem = {
  id: string;
  avatarUri: string;
  isUnread?: boolean;
  message: string;
  status: NotificationStatus;
  timestamp: string;
};

export type NotificationSection = {
  title: string;
  data: NotificationItem[];
};
