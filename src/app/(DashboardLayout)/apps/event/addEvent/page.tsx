'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import AddEvent from'@/app/(DashboardLayout)/components/apps/events/AddEvent';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Event',
  },
];

const Addclient = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Add Event" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <AddEvent />
        
        
      </Box>
    </PageContainer>
  );
};

export default Addclient;
