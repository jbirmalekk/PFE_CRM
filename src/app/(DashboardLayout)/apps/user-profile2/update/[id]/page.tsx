'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import UpdateUser from '@/app/(DashboardLayout)/components/apps/userprofile2/teams/UpdateUser';
import { useRouter } from 'next/navigation';
import React,{useEffect} from 'react';
const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'User',
  },
];
const x = 5




const UserUpdate = ({ params }: { params: { id: string } }) => {
  // const router = useRouter()
  // const { id } = router.query || {};

useEffect(() => {
  console.log('id', params.id)
}, [params])

  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Update User" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        <UpdateUser id={params.id}/>
      </Box>
    </PageContainer>
  );
};

export default UserUpdate
// function useEffect(arg0: () => () => void, arg1: any[]) {
//   throw new Error('Function not implemented.');
// }

