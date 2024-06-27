import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import CustomTextField from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomFormLabel";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Grid } from '@mui/material';
import axios from 'axios';
import {SyntheticEvent } from 'react';
export default function AuthResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [token, setToken] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    console.log('Submitting form with the following data:', {
      password,
      confirmPassword,
      message
    });
    try {
      const body = JSON.stringify({
        password,
        confirmPassword,
        token
      })
      const headers = { 'Content-Type': 'application/json' }
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/resetpasswordconfirm`, body, {
        headers: headers,
      });
      setMessage(response.data.status);
      console.log('response', response.status)
      if (response.status === 201) {
        router.push('/auth/login');
      }
    } catch (error) {
      setMessage('Error occurred while resetting password. Please try again.');
    }
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} >
          <CustomFormLabel htmlFor="reset-token">Code </CustomFormLabel>
          <CustomTextField
            id="reset-token"
            type="password"
            variant="outlined"
            fullWidth
            value={token}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setToken(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} >
        <CustomFormLabel htmlFor="reset-password">New Password</CustomFormLabel>
          <CustomTextField
            id="reset-password"
            type="password"
            variant="outlined"
            fullWidth
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} >
        <CustomFormLabel htmlFor="reset-confirm-password">Confirm New Password</CustomFormLabel>
          <CustomTextField
            id="reset-confirm-password"
            type="password"
            variant="outlined"
            fullWidth
            value={confirmPassword}
            onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setConfirmPassword(e.target.value)}
          />
        </Grid>
       
        <Grid item xs={12} >

        <Button
            color="primary"
            variant="contained"
            size="large"
            style={{ backgroundColor: 'green' }}
            fullWidth
            onClick={handleSubmit}
          >
            Change Password
          </Button>

          {message && <p>{message}</p>}
        </Grid>
         
        
      </Grid>
    </>
  );
}
