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
import { updateClient ,fetchClientDataById, selectOpenSnack,setOpenSnack, selectUpdateSuccess,setUpdateSuccess, } from '@/store/apps/client/ClientSlice';

const ClientUpdate = (id: string) => {
  const router = useRouter()

  const nom = useSelector((state => state.clientReducer.nom))
  const prenom = useSelector((state => state.clientReducer.prenom))
  const adresse = useSelector((state => state.clientReducer.adresse))
  const email = useSelector((state => state.clientReducer.email))
  const telephone = useSelector((state => state.clientReducer.telephone))
  const entreprise = useSelector((state => state.clientReducer.entreprise))
  

  const [nomState, setNomState] = useState('');
  const [prenomState, setPrenomState] = useState('');
  const [adresseState, setAdresseState] = useState('');
  const [emailState, setEmailState] = useState('');
  const [telephoneState, setTelephoneState] = useState('');
  const [entrepriseState, setEntrepriseState] = useState('')
  
  const [nomError, setNomError] = useState(false);
  const [prenomError, setPrenomError] = useState(false);
  const [adresseError, setAdresseError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [telephoneError, setTelephoneError] = useState(false);
  const [entrepriseError, setEntrepriseError] = useState(false);


  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);
  const [snackMsg, setSnackMsg] = useState('');
  const dispatch = useDispatch();


  useEffect(()=>{
    if(!id)return
    console.log('id inside update group', id)
  },[id])

  useEffect(() => {
    if (!id ) return;
    const fetchClientData = async () => {
      try {
        const resultAction = dispatch(fetchClientDataById(id.id));
        const result: any = await resultAction;
      } catch (error) {
        console.error('Failed to fetch client data:', error);
      }
    };
  
    fetchClientData();
  }, [id]);
  

  useEffect(() => {
    if(!nom)return
    console.log('nom', nom)
    setNomState(nom);
  }, [nom]);

  useEffect(() => {
    if(!prenom)return
    console.log('prenom', prenom)
    setPrenomState(prenom);
  }, [prenom]);

  useEffect(() => {
    if(!adresse)return
    console.log('adresse', adresse)
    setAdresseState(adresse);
  }, [adresse]);

  useEffect(() => {
    if(!email)return
    console.log('email', email)
    setEmailState(email);
  }, [email]);

  useEffect(() => {
    if(!telephone)return
    console.log('telephone', telephone)
    setTelephoneState(telephone);
  }, [telephone]);

  useEffect(() => {
    if(!entreprise)return
    console.log('entreprise', entreprise)
    setEntrepriseState(entreprise);
  }, [entreprise]);
 
  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }
    
      try {
        await dispatch(updateClient({ 
          clientId: id.id, 
          clientData: {
            nom: nomState,
            prenom: prenomState,
            adresse: adresseState,
            email: emailState,
            telephone: telephoneState,
            entreprise: entrepriseState,
            loading: false,
            error: null,
            openSnack: false,
            snackMsg: '',
            updateSuccess: false,
          } 
        }));
        
        router.push('/apps/client-profile/client');
          
        console.log('client updated successfully.');
      } catch (error) {
        console.error('Failed to update client:', error);
      }
 
    
  };
  
  const validateForm = () => {
    let valid = true;
  
    if (nomState.trim().length < 3) {
        console.log('nom must contain at least 3 characters')
        setNomError(true);
        valid = false;
      } else {
        setNomError(false);
    }
    if (prenomState.trim().length < 3) {
          console.log('prenom must contain at least 3 characters')
          setPrenomError(true);
          valid = false;
        } else {
          setPrenomError(false);
    }
      if (adresseState.trim().length < 3) {
          console.log('adresse must contain at least 3 characters')
          setAdresseError(true);
          valid = false;
        } else {
          setAdresseError(false);
    }
      // Email validation
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(emailState)) {
        console.log('Invalid email address')
        setEmailError(true);
        valid = false;
      } else {
        setEmailError(false);
    }
      if (telephoneState.trim().length < 8) {
          console.log('telephone must contain at least 8 chiffres')
          setTelephoneError(true);
          valid = false;
        } else {
          setTelephoneError(false);
        
    }
      if (entrepriseState.trim().length < 3) {
          console.log('entreprise must contain at least 3 characters')
          setEntrepriseError(true);
          valid = false;
        } else {
          setEntrepriseError(false);
        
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
        title="Client Information"
        footer={
          <>
            <Link href="/apps/client-profile/client">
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
        <Alert severity="info">Client details</Alert>
              <form>
                <Grid container spacing={3} mb={3}>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="nom-text">Nom</CustomFormLabel>
                  <CustomTextField
                   id="nom-text"
                   variant="outlined"
                   fullWidth
                   value={nomState}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNomState(e.target.value)}
                   error={nomError}
                   helperText={nomError ? 'Nom  must contain at least 3 characters' : ''}
                  />
                  </Grid>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="prenom-text">Prénom</CustomFormLabel>
                  <CustomTextField
                   id="prenom-text"
                   variant="outlined"
                   fullWidth
                   value={prenomState}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrenomState(e.target.value)}
                   error={prenomError}
                   helperText={prenomError ? 'prenom  must contain at least 3 characters' : ''}
                  />
                  </Grid>
                  
                
                </Grid>
                <Grid container spacing={3} mb={3}>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="adresse-text">Adresse</CustomFormLabel>
                  <CustomTextField
                   id="adresse-text"
                   variant="outlined"
                   fullWidth
                   value={adresseState}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAdresseState(e.target.value)}
                   error={adresseError}
                   helperText={adresseError ? 'Adresse must contain at least 3 characters' : ''}
                  />
                  </Grid>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="email-text">E-mail</CustomFormLabel>
                  <CustomTextField
                   id="email-text"
                   variant="outlined"
                   fullWidth
                   value={emailState}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmailState(e.target.value)}
                   error={emailError}
                   helperText={emailError ? 'email is required' : ''}
                  />
                  </Grid>
                  
                
                </Grid>
                <Grid container spacing={3} mb={3}>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="tel-text">Téléphone</CustomFormLabel>
                  <CustomTextField
                   id="tel-text"
                   variant="outlined"
                   fullWidth
                   value={telephoneState}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTelephoneState(e.target.value)}
                   error={telephoneError}
                   helperText={telephoneError ? 'telephone  must contain at least 8 numbers' : ''}
                  />
                  </Grid>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="entreprise-text">Entreprise</CustomFormLabel>
                  <CustomTextField
                   id="entreprise-text"
                   variant="outlined"
                   fullWidth
                   value={entrepriseState}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEntrepriseState(e.target.value)}
                   error={entrepriseError}
                   helperText={entrepriseError ? 'entreprise  must contain at least 3 characters' : ''}
                  />
                  </Grid>
                  
                
                </Grid>
              </form>
              
               
             
            </>
          </ParentCard>
    </div>
  );
    
    
   
  };

export default ClientUpdate;


