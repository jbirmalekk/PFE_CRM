"use client"

import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import GroupList from '@/app/(DashboardLayout)/components/apps/userprofile2/groups/GroupList';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Groups',
  },
];
const Permissions = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Groups  List" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <GroupList />
        
        
      </Box>
    </PageContainer>
  );
};

export default Permissions;
