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
import { fetchGroups } from '@/store/apps/group/GroupSlice'; 
import{ updateAdminUser,fetchUserDataById, selectOpenSnack,setOpenSnack, selectUpdateSuccess,setUpdateSuccess, } from  '@/store/apps/user/UserSlice';
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

const UpdateUser = (id: string) => {
  const router = useRouter()

  const firstname = useSelector((state => state.userReducer.firstname))
  const lastname = useSelector((state => state.userReducer.lastname))
  const email = useSelector((state => state.userReducer.email))
  const position = useSelector((state => state.userReducer.position))
  const groupId = useSelector((state => state.userReducer.groupId))
  
  const [firstnameState, setFirstnameState] = useState("");
  const [lastnameState, setLastnameState] = useState("");
  const [emailState, setEmailState] = useState("");
  const [positionState, setPositionState] = useState("");
  const [passwordState, setPasswordState] = useState(""); 
  const [groupIdState, setgroupIdState] = useState('');

  const groupes = useSelector((state) => state.groupReducer.groups);
  
  const [firstnameError, setFirstnameError] = useState(false);
  const [lastnameError, setLastnameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);


  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);
  const [snackMsg, setSnackMsg] = useState('');
  const dispatch = useDispatch();


  useEffect(()=>{
    if(!id)return
    console.log('id inside update user', id)
  },[id])

  useEffect(() => {
    if (!id ) return;
    const fetchUserData = async () => {
      try {
        const resultAction = dispatch(fetchUserDataById(id.id));
        const result: any = await resultAction;
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      }
    };
  
    fetchUserData();
  }, [id]);
  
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

  useEffect(() => {
    if(!firstname)return
    console.log('firstname', firstname)
    setFirstnameState(firstname);
  }, [firstname]);

  useEffect(() => {
    if(!lastname)return
    setLastnameState(lastname);
  }, [lastname]);

  useEffect(() => {
    if(!position)return
    setPositionState(position);
  }, [position]);

  useEffect(() => {
    if(!email)return
    setEmailState(email);
  }, [email]);

  useEffect(() => {
    if(!groupId)return
    setgroupIdState(groupId);
    console.log('groupId', groupId)
  }, [groupId]);
 



  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }
    
      try {
        await dispatch(updateAdminUser({ 
          userId: id.id, 
          userData: {
            firstname: firstnameState,
            lastname: lastnameState,
            email: emailState,
            position: positionState,
            newPassword: passwordState, 
            groupId: groupIdState,
            loading: false,
            error: null,
            openSnack: false,
            snackMsg: '',
            updateSuccess: false,
          } 
        }));
        router.push('/apps/user-profile2/teams');
        
        console.log('User updated successfully.');
      } catch (error) {
        console.error('Failed to update user:', error);
      }
 
    
  };
  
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
    if (passwordState.trim().length < 8) {
      setPasswordError(true);
      valid = false;
    } else {
      setPasswordError(false);
    }
  
    return valid;
  };
  

  const handleUpdateSuccessClose =()=>{
    dispatch(setUpdateSuccess(false));
    setPasswordState(''); 
  
  }
 

  return (
    <div>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={updateSuccess}
        autoHideDuration={5000}
        onClose={handleUpdateSuccessClose}
      >
        <Alert severity="success">
          Les informations sont modifiées avec succès
        </Alert>
      </Snackbar>
     {/* ------------------------------------------------------------------------------------------------ */}
      {/* Basic Checkbox */}
      {/* ------------------------------------------------------------------------------------------------ */}
      <ParentCard
        title="User Information"
        footer={
          <>
            <Link href="/apps/user-profile2/teams">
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
              type="submit" style={{ backgroundColor: 'green' }}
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
                  value={firstnameState}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>)=> setFirstnameState(e.target.value)}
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
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastnameState(e.target.value)}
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
              <Grid item lg={6} md={12} sm={12}>
                <FormControl fullWidth>
                  <InputLabel id="group-select-label">Group</InputLabel>
                  <Select
                    labelId="group-select-label"
                    id="group-select"
                    value={groupIdState}
                    onChange={(e) => setgroupIdState(e.target.value)}
                    label="Group" // Ajout d'un label pour l'accessibilité
                  >
                    {groupes.map((group ) => (
                      <MenuItem key={group._id} value={group._id} selected={group._id === groupIdState}>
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
                htmlFor="newPassword"
              >
                 Password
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
