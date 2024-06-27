
import React , { SyntheticEvent,useState, useEffect } from 'react';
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
import { InputLabel, MenuItem, FormControl, Select} from '@mui/material'; 
import { useRouter } from 'next/navigation';
import { useSelector } from "@/store/hooks";
import { fetchGroups } from '@/store/apps/group/GroupSlice'; 
import{ updateAdminUser,fetchUserDataById, selectOpenSnack,setOpenSnack, selectUpdateSuccess,setUpdateSuccess, } from  '@/store/apps/user/UserSlice';
import { useDispatch } from 'react-redux';
import Link from 'next/link';

  
const AddUser = () => {
   
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [position, setPosition] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [groupId, setGroupId] = useState('');
  const [message, setMessage] = useState('');
  const [firstnameError, setFirstnameError] = useState(false);
  const [lastnameError, setLastnameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [passwordConfirmError, setPasswordConfirmError] = useState(false);
  const groupes = useSelector((state) => state.groupReducer.groups);
  const router = useRouter();
  const dispatch = useDispatch();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();

    console.log('Submitting form with the following data:', {
      firstname,
      lastname,
      email,
      password,
      passwordConfirm,
      groupId,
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
        position,
        password,
        passwordConfirm,
        groupId
      })
      const headers = { 'Content-Type': 'application/json' }
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/addUser`, body, {
        headers: headers,
      });
      console.log('response', response.status)
      if (response.status ===201) {
      //   // Redirect the user to the login page after successful registration
        router.push('/apps/user-profile2/teams');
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

  //Fetch Group
  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const resultAction = dispatch(fetchGroups())
        const result : any = await resultAction
      } catch (error) {
      }
    }
    fetchGroup()
    
  }, []);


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
        <div>
          
         {/* ------------------------------------------------------------------------------------------------ */}
          {/* Basic Checkbox */}
          {/* ------------------------------------------------------------------------------------------------ */}
          <ParentCard
            title="User Information"
            footer={
              <>
                <Link href="/apps/user-profile2/teams"><Button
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
                  type="submit" style={{ backgroundColor: 'green' }}
                 onClick={ handleSubmit}
                  color="primary">
                  Add User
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
                      value={firstname}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setFirstname(e.target.value)}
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
                      value={position}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setPosition(e.target.value)}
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
                      value={lastname}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastname(e.target.value)}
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
                     value={email}
                     onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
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
                  <Grid item lg={6} md={12} sm={12}>
                   <FormControl fullWidth>
                     <InputLabel id="group-select-label">Groupe</InputLabel>
                     <Select
                        labelId="group-select-label"
                        id="group-select"
                        value={groupId}
                        onChange={(e) => setGroupId(e.target.value)}
                        label="Groupe" // Ajout d'un label pour l'accessibilité
                      >
                       {groupes.map((group) => (
                       <MenuItem key={group._id} value={group._id}>
                       {group.label}
                       </MenuItem>
                       ))}
                      </Select>
                    </FormControl>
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
                    htmlFor="password"
                  >
                     Password
                  </CustomFormLabel>
                  <CustomTextField 
                     id="newPassword" 
                     type="password"
                     variant="outlined" 
                     fullWidth   
                     value={password} // Value from state
                     onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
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
                    htmlFor="password"
                  >
                     Password Confirm
                  </CustomFormLabel>
                  <CustomTextField 
                     id="passwordconfirm" 
                     type="password"
                     variant="outlined" 
                     fullWidth   
                     value={passwordConfirm} // Value from state
                     onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPasswordConfirm(e.target.value)}
                     InputProps={{
                      startAdornment: (
                      <InputAdornment position="start">
                      <IconLock width={20} />
                      </InputAdornment>
                      ),
                     }}
                     error={passwordConfirmError} 
                     helperText={passwordConfirmError ? 'New Password  incorrect' : ''}
                    />
                </Grid>
               
               
              </Grid>
            </>
          </ParentCard>
        </div>
      );
        
        
       
      };



export default AddUser;