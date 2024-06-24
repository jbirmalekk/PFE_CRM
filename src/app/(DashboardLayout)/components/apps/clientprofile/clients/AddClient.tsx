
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
import { Box } from '@mui/material';  
import { fetchClients,setOpenSnack,
  setUpdateSuccess,
  selectOpenSnack,
  selectSnackMsg,
  selectUpdateSuccess } from '@/store/apps/client/ClientSlice';
const AddGroup = () => {
   
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [entreprise, setEntreprise] = useState('');
  const [responsables, setResponsables] = useState([{ nom: '', prenom: '', fonction: '', contacts: [{ type: '', contact: '' }] }]);
  const [message, setMessage] = useState('');
  const [groups, setGroups] = useState([{ 
    responsables: [{ nom: '', prenom: '', fonction: '', 
    contacts: [{ type: '', contact: '' }] }] }]);

  const [nomError, setNomError] = useState(false);
  const [prenomError, setPrenomError] = useState(false);
  const [adresseError, setAdresseError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [telephoneError, setTelephoneError] = useState(false);
  const [entrepriseError, setEntrepriseError] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const handleAddGroup = () => {
    setGroups([...groups, { responsables: [{ nom: '', prenom: '', fonction: '', 
      contacts: [{ type: '', contact: '' }] }] }]);
  };

  const handleAddContact = (groupIndex: number) => {
    const newGroups = [...groups];
    newGroups[groupIndex].responsables[0].contacts.push({ type: '', contact: '' });
    setGroups(newGroups);
  };

  const handleResponsableChange = (groupIndex: number, field: number, value: string) => {
    const newGroups = [...groups];
    newGroups[groupIndex].responsables[0][field] = value;
    setGroups(newGroups);
  };

  const handleContactChange = (groupIndex: number, contactIndex: string | number, field: string, value: any) => {
    const newGroups = [...groups];
    newGroups[groupIndex].responsables[0].contacts[contactIndex][field] = value;
    setGroups(newGroups);
  };

  const handleDeleteContact = (groupIndex: number, contactIndex: number) => {
    const newGroups = [...groups];
    newGroups[groupIndex].responsables[0].contacts.splice(contactIndex, 1);
    setGroups(newGroups);
  };

  const handleDeleteGroup = (groupIndex: number) => {
    const newGroups = [...groups];
    newGroups.splice(groupIndex, 1);
    setGroups(newGroups);
  };




  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();

    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }

    try {
      const data = {
        client: { nom, prenom, adresse, email, telephone, entreprise },
        responsable: groups.map(group => ({
          ...group.responsables[0]
        }))
      };

      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client/createClient`, { data });
      if (response.status === 201) {
        // dispatch(fetchClients());
        // router.push('/apps/client-profil/client');
        dispatch(setUpdateSuccess(true));
        router.push('/apps/client-profile/client');
        // window.location.href = '/apps/client-profil/client';
      } else {
        console.error('Error during client creation:', response.data.error);
      }
    } catch (error) {
      console.error('Error during client creation:', error);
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
            <Button  variant="contained" color="error" sx={{ mr: 1 }}
             onClick={() => router.push('/apps/client-profile/client')}>
              Cancel
            </Button>
            <Button variant="contained" style={{ backgroundColor: 'green' }} 
             onClick={handleSubmit} color="primary">
              Add Client
            </Button>
          </>
        }
      >
        <form>
          <Alert severity="info">Client details</Alert>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="nom">Nom</CustomFormLabel>
              <CustomTextField
                id="nom"
                variant="outlined"
                fullWidth
                value={nom}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setNom(e.target.value)}
              />
            </Grid>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="prenom">Prénom</CustomFormLabel>
              <CustomTextField
                id="prenom"
                variant="outlined"
                fullWidth
                value={prenom}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setPrenom(e.target.value)}
              />
            </Grid>
          </Grid>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="adresse">Adresse</CustomFormLabel>
              <CustomTextField
                id="adresse"
                variant="outlined"
                fullWidth
                value={adresse}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setAdresse(e.target.value)}
              />
            </Grid>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="email">E-mail</CustomFormLabel>
              <CustomTextField
                id="email"
                variant="outlined"
                fullWidth
                value={email}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setEmail(e.target.value)}
              />
            </Grid>
          </Grid>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="telephone">Téléphone</CustomFormLabel>
              <CustomTextField
                id="telephone"
                variant="outlined"
                fullWidth
                value={telephone}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setTelephone(e.target.value)}
              />
            </Grid>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="entreprise">Entreprise</CustomFormLabel>
              <CustomTextField
                id="entreprise"
                variant="outlined"
                fullWidth
                value={entreprise}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setEntreprise(e.target.value)}
              />
            </Grid>
          </Grid>

          
          {groups.map((group, groupIndex) => (
            <div key={groupIndex}>
              <Alert severity="info">Détail Responsable {groupIndex + 1}</Alert>
              {group.responsables.map((responsable, index) => (
                <Grid container spacing={3} mb={3} >
                  <Grid item lg={4} md={6} sm={12}>
                    <CustomFormLabel htmlFor={`responsable-nom-${groupIndex}`}>Nom</CustomFormLabel>
                    <CustomTextField
                      id={`responsable-nom-${groupIndex}`}
                      variant="outlined"
                      fullWidth
                      value={group.responsables[0].nom}
                      onChange={(e: { target: { value: string; }; }) => handleResponsableChange(groupIndex, 'nom', e.target.value)}
                    />
                  </Grid>
                  <Grid item lg={4} md={6} sm={12}>
                    <CustomFormLabel htmlFor={`responsable-prenom-${groupIndex}-`}>Prénom</CustomFormLabel>
                    <CustomTextField
                      id={`responsable-prenom-${groupIndex}-`}
                      variant="outlined"
                      fullWidth
                      value={group.responsables[0].prenom}
                      onChange={(e: { target: { value: any; }; }) => handleResponsableChange(groupIndex,  'prenom', e.target.value)}
                    />
                  </Grid>
                  <Grid item lg={4} md={12} sm={12}>
                    <CustomFormLabel htmlFor={`responsable-fonction-${groupIndex}`}>Fonction</CustomFormLabel>
                    <CustomTextField
                      id={`responsable-fonction-${groupIndex}`}
                      variant="outlined"
                      fullWidth
                      value={group.responsables[0].fonction}
                      onChange={(e: { target: { value: any; }; }) => handleResponsableChange(groupIndex, 'fonction', e.target.value)}
                    />
                  </Grid>
                  <Grid item lg={4} md={12} sm={12} style={{ textAlign: 'right', display: 'flex' }}>
                    <Box height="100%" display="flex" alignItems="flex-end">
                      {groupIndex > 0 && (
                        <Button
                          variant="contained"
                          color="error"
                          onClick={() => handleDeleteGroup(groupIndex)}
                          style={{
                            marginLeft: '16px',
                            fontSize: '0.875rem', // reduce font size
                            padding: '4px 8px', // reduce padding
                            height: '43px', // set height to match the input fields
                          }}
                        >
                          Supprimer Responsable
                        </Button>
                      )}
                    </Box>
                  </Grid>
                  
                  
                  
                </Grid>
              ))}
             <Alert severity="info">Détail Contact {groupIndex + 1}</Alert>
              {group.responsables[0].contacts.map((contact: { type: any; contact: any; }, contactIndex: React.Key | null | undefined) => (
                <Grid container spacing={3} mb={3} key={contactIndex}>
                <Grid item lg={4} md={6} sm={12}>
                  <CustomFormLabel htmlFor={`contact-type-${groupIndex}-${contactIndex}`}>Type</CustomFormLabel>
                  <CustomTextField
                    id={`contact-type-${groupIndex}-${contactIndex}`}
                    variant="outlined"
                    fullWidth
                    value={contact.type}
                    onChange={(e: { target: { value: any; }; }) => handleContactChange(groupIndex, contactIndex, 'type', e.target.value)}
                  />
                </Grid>
                <Grid item lg={4} md={6} sm={12}>
                  <CustomFormLabel htmlFor={`contact-contact-${groupIndex}-${contactIndex}`}>Contact</CustomFormLabel>
                  <CustomTextField
                    id={`contact-contact-${groupIndex}-${contactIndex}`}
                    variant="outlined"
                    fullWidth
                    value={contact.contact}
                    onChange={(e: { target: { value: any; }; }) => handleContactChange(groupIndex, contactIndex, 'contact', e.target.value)}
                  />
                </Grid>
                <Grid item lg={4} md={12} sm={12} style={{ textAlign: 'right', display: 'flex' }}>
                 <Box height="100%" display="flex" alignItems="flex-end">
                    {contactIndex > 0 && (
                     <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleDeleteContact(groupIndex, contactIndex)}
                        style={{
                          marginLeft: '16px',
                          fontSize: '0.875rem', // reduce font size
                          padding: '4px 8px', // reduce padding
                          height: '43px', // set height to match the input fields
                        }}
                        >
                       Supprimer Contact
                      </Button>
                   )}
                 </Box>
                </Grid>
              </Grid>
              
              ))}
              <Grid container spacing={3} mb={3}>
                <Grid item lg={8} md={12} sm={12}>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleAddContact(groupIndex)}
                  >
                    Add Contact
                  </Button>
                </Grid>
               
                  
              </Grid>
              

            </div>
          ))}

            <Button
              variant="contained"
              onClick={handleAddGroup}  
              >
              Add Responsable
            </Button>

         
        </form>
      </ParentCard>
    </div>
  );
};

export default AddGroup;




