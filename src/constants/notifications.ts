import type { NotificationSection, NotificationStatus } from '@/types/notification';

const avatarUri =
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80';

const buildNotification = (
  id: string,
  status: NotificationStatus,
  message: string,
  timestamp: string,
  isUnread = false,
) => ({
  avatarUri,
  id,
  isUnread,
  message,
  status,
  timestamp,
});

export const NOTIFICATION_SECTIONS: NotificationSection[] = [
  {
    title: 'New',
    data: [
      buildNotification(
        'notification-1',
        'safety',
        'Safety helmet not detected at Level 04 – Facade. Immediate correction advised.',
        '3 mins ago',
        true,
      ),
      buildNotification(
        'notification-2',
        'progress',
        'Drywall installation completed on Level 03 – East Wing.',
        '5 mins ago',
        true,
      ),
    ],
  },
  {
    title: 'Today',
    data: [
      buildNotification(
        'notification-3',
        'alert',
        'Vibration levels exceeded on Tower Crane 02. Monitoring mode activated.',
        '10 mins ago',
      ),
    ],
  },
  {
    title: 'Last Week',
    data: [
      buildNotification(
        'notification-4',
        'task',
        'New task assigned: Electrical trunking. Area: Podium Slab.',
        '25 Jan · 1:25 PM',
      ),
    ],
  },
  {
    title: 'This Month',
    data: [
      buildNotification(
        'notification-5',
        'briefing',
        'Morning briefing scheduled at 09:30 AM. All crews to attend.',
        '28 Jan · 10:20 AM',
      ),
      buildNotification(
        'notification-6',
        'progress',
        'Facade anchoring in progress on Level 04 – Facade. 60% completed.',
        '24 Jan · 10:20 AM',
      ),
    ],
  },
];
