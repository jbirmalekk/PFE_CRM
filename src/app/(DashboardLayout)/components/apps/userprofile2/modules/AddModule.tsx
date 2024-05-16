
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
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useSelector } from "@/store/hooks";
import { useDispatch } from 'react-redux';
import Link from 'next/link';

  
const AddModule = () => {
   
  const [Nom, setNom] = useState('');
  const [message, setMessage] = useState('');
  const [nomError, setNomError] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();

    console.log('Submitting form with the following data:', {
      Nom,
      message
    });
    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }
    try {
      // Send a POST request to your server with the group's data
      const body = JSON.stringify({
        Nom,
      })
      const headers = { 'Content-Type': 'application/json' }
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/categorie/createcategorie`, body, {
        headers: headers,
      });
      console.log('response', response.status)
      if (response.status ===201) {
      //   // Redirect the user to the login page after successful registration
        router.push('/apps/user-profile2/modules');
      } else {
        const { data } = response;
        if (data.error === 'validation_error') {
          const { errors } = data;
          // Reset error states before updating them
          setNomError(false);
          if (errors.Nom) {
            setNomError(true);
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
    if (Nom.trim().length < 3) {
      console.log('Nom must contain at least 3 characters')
      setNomError(true);
      valid = false;
    } else {
      setNomError(false);
    }


    return valid;
  };
 

    return (
        <div>
          
         {/* ------------------------------------------------------------------------------------------------ */}
          {/* Basic Checkbox */}
          {/* ------------------------------------------------------------------------------------------------ */}
          <ParentCard
            title="Module Information"
            footer={
              <>
                <Link href="/apps/user-profile2/modules"><Button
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
                  Add Module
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
                   value={Nom}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNom(e.target.value)}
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



export default AddModule;