'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import AddUser from'@/app/(DashboardLayout)/components/apps/userprofile2/teams/AddUser'

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add User',
  },
];

const Adduser = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Add User" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <AddUser />
        
        
      </Box>
    </PageContainer>
  );
};

export default Adduser;
