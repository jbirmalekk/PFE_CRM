'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import UserTableList from '@/app/(DashboardLayout)/components/apps/userprofile2/teams/UserTableList';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Users',
  },
];

const SearchTable = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Users  List" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <UserTableList />
        
        
      </Box>
    </PageContainer>
  );
};

export default SearchTable;
