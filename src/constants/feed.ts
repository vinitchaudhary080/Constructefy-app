import type { ActivityFeedItem } from '@/types/activity';

const avatarUri =
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80';

export const ACTIVITY_FEED: ActivityFeedItem[] = [
  {
    id: 'activity-1',
    avatarUri,
    imageUri:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80',
    message: 'Drywall installation completed. Panels aligned within tolerance. No rework required.',
    meta: '22 Jan · 08:00 AM',
    subtitle: 'Crew Supervisor',
    title: 'Angel Michael',
  },
  {
    id: 'activity-2',
    avatarUri,
    imageUri:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80',
    message: 'Electrical conduit routing completed. Verified against approved drawings.',
    meta: '22 Jan · 08:00 AM',
    subtitle: '22 Jan · 08:25 AM',
    title: 'Electrician / Ajay Verma',
  },
  {
    id: 'activity-3',
    avatarUri,
    imageUri:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80',
    message:
      'Vibration levels exceeded safety threshold. Detected for 3 consecutive readings. Monitoring mode activated automatically.',
    meta: '22 Jan · 08:00 AM',
    subtitle: '22 Jan · 08:50 AM',
    title: 'System Sensor / Crane Monitor',
  },
  {
    id: 'activity-4',
    avatarUri,
    imageUri:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80',
    message:
      'Moisture spike detected near stairwell wall. Humidity levels rising for last 15 minutes. Immediate inspection recommended.',
    meta: '22 Jan · 08:00 AM',
    subtitle: '22 Jan · 09:15 AM',
    title: 'AI Vision System',
  },
];
