import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import { readSession } from '../../config/auth';

const DRAWER_WIDTH = 264;
const MINI_DRAWER_WIDTH = 76;

// Protected navigation belongs to the protected layout because it is part of
// the protected application's presentation, not authentication state.
const menuItems = [
  { text: 'Home', icon: DashboardOutlinedIcon, link: '/superadmin-home', roles: [1], badge: 0 },
  { text: 'Home', icon: DashboardOutlinedIcon, link: '/admin-home', roles: [2], badge: 0 },
  { text: 'Home', icon: DashboardOutlinedIcon, link: '/web-user-home', roles: [3], badge: 0 },
  { text: 'Event Management', icon: EventNoteOutlinedIcon, link: '/superadmin-home-event-management', roles: [1], badge: 0 },
  { text: 'Event Management', icon: EventNoteOutlinedIcon, link: '/admin-home-event-management', roles: [2], badge: 0 },
  { text: 'Event Management', icon: EventNoteOutlinedIcon, link: '/web-user-home-event-management', roles: [3], badge: 0 },
  { text: 'User Management', icon: ManageAccountsOutlinedIcon, link: '/superadmin-user-management', roles: [1], badge: 0 },
];

const roleLabels = {
  1: 'Super Admin',
  2: 'Admin',
  3: 'Web User',
};

export default function ProtectedLayout() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const { user } = readSession();
  const roleId = Number(user?.role);
  const roleLabel = roleLabels[roleId] || `Role ${user?.role}`;
  const visibleItems = menuItems.filter((item) => item.roles.includes(roleId));
  const initials = `${user?.f_name?.[0] || ''}${user?.l_name?.[0] || ''}`.toUpperCase();

  const logout = () => {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('authUser');
    navigate('/login', { replace: true });
  };

  const drawerContent = (compact = false) => (
    <Box sx={{ height: '100%', bgcolor: '#102a43', color: '#fff' }}>
      <Box sx={{ px: compact ? 1 : 2.5, py: 3, textAlign: compact ? 'center' : 'left' }}>
        <Typography sx={{ fontWeight: 900, letterSpacing: '0.08em', fontSize: compact ? '0.9rem' : '1.05rem' }}>{compact ? 'SC' : 'SCERT CMS'}</Typography>
        {!compact && <Typography sx={{ mt: 0.5, color: 'rgba(255,255,255,0.62)', fontSize: '0.78rem' }}>Management portal</Typography>}
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)' }} />
      <List sx={{ px: compact ? 1 : 1.25, py: 2 }}>
        {visibleItems.map((item) => {
          const Icon = item.icon;
          return (
            <ListItem key={item.link} disablePadding sx={{ mb: 0.75 }}>
              <Tooltip title={compact ? item.text : ''} placement="right">
                <ListItemButton
                  component={NavLink}
                  to={item.link}
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    borderRadius: 2,
                    px: compact ? 1.5 : 2,
                    justifyContent: compact ? 'center' : 'flex-start',
                    color: 'rgba(255,255,255,0.72)',
                    '& .MuiListItemIcon-root': { color: 'inherit', minWidth: compact ? 0 : 42, mr: compact ? 0 : 0 },
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.09)', color: '#fff' },
                    '&.active': { bgcolor: '#1976a8', color: '#fff', boxShadow: '0 8px 18px rgba(0,0,0,0.16)' },
                  }}
                >
                  <ListItemIcon><Icon /></ListItemIcon>
                  {!compact && <ListItemText
                    primary={item.badge > 0 ? <Badge color="secondary" badgeContent={item.badge} sx={{ '& .MuiBadge-badge': { right: -18, top: 7 } }}>{item.text}</Badge> : item.text}
                    slotProps={{ primary: { sx: { fontWeight: 700, fontSize: '0.92rem' } } }}
                  />}
                </ListItemButton>
              </Tooltip>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: '#f4f7fb' }}>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, border: 0 } }}
      >
        {drawerContent(false)}
      </Drawer>
      <Drawer
        variant="permanent"
        open={drawerOpen}
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerOpen ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerOpen ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
            border: 0,
            overflowX: 'hidden',
            transition: (theme) => theme.transitions.create('width', { easing: theme.transitions.easing.sharp, duration: theme.transitions.duration.standard }),
          },
        }}
      >
        {drawerContent(!drawerOpen)}
      </Drawer>

      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        <Box component="header" sx={{ position: 'sticky', top: 0, zIndex: 1000, bgcolor: '#fff', borderBottom: '1px solid', borderColor: 'divider', boxShadow: '0 4px 16px rgba(16,42,67,0.06)' }}>
          <Toolbar sx={{ minHeight: { xs: 68, md: 78 }, gap: 1.5, px: { xs: 2, md: 4 } }}>
            <IconButton onClick={() => setMobileOpen(true)} sx={{ display: { xs: 'inline-flex', md: 'none' } }} aria-label="Open navigation">
              <MenuRoundedIcon />
            </IconButton>
            <IconButton onClick={() => setDrawerOpen((open) => !open)} sx={{ display: { xs: 'none', md: 'inline-flex' } }} aria-label={drawerOpen ? 'Collapse navigation' : 'Expand navigation'}>
              <MenuRoundedIcon />
            </IconButton>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 900, color: '#102a43', fontSize: { xs: '1rem', md: '1.15rem' } }}>Event &amp; Advertisement Management</Typography>
              <Typography variant="caption" color="text.secondary">{roleLabel}</Typography>
            </Box>
            <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontSize: '0.78rem', fontWeight: 800 }}>{initials || 'SC'}</Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
              <Typography sx={{ fontSize: '0.86rem', fontWeight: 800 }}>{user?.f_name} {user?.l_name}</Typography>
              <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
            </Box>
            <Chip icon={<AdminPanelSettingsOutlinedIcon />} label={roleLabel} size="small" sx={{ display: { xs: 'none', md: 'flex' }, fontWeight: 700 }} />
            <IconButton onClick={logout} color="primary" aria-label="Logout"><LogoutOutlinedIcon /></IconButton>
          </Toolbar>
        </Box>
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Outlet context={{ user }} />
        </Box>
      </Box>
    </Box>
  );
}
