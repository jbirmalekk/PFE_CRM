"use client"

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ClientList from '@/app/(DashboardLayout)/components/apps/clientprofile/clients/ClientList';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Clients',
  },
];
const Clients = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Clients  List" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <ClientList />
        
        
      </Box>
    </PageContainer>
  );
};

export default Clients;
