'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import AddModule from'@/app/(DashboardLayout)/components/apps/userprofile2/modules/AddModule'

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Module',
  },
];

const Addmodule = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Add Module" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <AddModule />
        
        
      </Box>
    </PageContainer>
  );
};

export default Addmodule;
