'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import AddPermission from'@/app/(DashboardLayout)/components/apps/userprofile2/permissions/AddPermission'

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Permission',
  },
];

const Addpermission = () => {
  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Add Permission" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        
        <AddPermission />
        
        
      </Box>
    </PageContainer>
  );
};

export default Addpermission;
