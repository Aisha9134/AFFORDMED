'use client';
import { Card, CardActionArea, Box, Typography, Chip, Tooltip } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import AssessmentIcon from '@mui/icons-material/Assessment';
import EventIcon from '@mui/icons-material/Event';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { Notification, relativeTime } from '@/lib/notifications';

interface Props {
  notification: Notification;
  isNew: boolean;
  rank?: number;
  onView: (id: string) => void;
}

const TYPE_CONFIG = {
  Placement: {
    icon: <BusinessIcon sx={{ fontSize: 18 }} />,
    color: '#7c6af7',
    bg: 'rgba(124,106,247,0.12)',
    label: 'Placement',
  },
  Result: {
    icon: <AssessmentIcon sx={{ fontSize: 18 }} />,
    color: '#22c7a0',
    bg: 'rgba(34,199,160,0.12)',
    label: 'Result',
  },
  Event: {
    icon: <EventIcon sx={{ fontSize: 18 }} />,
    color: '#f5a623',
    bg: 'rgba(245,166,35,0.12)',
    label: 'Event',
  },
};

export default function NotificationCard({ notification, isNew, rank, onView }: Props) {
  const cfg = TYPE_CONFIG[notification.Type] ?? TYPE_CONFIG.Event;

  return (
    <Card
      elevation={0}
      sx={{
        mb: '8px',
        border: '1px solid #2a3050',
        borderLeft: `3px solid ${isNew ? cfg.color : 'transparent'}`,
        opacity: isNew ? 1 : 0.55,
        transition: 'all 0.15s ease',
        background: '#10141f',
        '&:hover': {
          opacity: 1,
          borderLeftColor: cfg.color,
          background: '#161c2e',
          border: '1px solid #3a4266',
          borderLeft: `3px solid ${cfg.color}`,
        },
      }}
    >
      <CardActionArea
        onClick={() => onView(notification.ID)}
        sx={{ p: '14px 16px', '&:hover': { background: 'transparent' } }}
      >
        <Box display="flex" alignItems="flex-start" gap="12px">

          {/* Type icon badge */}
          <Box sx={{
            width: 38, height: 38, borderRadius: '8px',
            background: cfg.bg, color: cfg.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            {cfg.icon}
          </Box>

          {/* Main text */}
          <Box flex={1} minWidth={0}>
            <Chip
              label={cfg.label}
              size="small"
              sx={{
                height: 18, fontSize: 10, fontWeight: 700,
                letterSpacing: '0.06em', mb: '4px',
                background: cfg.bg, color: cfg.color,
                border: 'none', borderRadius: '4px',
              }}
            />
            <Typography
              variant="body2"
              noWrap
              sx={{
                fontWeight: isNew ? 500 : 400,
                color: isNew ? 'text.primary' : 'text.secondary',
                fontSize: 14, mb: '3px',
              }}
            >
              {notification.Message}
            </Typography>
            <Typography sx={{ fontSize: 11, color: '#4a5578', fontFamily: 'monospace' }}>
              {relativeTime(notification.Timestamp)}
              &nbsp;·&nbsp;
              {new Date(notification.Timestamp).toLocaleString()}
            </Typography>
          </Box>

          {/* Right side */}
          <Box display="flex" flexDirection="column" alignItems="center" flexShrink={0} pt="2px">
            {rank != null ? (
              <Tooltip title="Priority rank" placement="left">
                <Box textAlign="center">
                  <Typography sx={{ fontSize: 22, fontWeight: 700, color: '#7c6af7', lineHeight: 1 }}>
                    #{rank}
                  </Typography>
                  <Typography sx={{ fontSize: 10, color: '#4a5578' }}>priority</Typography>
                </Box>
              </Tooltip>
            ) : isNew ? (
              <FiberManualRecordIcon sx={{ fontSize: 9, color: '#22c7a0' }} />
            ) : null}
          </Box>

        </Box>
      </CardActionArea>
    </Card>
  );
}
