import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Link from "next/link";
import { useState } from 'react';
import axios from 'axios';
import React, { SyntheticEvent } from 'react';
import { useRouter } from 'next/navigation'
import CustomTextField from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomFormLabel";

export default function AuthForgotPassword(){
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    console.log('Submitting form with the following data:', {
      email,
      message
    });
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/forgotpassword`, { email });
      setMessage(response.data.message);
      console.log('response', response.status);
      const { data } = response;
      console.log('data.status', data.status)
      if (response.status === 201) {
        router.push('/auth/reset-password');
      }
    } catch (error) {
      setMessage('Error occurred while resetting password. Please try again.');
    }
  }
 return (
  <>
    <Stack mt={4} spacing={2}>
      <CustomFormLabel htmlFor="reset-email">Email Adddress</CustomFormLabel>
      <CustomTextField 
        id="reset-email" 
        variant="outlined" 
        fullWidth 
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
      />

      <Button
        color="primary"
        variant="contained"
        size="large"
        fullWidth
        style={{backgroundColor: 'green'}}
        onClick={handleSubmit}
        
      >
        Reset Password
      </Button>
      <Button
        color="primary"
        size="large"
        variant="contained"
        style={{backgroundColor: 'green'}}
        fullWidth
        component={Link}
        href="/auth/reset-password"
      >
       Reset
      </Button>
      {message && <p>{message}</p>}
    </Stack>
  </>
)};
