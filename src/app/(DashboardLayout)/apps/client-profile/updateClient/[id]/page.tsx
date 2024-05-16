'use client'
import Link from 'next/link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Breadcrumb from '@/app/(DashboardLayout)/layout/shared/breadcrumb/Breadcrumb';
import PageContainer from '@/app/(DashboardLayout)/components/container/PageContainer';
import UpdateClient from '@/app/(DashboardLayout)/components/apps/clientprofile/clients/UpdateClient';
import { useRouter } from 'next/navigation';
import React,{useEffect} from 'react';
const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Client',
  },
];
const x = 5




const ClientUpdate = ({ params }: { params: { id: string } }) => {
  // const router = useRouter()
  // const { id } = router.query || {};

useEffect(() => {
  console.log('id', params.id)
}, [params])

  return (
    <PageContainer title="Search Table" description="this is Search Table">
      {/* breadcrumb */}
      <Breadcrumb title="Update Client" items={BCrumb} />
      {/* end breadcrumb */}
      <Box>
        <UpdateClient id={params.id}/>
      </Box>
    </PageContainer>
  );
};

export default ClientUpdate
