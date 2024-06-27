import React , { useState, useEffect } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import Snackbar from '@mui/material/Snackbar';
import MenuItem from '@mui/material/MenuItem';
import CustomTextField from '../theme-elements/CustomTextField';
import CustomSelect from '../theme-elements/CustomSelect';
import CustomRadio from '../theme-elements/CustomRadio';
import CustomFormLabel from '../theme-elements/CustomFormLabel';
import ParentCard from '../../shared/ParentCard';
import { IconLock, IconMail, IconUser } from '@tabler/icons-react';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import PersonSearchSharpIcon from '@mui/icons-material/PersonSearchSharp';
import axios from 'axios'; // Import Axios
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useSelector } from "@/store/hooks";
import{fetchUserDataById , updateUser, selectOpenSnack,setOpenSnack, selectUpdateSuccess,setUpdateSuccess, } from  '@/store/apps/user/UserSlice';
import { useDispatch } from 'react-redux';
import Link from 'next/link';

const FbBasicHeaderForm = () => {
  const router = useRouter();
  
  const id = useSelector((state => state.authReducer.id))
  const firstname = useSelector((state => state.userReducer.firstname))
  const lastname = useSelector((state => state.userReducer.lastname))
  const email = useSelector((state => state.userReducer.email))
  const position = useSelector((state => state.userReducer.position))
  

  
  const [firstnameState, setfirstnameState] = useState("")
  const [lastnameState, setlastnameState] = useState("")
  const [emailState, setEmailState] = useState("");
  const [positionState, setPositionState] = useState("");
  const [passwordState, setPasswordState] = useState(""); 
  const [currentPasswordState, setCurrentPasswordState] = useState(""); 
  const [confirmPasswordState, setConfirmPasswordState] = useState(""); 
  const [firstnameError, setFirstnameError] = useState(false);
  const [lastnameError, setLastnameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [currentPasswordMissingError, setCurrentPasswordMissingError] = useState(false);
  const [currentPasswordIncorrectError, setCurrentPasswordIncorrectError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [passwordConfirmError, setPasswordConfirmError] = useState(false);

  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);
  const [snackMsg, setSnackMsg] = useState('');
  const dispatch = useDispatch();
  

  useEffect(() => {
    if(!id)return
    const fetchUserData = async () => {

    try {
      const resultAction = dispatch(fetchUserDataById( id))
      const result: any = await resultAction
      
    }catch(error){
      }
    }
    fetchUserData();
  }, [id]); 
  

  useEffect(() => {
    if(!firstname)return
    console.log('firstname', firstname)
    setfirstnameState(firstname);
  }, [firstname]);

  useEffect(() => {
    if(!lastname)return
    setlastnameState(lastname);
  }, [lastname]);

  useEffect(() => {
    if(!position)return
    setPositionState(position);
  }, [position]);

  useEffect(() => {
    if(!email)return
    setEmailState(email);
  }, [email]);





  const handleSubmit = async () => {

    if (!validateForm()) {
      return;
    }
    try {
      console.log('Submitting form');
      await dispatch(updateUser({ 
        userId: id, 
        userData: {
          firstname: firstnameState,
          lastname: lastnameState,
          email: emailState,
          position: positionState,
          newPassword: passwordState, 
          currentPassword: currentPasswordState, 
          confirmPassword: confirmPasswordState,
          loading: false,
          error: null,
          openSnack: false,
          snackMsg: '',
          updateSuccess: false,
        } 
      }));
      router.push('/');
      // Mise à jour réussie, effectuez les actions nécessaires (par exemple, rediriger l'utilisateur)
      console.log('User updated successfully.');
    } catch (error) {
      console.error('Failed to update user:', error);
    }
  }

  const validateForm = () => {
    let valid = true;
  
    // Vérifier que le prénom contient au moins 3 caractères
    if (firstnameState.trim().length < 3) {
      setFirstnameError(true);
      valid = false;
    } else {
      setFirstnameError(false);
    }
  
    // Vérifier que le nom de famille contient au moins 3 caractères
    if (lastnameState.trim().length < 3) {
      setLastnameError(true);
      valid = false;
    } else {
      setLastnameError(false);
    }
  
    // Valider le format de l'e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailState)) {
      setEmailError(true);
      valid = false;
    } else {
      setEmailError(false);
    }
  
    // Valider que le mot de passe actuel est fourni
    if (currentPasswordState.trim() === '') {
      setCurrentPasswordMissingError(true);
      valid = false;
    } else {
      setCurrentPasswordMissingError(false);
    }
  
    // Valider que le nouveau mot de passe et la confirmation du mot de passe correspondent
    if (passwordState !== confirmPasswordState) {
      setPasswordError(true);
      setPasswordConfirmError(true);
      valid = false;
    } else {
      setPasswordError(false);
      setPasswordConfirmError(false);
    }
  
    return valid;
  };
  const handleSnackbarClose = () => {
    dispatch(setOpenSnack({ openSnack: false, snackMsg: '' })); // Ferme le Snackbar et réinitialise le message de snack
    setPasswordState(''); 
    setCurrentPasswordState('');
    setConfirmPasswordState(''); // Réinitialise le champ password à vide
    setSnackMsg(" Mot de passe incorrect.")
  }

  const handleUpdateSuccessClose =()=>{
    dispatch(setUpdateSuccess(false));
    setPasswordState(''); 
    setCurrentPasswordState('');
    setConfirmPasswordState('');
    

  }
  
  


  
  return (
    
    
    <div>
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

      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={updateSuccess}
        autoHideDuration={5000}
        onClose={handleUpdateSuccessClose}
      >
        <Alert severity="success">
         les informations sont modifiées avec succès
        </Alert>
      </Snackbar>
      {/* ------------------------------------------------------------------------------------------------ */}
      {/* Basic Checkbox */}
      {/* ------------------------------------------------------------------------------------------------ */}
      <ParentCard
        title="User Information"
        footer={
          <>
             <Link href="/">
              <Button
                  variant="contained"
                  color="error"
                  sx={{
                    mr: 1,
                  }}
                >
                  Cancel
                </Button>
              </Link>
            <Button variant="contained"
              type="submit"
              onClick={ handleSubmit}
              color="primary" style={{ backgroundColor: 'green' }}>
              
              Update
            </Button>
          </>
        }
      >
        <>
          <Alert severity="info">Personal details</Alert>
          <form>
            <Grid container spacing={3} mb={3}>
              <Grid item lg={6} md={12} sm={12}>
                <CustomFormLabel htmlFor="fname-text" >First Name</CustomFormLabel>
                <CustomTextField id="fname-text" variant="outlined" 
                  fullWidth  
                  value={firstnameState}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setfirstnameState(e.target.value)}
                  InputProps={{
                  startAdornment: (
                  <InputAdornment position="start">
                  <IconUser width={20} />
                  </InputAdornment>
                  ),
                 }}
                 error={firstnameError} 
                 helperText={firstnameError ? 'Firstname must be at least 3 characters' : ''}
                />


                <CustomFormLabel htmlFor="position-text" >Position</CustomFormLabel>
                <CustomTextField id="position-text" variant="outlined" 
                  fullWidth  
                  value={positionState}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setPositionState(e.target.value)}
                  InputProps={{
                  startAdornment: (
                  <InputAdornment position="start">
                  <PersonSearchSharpIcon width={20} />
                  </InputAdornment>
                  ),
                 }}
                />
          
                
              </Grid>
              <Grid item lg={6} md={12} sm={12}>
                <CustomFormLabel htmlFor="lname-text">Last Name</CustomFormLabel>

                <CustomTextField 
                  id="lname-text" 
                  variant="outlined" 
                  fullWidth  
                  value={lastnameState}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setlastnameState(e.target.value)}
                  InputProps={{
                  startAdornment: (
                  <InputAdornment position="start">
                  <IconUser width={20} />
                  </InputAdornment>
                  ),
                 }}
                 error={lastnameError} 
                 helperText={lastnameError ? 'Lastname must be at least 3 characters' : ''}
                />
                <CustomFormLabel htmlFor="email-text">E-mail</CustomFormLabel>

                <CustomTextField 
                 id="email-text" 
                 variant="outlined" 
                 fullWidth   
                 value={emailState}
                 onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmailState(e.target.value)}
                 InputProps={{
                  startAdornment: (
                  <InputAdornment position="start">
                  <IconMail width={20} />
                  </InputAdornment>
                  ),
                 }}
                 error={emailError} 
                 helperText={emailError ? 'Invalid email address' : ''}
                />
              </Grid>
            </Grid>
          </form>
          <Alert severity="info">Account security</Alert>
          <Grid container spacing={3} mb={3} mt={1}>
            
          <Grid item lg={6} md={12} sm={12} xs={12}>
              <CustomFormLabel
                sx={{
                  mt: 0,
                }}
                htmlFor="currentPassword"
              >
                Current Password
              </CustomFormLabel>
              <CustomTextField 
                 id="currentPassword" 
                 type="password"
                 variant="outlined" 
                 fullWidth   
                 value={currentPasswordState} // Value from state
                 onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCurrentPasswordState(e.target.value)}
                 InputProps={{
                  startAdornment: (
                  <InputAdornment position="start">
                  <IconLock width={20} />
                  </InputAdornment>
                  ),
                 }}
                 error={currentPasswordMissingError || currentPasswordIncorrectError} 
                 helperText={
                   currentPasswordMissingError 
                   ? 'Please enter your current password' 
                   : currentPasswordIncorrectError 
                     ? 'Incorrect current password' 
                     : ''
                 }
                />
            </Grid>
            
            <Grid item lg={6} md={12} sm={12} xs={12}>
              <CustomFormLabel
                sx={{
                  mt: 0,
                }}
                htmlFor="newPassword"
              >
                New Password
              </CustomFormLabel>
              <CustomTextField 
                 id="newPassword" 
                 type="password"
                 variant="outlined" 
                 fullWidth   
                 value={passwordState} // Value from state
                 onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPasswordState(e.target.value)}
                 InputProps={{
                  startAdornment: (
                  <InputAdornment position="start">
                  <IconLock width={20} />
                  </InputAdornment>
                  ),
                 }}
                 error={passwordError} 
                 helperText={passwordError ? 'New Password  incorrect' : ''}
                />
            </Grid>
            <Grid item lg={6} md={12} sm={12} xs={12}>
              <CustomFormLabel
                sx={{
                  mt: 0,
                }}
                htmlFor="confirmPassword"
              >
                Confirm Password
              </CustomFormLabel>
              <CustomTextField 
                 id="confirmPassword" 
                 variant="outlined" 
                 type="password"
                 fullWidth  
                 value={confirmPasswordState}
                 onChange={(e: React.ChangeEvent<HTMLInputElement>) => setConfirmPasswordState(e.target.value)}
                  InputProps={{
                  startAdornment: (
                  <InputAdornment position="start">
                  <IconLock width={20} />
                  </InputAdornment>
                  ),
                 }}
                 error={passwordConfirmError} 
                 helperText={passwordConfirmError ? 'Password confirmation incorrect' : ''}
                />
            </Grid>
           
          </Grid>
        </>
      </ParentCard>
    </div>
  );
};

export default FbBasicHeaderForm;
