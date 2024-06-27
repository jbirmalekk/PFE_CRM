'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import AddGroup from'@/app/(DashboardLayout)/components/apps/userprofile2/groups/AddGroup'

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Group',
  },
];

const Addgroup = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Add Group" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <AddGroup />
        
        
      </Box>
    </PageContainer>
  );
};

export default Addgroup;
