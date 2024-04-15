'use client'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from "next/link";
import CustomTextField from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomFormLabel";
import { Stack } from "@mui/system";
import { registerType } from "@/app/(DashboardLayout)/types/auth/auth";
import AuthSocialButtons from "./AuthSocialButtons";
import { useState } from 'react';
import { useRouter } from 'next/navigation'
import React, { SyntheticEvent } from 'react';
import axios from 'axios'
import { Grid } from "@mui/material";
const AuthRegister = ({ title, subtitle, subtext }: registerType) => {
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [firstnameError, setFirstnameError] = useState(false);
  const [lastnameError, setLastnameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [passwordConfirmError, setPasswordConfirmError] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();

    console.log('Submitting form with the following data:', {
      firstname,
      lastname,
      email,
      password,
      passwordConfirm,
      message
    });
    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }
    try {
      // Send a POST request to your server with the user's data
      const body = JSON.stringify({
        firstname,
        lastname,
        email,
        password,
        passwordConfirm,
      })
      const headers = { 'Content-Type': 'application/json' }
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/signup`, body, {
        headers: headers,
      });
      console.log('response', response.status)
      if (response.status ===201) {
      //   // Redirect the user to the login page after successful registration
        router.push('/auth/auth2/login');
      } else {
        const { data } = response;
        if (data.error === 'validation_error') {
          const { errors } = data;
          // Reset error states before updating them
          setFirstnameError(false);
          setLastnameError(false);
          setEmailError(false);
          setPasswordError(false);
          setPasswordConfirmError(false);
          if (errors.firstname) {
            setFirstnameError(true);
          }
          if (errors.lastname) {
            setLastnameError(true);
          }
          if (errors.email) {
            setEmailError(true);
          }
          if (errors.password) {
            setPasswordError(true);
          }
          if (errors.passwordConfirm) {
            setPasswordConfirmError(true);
          }
        } else {
          console.error('Error during registration:', data.error);
        }
      }
    } catch (error) {
      console.error('Error during registration:', error);
    }
  };


  const validateForm = () => {
    let valid = true;

    // First name validation
    if (firstname.trim().length < 3) {
      console.log('firstname must contain at least 3 characters')
      setFirstnameError(true);
      valid = false;
    } else {
      setFirstnameError(false);
    }

    // Last name validation
    if (lastname.trim().length < 3) {
      console.log('lastname must contain at least 3 characters')
      setLastnameError(true);
      valid = false;
    } else {
      setLastnameError(false);
    }

    // Email validation
    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      console.log('Invalid email address')
      setEmailError(true);
      valid = false;
    } else {
      setEmailError(false);
    }

    // Password validation
    if (password.trim().length < 6) {
      console.log('Password validation failed: Must be at least 6 characters');
      setPasswordError(true);
      valid = false;
    } else {
      setPasswordError(false);
    }

    // Password confirmation validation
    if (password !== passwordConfirm) {
      console.log('Password confirmation validation failed: Passwords do not match');
      setPasswordConfirmError(true);
      valid = false;
    } else {
      setPasswordConfirmError(false);
    }

    return valid;
  };

  return (
    <Stack mt={1} spacing={1}>
      {title && (
        <Typography fontWeight="700" variant="h3" mb={1}>
          {title}
        </Typography>
      )}

      {subtext}
      <AuthSocialButtons title="Sign up with" />

      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <CustomFormLabel htmlFor="firstname">First Name</CustomFormLabel>
            <CustomTextField
              error={firstnameError}
              id="firstname"
              variant="outlined"
              fullWidth
              helperText={firstnameError ? 'First name must contain at least 3 characters' : ''}
              value={firstname}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFirstname(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomFormLabel htmlFor="lastname">Last Name</CustomFormLabel>
            <CustomTextField
              error={lastnameError}
              id="lastname"
              variant="outlined"
              fullWidth
              helperText={lastnameError ? 'Last name must contain at least 3 characters' : ''}
              value={lastname}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastname(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} >
            <CustomFormLabel htmlFor="email">Email Address</CustomFormLabel>
            <CustomTextField
              error={emailError}
              id="email"
              variant="outlined"
              fullWidth
              helperText={emailError ? 'Invalid email address' : ''}
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomFormLabel htmlFor="password">Password</CustomFormLabel>
            <CustomTextField
              error={passwordError}
              id="password"
              variant="outlined"
              fullWidth
              helperText={passwordError ? 'Password must be at least 6 characters' : ''}
              type="password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <CustomFormLabel htmlFor="passwordconfirm">Password Confirm</CustomFormLabel>
            <CustomTextField
              error={passwordConfirmError}
              id="passwordconfirm"
              variant="outlined"
              fullWidth
              helperText={passwordConfirmError ? 'Password not match with confirm password' : ''}
              type="password"
              value={passwordConfirm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPasswordConfirm(e.target.value)}
            />
          </Grid>
        </Grid>
        <Button
          color="primary"
          variant="contained"
          size="large"
          style={{backgroundColor: 'green'}}
          fullWidth
          onClick={handleSubmit}
          sx={{ mt: 2 }}
        >
          Sign Up
        </Button>
      </form>
      {subtitle}
    </Stack>
  );
};
export default AuthRegister;
