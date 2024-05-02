import React , { useState, useEffect } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Snackbar from '@mui/material/Snackbar';
import CustomTextField from '../../../forms/theme-elements/CustomTextField';
import CustomFormLabel from '../../../forms/theme-elements/CustomFormLabel';
import ParentCard from '../../../shared/ParentCard';
import { IconLock, IconMail, IconUser } from '@tabler/icons-react';
import InputAdornment from '@mui/material/InputAdornment';
import PersonSearchSharpIcon from '@mui/icons-material/PersonSearchSharp';
import axios from 'axios'; // Import Axios
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useSelector } from "@/store/hooks";
import{fetchUserDataById , updateUser, selectOpenSnack,setOpenSnack, selectUpdateSuccess,setUpdateSuccess, } from  '@/store/apps/user/UserSlice';
import { useDispatch } from 'react-redux';

const UpdateUser = () => {
  
  
  const id = useSelector((state => state.authReducer.id))


  const [firstnameState, setfirstnameState] = useState("")
  const [lastnameState, setlastnameState] = useState("")
  const [emailState, setEmailState] = useState("");
  const [positionState, setPositionState] = useState("");
  const [passwordState, setPasswordState] = useState(""); 
  const [firstnameError, setFirstnameError] = useState(false);
  const [lastnameError, setLastnameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  
  const router = useRouter();
  //const userId = router.query.userId as string; // Récupérer l'ID de l'utilisateur depuis l'URL
  const dispatch = useDispatch();
  const updateSuccess = useSelector(selectUpdateSuccess);
  const openSnack = useSelector(selectOpenSnack);

  // Récupérer les données de l'utilisateur depuis l'état Redux
  const { firstname, lastname, email, position } = useSelector((state) => state.userReducer);

  // Mettre à jour les champs de formulaire avec les données de l'utilisateur
  const [userData, setUserData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    position: '',
  });

  // useEffect(() => {
  //   // Récupérer les données de l'utilisateur lors du chargement du composant
  //   dispatch(fetchUserDataById(userId));
  // }, []);

  useEffect(() => {
    // Mettre à jour les données du formulaire lorsque les données de l'utilisateur sont chargées
    setUserData({ firstname, lastname, email, position });
  }, [firstname, lastname, email, position]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>)  => {
    // Mettre à jour les données du formulaire lors de la saisie de l'utilisateur
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = (e: React.ChangeEvent<HTMLInputElement>)  => {
    e.preventDefault();
    // Envoyer une action Redux pour mettre à jour les données de l'utilisateur
    dispatch(updateUser({ userData, userId }));
  };


  
  return (
    <div>
     {/* ------------------------------------------------------------------------------------------------ */}
      {/* Basic Checkbox */}
      {/* ------------------------------------------------------------------------------------------------ */}
      <ParentCard
        title="User Information"
        footer={
          <>
            <Button
              variant="contained"
              color="error"
              sx={{
                mr: 1,
              }}
            >
              Cancel
            </Button>
            <Button variant="contained"
              type="submit"
             onClick={ handleSubmit}
              color="primary">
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
                  value={userData.firstname}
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
                  value={userData.position}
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
                  value={userData.lastname}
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
                 value={userData.email}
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
           
           
          </Grid>
        </>
      </ParentCard>
    </div>
  );
    
    
   
  };

export default UpdateUser;
