import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Link from "next/link";
import { loginType } from "@/app/(DashboardLayout)/types/auth/auth";
import CustomCheckbox from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomCheckbox";
import CustomTextField from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomTextField";
import CustomFormLabel from "@/app/(DashboardLayout)/components/forms/theme-elements/CustomFormLabel";
import AuthSocialButtons from "./AuthSocialButtons";
import { useState,useEffect } from 'react';
import { useRouter } from 'next/navigation'
import React, { SyntheticEvent } from 'react';
import axios from 'axios'
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Cookies from 'js-cookie';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser , selectOpenSnack, selectSnackMsg, setOpenSnack } from '@/store/apps/user/AuthSlice';
//import { useNavigate } from "react-router-dom";
import { RootState } from '@/store/store'
import { useFormState } from 'react-dom';


const AuthLogin = ({ title, subtitle, subtext }: loginType) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  //const [openSnack, setOpenSnack] = useState(false);
  const [invalidCredentialsError, setInvalidCredentialsError] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');
  const router = useRouter();
  const dispatch = useDispatch();
  //const navigate = useNavigate();
  const { loading, error } = useSelector((state: RootState) => state.authReducer);
  const openSnack = useSelector(selectOpenSnack);

  
  

  const handleSubmit = async () => {


    console.log('Submitting form with the following data:', {
      email,
      password,
    });

    if (!validateForm()) {
      return;
    }

    try {
      const resultAction = dispatch(loginUser({ email, password }))
      const result: any = await resultAction
      console.log('result', result)
      
      if (result.payload) {
        const { firstname, lastname } = result.payload;

        setEmail('')
        setPassword('')
        console.log('result in if', result)
        router.refresh()
        router.push('/')
      }


      // const body = JSON.stringify(userCredentials);
      // const headers = { 'Content-Type': 'application/json' };

      // const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/login`, body, {
      //   headers: headers,
      // });
      // console.log('response', response.status);
      // const { data } = response;
      // console.log('data.status', data.status)
      // if (response.status === 201) {
      //   const token = response.data.token;
      //   // Sauvegarde du token dans un cookie
      //   Cookies.set('token', token, { expires: 1 }); // Le token expirera après 1 jour
      //   // Log the token to the console
      //   console.log('Token retrieved after login:', token);

      //   // Redirection vers la page d'accueil ou toute autre page appropriée
      //   router.push('/');
      // }

    } catch (error) {
      // console.error('Error during authentication:', error);
      // console.log("error")
      // setSnackMsg("Adresse email ou mot de passe incorrect.")
      // setOpenSnack(true);

    }

  };

  const validateForm = () => {
    let valid = true;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log('Invalid email address')
      setEmailError(true);
      valid = false;
    } else {
      setEmailError(false);
    }

    // Password validation
    if (password.trim() === '') {
      console.log('Invalid password')
      setPasswordError(true);
      valid = false;
    } else {
      setPasswordError(false);
    }

    return valid;
  };

  const handleSnackbarClose = () => {
    dispatch(setOpenSnack({ openSnack: false, snackMsg: '' })); // Ferme le Snackbar et réinitialise le message de snack
    setEmail(''); // Réinitialise le champ email à vide
    setPassword(''); // Réinitialise le champ password à vide
    setSnackMsg("Adresse email ou mot de passe incorrect.")
  }
  


  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={openSnack}
        autoHideDuration={5000}
        onClose={handleSnackbarClose}
        
      >
        <Alert severity="error">
          {snackMsg}
        </Alert>
      </Snackbar>
      {title ? (
        <Typography fontWeight="700" variant="h2" mb={1}>
          {title}
        </Typography>
      ) : null}

      {subtext}

      <AuthSocialButtons title="Sign in with" />

      <Stack>
        <Box>
          <CustomFormLabel htmlFor="username">Adress Email</CustomFormLabel>
          <CustomTextField
            error={emailError}
            id="email"
            variant="outlined"
            fullWidth
            helperText={emailError ? 'Invalid email address' : ''}
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          />
        </Box>
        <Box>
          <CustomFormLabel htmlFor="password">Password</CustomFormLabel>
          <CustomTextField
            error={passwordError || invalidCredentialsError}
            id="password"
            type="password"
            variant="outlined"
            fullWidth
            helperText={(passwordError || invalidCredentialsError) ? 'Invalid password' : ''}
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          />
        </Box>
        <Stack
          justifyContent="space-between"
          direction={{ xs: 'column', sm: 'row' }}
          alignItems="center"
          my={2}
        >
          <FormGroup>
            <FormControlLabel
              control={<CustomCheckbox defaultChecked color="success" />}
              label="Remeber this Device"
            />
          </FormGroup>
          <Typography
            component={Link}
            href="/auth/auth2/forgot-password"
            fontWeight="500"
            sx={{
              textDecoration: "none",
              color: "success.main",
            }}
          >
            Forgot Password ?
          </Typography>
        </Stack>
      </Stack>
      <Box>
        <Button
          color="primary"
          variant="contained"
          size="large"
          fullWidth
          type="submit"
          style={{ backgroundColor: 'green' }}
          onClick={ handleSubmit}
        >
          Sign In
        </Button>
      </Box>
      {subtitle}
    </>
  );
}

export default AuthLogin;
