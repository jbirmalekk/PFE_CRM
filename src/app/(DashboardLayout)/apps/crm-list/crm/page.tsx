"use client"

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import CrmList from '@/app/(DashboardLayout)/components/apps/crms/CrmList';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'CRM',
  },
];
const Clients = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Crm  Kanban" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <CrmList/>
        
        
      </Box>
    </PageContainer>
  );
};

export default Clients;
