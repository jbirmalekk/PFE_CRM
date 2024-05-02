'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import UpdateUser from '@/app/(DashboardLayout)/components/apps/userprofile2/teams/UpdateUser';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'User',
  },
];

const SearchTable = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Update User" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        <UpdateUser />
      
        
      </Box>
    </PageContainer>
  );
};

export default SearchTable;
