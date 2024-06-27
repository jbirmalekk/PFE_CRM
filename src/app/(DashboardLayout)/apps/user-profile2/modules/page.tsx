"use client"

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import ModuleList from '@/app/(DashboardLayout)/components/apps/userprofile2/modules/ModuleList';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Module',
  },
];
const Permissions = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Module  List" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <ModuleList />
        
        
      </Box>
    </PageContainer>
  );
};

export default Permissions;
