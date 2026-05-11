'use client';
import { ReactNode } from 'react';
import {
  AppBar, Toolbar, Typography, Box, Tabs, Tab,
  Badge, Container,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import StarIcon from '@mui/icons-material/Star';
import { useRouter } from 'next/navigation';

interface Props {
  children: ReactNode;
  tab: 'all' | 'priority';
  unreadCount: number;
}

export default function AppShell({ children, tab, unreadCount }: Props) {
  const router = useRouter();

  return (
    <Box sx={{ minHeight: '100vh', background: '#0a0d14' }}>
      {/* Top bar */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ background: '#10141f', borderBottom: '1px solid #2a3050', zIndex: 100 }}
      >
        <Toolbar sx={{ minHeight: '56px !important', px: { xs: 2, sm: 3 } }}>
          {/* Logo */}
          <Box display="flex" alignItems="center" gap={1}>
            <Box
              sx={{
                width: 28, height: 28, borderRadius: '6px',
                background: 'linear-gradient(135deg, #7c6af7, #22c7a0)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <NotificationsIcon sx={{ fontSize: 16, color: '#fff' }} />
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: 14, letterSpacing: '0.02em', color: 'text.primary' }}>
              Afford<Box component="span" sx={{ color: '#7c6af7' }}>Med</Box>
              <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400, fontSize: 12 }}>
                &nbsp;/ Campus Notifications
              </Box>
            </Typography>
          </Box>

          <Box flex={1} />

          {/* Bell */}
          <Badge
            badgeContent={unreadCount}
            sx={{
              '& .MuiBadge-badge': {
                background: '#f5a623', color: '#fff',
                fontSize: 10, fontWeight: 700, minWidth: 18, height: 18,
              },
            }}
          >
            <NotificationsIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
          </Badge>
        </Toolbar>

        {/* Nav tabs */}
        <Tabs
          value={tab}
          onChange={(_, v) => router.push(v === 'all' ? '/' : '/priority')}
          sx={{
            minHeight: 44,
            px: { xs: 1, sm: 2 },
            borderBottom: '1px solid #2a3050',
            '& .MuiTab-root': {
              minHeight: 44, fontSize: 13, fontWeight: 500, py: 0,
              color: '#8892b0',
              '&.Mui-selected': { color: '#e8eaf6' },
            },
            '& .MuiTabs-indicator': { background: '#7c6af7', height: 2 },
          }}
        >
          <Tab
            value="all"
            label={
              <Box display="flex" alignItems="center" gap={0.75}>
                <NotificationsIcon sx={{ fontSize: 15 }} />
                All Notifications
                {unreadCount > 0 && (
                  <Box sx={{
                    background: '#7c6af7', color: '#fff', fontSize: 10,
                    fontWeight: 700, borderRadius: '10px', px: '6px', lineHeight: '18px',
                  }}>
                    {unreadCount}
                  </Box>
                )}
              </Box>
            }
          />
          <Tab
            value="priority"
            label={
              <Box display="flex" alignItems="center" gap={0.75}>
                <StarIcon sx={{ fontSize: 15 }} />
                Priority Inbox
              </Box>
            }
          />
        </Tabs>
      </AppBar>

      <Container maxWidth="md" disableGutters>
        {children}
      </Container>
    </Box>
  );
}
