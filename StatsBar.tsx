'use client';
import { Box, Paper, Typography } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import AssessmentIcon from '@mui/icons-material/Assessment';
import EventIcon from '@mui/icons-material/Event';
import InboxIcon from '@mui/icons-material/Inbox';
import { Notification } from '@/lib/notifications';

export default function StatsBar({ notifications }: { notifications: Notification[] }) {
  const stats = [
    {
      label: 'Placements',
      value: notifications.filter(n => n.Type === 'Placement').length,
      color: '#7c6af7', bg: 'rgba(124,106,247,0.12)',
      icon: <BusinessIcon sx={{ fontSize: 18 }} />,
    },
    {
      label: 'Results',
      value: notifications.filter(n => n.Type === 'Result').length,
      color: '#22c7a0', bg: 'rgba(34,199,160,0.12)',
      icon: <AssessmentIcon sx={{ fontSize: 18 }} />,
    },
    {
      label: 'Events',
      value: notifications.filter(n => n.Type === 'Event').length,
      color: '#f5a623', bg: 'rgba(245,166,35,0.12)',
      icon: <EventIcon sx={{ fontSize: 18 }} />,
    },
    {
      label: 'Total',
      value: notifications.length,
      color: '#8892b0', bg: 'rgba(136,146,176,0.1)',
      icon: <InboxIcon sx={{ fontSize: 18 }} />,
    },
  ];

  return (
    <Box
      display="grid"
      gridTemplateColumns="repeat(4, 1fr)"
      gap="8px"
      mb="16px"
      sx={{ '& @media (max-width:600px)': { gridTemplateColumns: 'repeat(2,1fr)' } }}
    >
      {stats.map(s => (
        <Paper
          key={s.label}
          elevation={0}
          sx={{ p: '12px 14px', background: '#161c2e', border: '1px solid #2a3050' }}
        >
          <Box display="flex" alignItems="center" gap={1} mb="6px" sx={{ color: s.color }}>
            {s.icon}
            <Typography sx={{ fontSize: 11, fontWeight: 600, color: s.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              {s.label}
            </Typography>
          </Box>
          <Typography sx={{ fontSize: 26, fontWeight: 700, color: s.color, lineHeight: 1 }}>
            {s.value}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
