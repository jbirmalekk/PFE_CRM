'use client'

import UpdatePlan from '@/app/(DashboardLayout)/components/apps/planif/UpdatePlan';
import { useRouter } from 'next/navigation';
import React,{useEffect} from 'react';



const ClientUpdate = () => {
    // { params }: { params: { id: string } }

// useEffect(() => {
//   console.log('id', params.id)
// }, [params])

  return (
    // <PageContainer title="Search Table" description="this is Search Table">
    //   {/* breadcrumb */}
    //   <Breadcrumb title="Update Event" items={BCrumb} />
    //   {/* end breadcrumb */}
    //   <Box>
    //     <UpdatePlan id={params.id}/>
    //   </Box>
    // </PageContainer>
    <UpdatePlan/>
  );
};

export default ClientUpdate
