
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

  
const AddGroup = () => {
   
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [entreprise, setEntreprise] = useState('')
  const [message, setMessage] = useState('');

  const [nomError, setNomError] = useState(false);
  const [prenomError, setPrenomError] = useState(false);
  const [adresseError, setAdresseError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [telephoneError, setTelephoneError] = useState(false);
  const [entrepriseError, setEntrepriseError] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();

    console.log('Submitting form with the following data:', {
      nom ,
      prenom ,
      adresse,
      email,
      telephone,
      entreprise,
      message
    });
    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }
    try {
      // Send a POST request to your server with the group's data
      const body = JSON.stringify({
        nom ,
        prenom ,
        adresse,
        email,
        telephone,
        entreprise,
      })
      const headers = { 'Content-Type': 'application/json' }
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client/createClient`, body, {
        headers: headers,
      });
      console.log('response', response.status)
      if (response.status ===201) {
        router.push('/apps/client-profil/clients');
      } else {
        const { data } = response;
        if (data.error === 'validation_error') {
          const { errors } = data;
          // Reset error states before updating them
          setNomError(false);
          if (errors.label) {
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
    if (nom.trim().length < 3) {
      console.log('nom must contain at least 3 characters')
      setNomError(true);
      valid = false;
    } else {
      setNomError(false);
    }
    if (nom.trim().length < 3) {
        console.log('nom must contain at least 3 characters')
        setNomError(true);
        valid = false;
      } else {
        setNomError(false);
    }
    if (prenom.trim().length < 3) {
        console.log('prenom must contain at least 3 characters')
        setPrenomError(true);
        valid = false;
      } else {
        setPrenomError(false);
    }
    if (adresse.trim().length < 3) {
        console.log('adresse must contain at least 3 characters')
        setAdresseError(true);
        valid = false;
      } else {
        setAdresseError(false);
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
    if (telephone.trim().length < 8) {
        console.log('telephone must contain at least 8 chiffres')
        setTelephoneError(true);
        valid = false;
      } else {
        setTelephoneError(false);
      
    }
    if (entreprise.trim().length < 3) {
        console.log('entreprise must contain at least 3 characters')
        setEntrepriseError(true);
        valid = false;
      } else {
        setEntrepriseError(false);
      
    }
    


    return valid;
  };
 

    return (
        <div>
          
         {/* ------------------------------------------------------------------------------------------------ */}
          {/* Basic Checkbox */}
          {/* ------------------------------------------------------------------------------------------------ */}
          <ParentCard
            title="Client Information"
            footer={
              <>
                <Link href="/apps/client-profile/client"><Button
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
                  Add Client
                </Button>
              </>
            }
          >
            <>
              <Alert severity="info">Client details</Alert>
              <form>
                <Grid container spacing={3} mb={3}>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="designation-text">Nom</CustomFormLabel>
                  <CustomTextField
                   id="designation-text"
                   variant="outlined"
                   fullWidth
                   value={nom}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNom(e.target.value)}
                   error={nomError}
                   helperText={nomError ? 'Nom is required' : ''}
                  />
                  </Grid>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="designation-text">Prénom</CustomFormLabel>
                  <CustomTextField
                   id="designation-text"
                   variant="outlined"
                   fullWidth
                   value={prenom}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrenom(e.target.value)}
                   error={prenomError}
                   helperText={prenomError ? 'prenom is required' : ''}
                  />
                  </Grid>
                  
                
                </Grid>
                <Grid container spacing={3} mb={3}>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="designation-text">Adresse</CustomFormLabel>
                  <CustomTextField
                   id="designation-text"
                   variant="outlined"
                   fullWidth
                   value={adresse}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAdresse(e.target.value)}
                   error={adresseError}
                   helperText={adresseError ? 'Adresse is required' : ''}
                  />
                  </Grid>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="designation-text">E-mail</CustomFormLabel>
                  <CustomTextField
                   id="designation-text"
                   variant="outlined"
                   fullWidth
                   value={email}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                   error={emailError}
                   helperText={emailError ? 'email is required' : ''}
                  />
                  </Grid>
                  
                
                </Grid>
                <Grid container spacing={3} mb={3}>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="designation-text">Téléphone</CustomFormLabel>
                  <CustomTextField
                   id="designation-text"
                   variant="outlined"
                   fullWidth
                   value={telephone}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTelephone(e.target.value)}
                   error={telephoneError}
                   helperText={telephoneError ? 'telephone is required' : ''}
                  />
                  </Grid>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="designation-text">Entreprise</CustomFormLabel>
                  <CustomTextField
                   id="designation-text"
                   variant="outlined"
                   fullWidth
                   value={entreprise}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEntreprise(e.target.value)}
                   error={entrepriseError}
                   helperText={entrepriseError ? 'entreprise is required' : ''}
                  />
                  </Grid>
                  
                
                </Grid>
              </form>
              
            </>
          </ParentCard>
        </div>
      );
        
        
       
      };



export default AddGroup;