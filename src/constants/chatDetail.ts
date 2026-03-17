import type { ChatDetailThread } from '@/types/chat';

const incomingAudioBars = [4, 7, 10, 13, 9, 12, 11, 8, 6, 9, 13, 11, 7, 10, 8, 6, 5, 7];
const outgoingAudioBars = [6, 9, 12, 14, 11, 13, 10, 8, 7, 9, 12, 13, 10, 11, 8, 6, 7, 9];

export const TISHA_CHAT_THREADS: ChatDetailThread[] = [
  {
    dayLabel: '',
    messages: [
      {
        audioBars: incomingAudioBars,
        audioDurationLabel: '1:09',
        id: 'tisha-audio-in',
        time: '11:45',
        type: 'audio',
      },
      {
        audioBars: outgoingAudioBars,
        audioDurationLabel: '1:09',
        id: 'tisha-audio-out',
        isOwn: true,
        time: '11:51',
        type: 'audio',
      },
    ],
  },
  {
    dayLabel: 'Today',
    messages: [
      {
        id: 'tisha-text-in',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        time: '11:45',
        type: 'text',
      },
      {
        id: 'tisha-text-out',
        isOwn: true,
        text: 'Lorem ipsum dolor sit amet',
        time: '11:51',
        type: 'text',
      },
      {
        id: 'tisha-image-in-1',
        imageReaction: 'heart',
        imageUri:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        time: '11:51',
        type: 'image',
      },
      {
        id: 'tisha-image-in-2',
        imageReaction: 'face',
        imageUri: 'https://picsum.photos/id/237/900/1200',
        time: '',
        type: 'image',
      },
    ],
  },
];
