"use client"

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import CalendarList from '@/app/(DashboardLayout)/components/apps/planif/CanlendarList';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Planification',
  },
];
const Clients = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Calendar" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <CalendarList/>
        
        
      </Box>
    </PageContainer>
  );
};

export default Clients;
