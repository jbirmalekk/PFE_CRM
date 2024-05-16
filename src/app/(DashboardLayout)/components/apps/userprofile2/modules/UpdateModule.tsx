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
import { useDispatch } from 'react-redux';

import Link from 'next/link';
import { updateModule ,fetchModuleDataById, selectOpenSnack,setOpenSnack, selectUpdateSuccess,setUpdateSuccess, } from '@/store/apps/module/ModuleSlice';

const GroupUpdate = (id: string) => {
  const router = useRouter()

  const Nom = useSelector((state => state.moduleReducer.Nom))
  
  const [nomState, setNomState] = useState('');
  
  const [nomError, setNomError] = useState(false);


  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);
  const [snackMsg, setSnackMsg] = useState('');
  const dispatch = useDispatch();


  useEffect(()=>{
    if(!id)return
    console.log('id inside update module', id)
  },[id])

  useEffect(() => {
    if (!id ) return;
    const fetchModuleData = async () => {
      try {
        const resultAction = dispatch(fetchModuleDataById(id.id));
        const result: any = await resultAction;
      } catch (error) {
        console.error('Failed to fetch module data:', error);
      }
    };
  
    fetchModuleData();
  }, [id]);
  

  useEffect(() => {
    if(!Nom)return
    console.log('Nom', Nom)
    setNomState(Nom);
  }, [Nom]);

 
  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }
    
      try {
        await dispatch(updateModule({ 
          moduleId: id.id, 
          moduleData: {
            Nom: nomState,
            loading: false,
            error: null,
            openSnack: false,
            snackMsg: '',
            updateSuccess: false,
          } 
        }));
        
        router.push('/apps/user-profile2/modules');
          
        console.log('module updated successfully.');
      } catch (error) {
        console.error('Failed to update module:', error);
      }
 
    
  };
  
  const validateForm = () => {
    let valid = true;
  
    if (nomState.trim().length < 3) {
      setNomError(true);
      valid = false;
    } else {
        setNomError(false);
    }
  
  
  
    return valid;
  };
  

  const handleUpdateSuccessClose =()=>{
    dispatch(setUpdateSuccess(false));
   
  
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
         les informations sont modifiées avec succès
        </Alert>
      </Snackbar>
     {/* ------------------------------------------------------------------------------------------------ */}
      {/* Basic Checkbox */}
      {/* ------------------------------------------------------------------------------------------------ */}
      <ParentCard
        title="Module Information"
        footer={
          <>
            <Link href="/apps/user-profile2/modules">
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
        <Alert severity="info">Module details</Alert>
              <form>
                <Grid container spacing={3} mb={3}>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="designation-text">Nom</CustomFormLabel>
                  <CustomTextField
                   id="designation-text"
                   variant="outlined"
                   fullWidth
                   value={nomState}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNomState(e.target.value)}
                   error={nomError}
                   helperText={nomError ? 'Nom is required' : ''}
                  />
                  </Grid>
    
                
                </Grid>
              </form>
              
               
             
            </>
          </ParentCard>
    </div>
  );
    
    
   
  };

export default GroupUpdate;
