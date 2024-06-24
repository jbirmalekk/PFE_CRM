"use client"

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import EventList from '@/app/(DashboardLayout)/components/apps/events/EventList';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Events',
  },
];
const Clients = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Events  List" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <EventList />
        
        
      </Box>
    </PageContainer>
  );
};

export default Clients;
