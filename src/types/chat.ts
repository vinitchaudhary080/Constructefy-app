export type ChatStatusType = 'media' | 'message' | 'voice' | 'video';

export type ChatMessageType = 'audio' | 'text' | 'image';

export type ChatItem = {
  id: string;
  avatarUri: string;
  role?: string;
  isPinned?: boolean;
  isRead?: boolean;
  name: string;
  preview: string;
  statusLabel: string;
  statusType: ChatStatusType;
  time: string;
  unreadCount?: number;
};

export type ChatDetailMessage = {
  id: string;
  audioBars?: number[];
  audioDurationLabel?: string;
  imageReaction?: string;
  imageUri?: string;
  isOwn?: boolean;
  text?: string;
  time: string;
  type: ChatMessageType;
};

export type ChatDetailThread = {
  dayLabel: string;
  messages: ChatDetailMessage[];
};
