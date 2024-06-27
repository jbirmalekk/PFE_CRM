'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import AddClient from'@/app/(DashboardLayout)/components/apps/clientprofile/clients/AddClient'

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Client',
  },
];

const Addclient = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Add Client" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <AddClient />
        
        
      </Box>
    </PageContainer>
  );
};

export default Addclient;
