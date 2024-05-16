"use client"

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import PermissionsList from '@/app/(DashboardLayout)/components/apps/userprofile2/permissions/PermissionsList';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Permissions',
  },
];
const Permissions = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Permissions  List" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <PermissionsList />
        
        
      </Box>
    </PageContainer>
  );
};

export default Permissions;
