'use client'

import UpdatePlan from '@/app/(DashboardLayout)/components/apps/planif/UpdatePlan';
import { useRouter } from 'next/navigation';
import React,{useEffect} from 'react';



const PlanUpdate = ({ params }: { params: { id: string } }) => {
  // const router = useRouter()
  // const { id } = router.query || {};

useEffect(() => {
  console.log('id', params.id)
}, [params])

  return (
    <>
      <UpdatePlan id={params.id}/>
    </>
        
     
  );
};

export default PlanUpdate
