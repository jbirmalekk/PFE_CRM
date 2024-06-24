import React, { useState, useEffect } from 'react';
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
import Box from '@mui/material/Box';
import Link from 'next/link';
import { updateClient, fetchClientDataById, selectOpenSnack, setOpenSnack, selectUpdateSuccess, setUpdateSuccess, } from '@/store/apps/client/ClientSlice';

const ClientUpdate = ({ id }: { id: string }) => {
  const router = useRouter();

  const nom = useSelector((state) => state.clientReducer.nom);
  const prenom = useSelector((state) => state.clientReducer.prenom);
  const adresse = useSelector((state) => state.clientReducer.adresse);
  const email = useSelector((state) => state.clientReducer.email);
  const telephone = useSelector((state) => state.clientReducer.telephone);
  const entreprise = useSelector((state) => state.clientReducer.entreprise);
  const [groups, setGroups] = useState([
    {
      responsables: [{ nom: '', prenom: '', fonction: '', contacts: [{ type: '', contact: '' }] }],
    },
  ]);

  const [nomState, setNomState] = useState('');
  const [prenomState, setPrenomState] = useState('');
  const [adresseState, setAdresseState] = useState('');
  const [emailState, setEmailState] = useState('');
  const [telephoneState, setTelephoneState] = useState('');
  const [entrepriseState, setEntrepriseState] = useState('');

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

  useEffect(() => {
    if (!id) return;
    dispatch(fetchClientDataById(id));
  }, [id, dispatch]);

  useEffect(() => {
    if (!id) return;
    const fetchClientData = async () => {
      try {
        const resultAction = await dispatch(fetchClientDataById(id));
        const result = resultAction.payload;
        if (result) {
          const clientData = result.data.client;
          setNomState(clientData.nom);
          setPrenomState(clientData.prenom);
          setAdresseState(clientData.adresse);
          setEmailState(clientData.email);
          setTelephoneState(clientData.telephone);
          setEntrepriseState(clientData.entreprise);

          // Récupérer les responsables et les contacts du client
          const responsables = result.data.responsables;

          // Initialiser les données des responsables et des contacts
          setGroups(responsables.map(responsable => ({
            responsables: [{
              ...responsable,
              contacts: responsable.contacts || [{ type: '', contact: '' }]
            }]
          })));
        }
      } catch (error) {
        console.error('Failed to fetch client data:', error);
      }
    };

    fetchClientData();
  }, [id, dispatch]);


  const handleAddGroup = () => {
    setGroups([...groups, { responsables: [{ nom: '', prenom: '', fonction: '', contacts: [{ type: '', contact: '' }] }] }]);
  };

  const handleAddContact = (groupIndex: number) => {
    const newGroups = [...groups];
    newGroups[groupIndex].responsables[0].contacts.push({ type: '', contact: '' });
    setGroups(newGroups);
  };

  const handleResponsableChange = (groupIndex: number, field: string, value: any) => {
    const newGroups = [...groups];
    newGroups[groupIndex].responsables[0][field] = value;
    setGroups(newGroups);
  };

  const handleContactChange = (groupIndex: number, contactIndex: number, field: string, value: any) => {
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

  useEffect(() => {
    if (!nom) return;
    setNomState(nom);
  }, [nom]);

  useEffect(() => {
    if (!prenom) return;
    setPrenomState(prenom);
  }, [prenom]);

  useEffect(() => {
    if (!adresse) return;
    setAdresseState(adresse);
  }, [adresse]);

  useEffect(() => {
    if (!email) return;
    setEmailState(email);
  }, [email]);

  useEffect(() => {
    if (!telephone) return;
    setTelephoneState(telephone);
  }, [telephone]);

  useEffect(() => {
    if (!entreprise) return;
    setEntrepriseState(entreprise);
  }, [entreprise]);

  useEffect(() => {
    if (!id) return;
    console.log('id', id

    )
  },
    [id]);

  const handleSubmit = async (event: { preventDefault: () => void; }) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }
    try {
      if (!id) {
        console.error('Client ID is undefined');
        return;
      }

      // Get responsables data from state
      const responsablesData = groups.map((group) => group.responsables[0]);

      await dispatch(
        updateClient({
          clientId: id,
          clientData: {
            nom: nomState,
            prenom: prenomState,
            adresse: adresseState,
            email: emailState,
            telephone: telephoneState,
            entreprise: entrepriseState,
            responsables: responsablesData,
          },
        })
      );
      router.push('/apps/client-profile/client');
      console.log('client updated successfully.');
    } catch (error) {
      console.error('Failed to update client:', error);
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

    if (prenomState.trim().length < 3) {
      setPrenomError(true);
      valid = false;
    } else {
      setPrenomError(false);
    }

    if (adresseState.trim().length < 3) {
      setAdresseError(true);
      valid = false;
    } else {
      setAdresseError(false);
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(emailState)) {
      setEmailError(true);
      valid = false;
    } else {
      setEmailError(false);
    }

    if (telephoneState.trim().length < 8) {
      setTelephoneError(true);
      valid = false;
    } else {
      setTelephoneError(false);
    }

    if (entrepriseState.trim().length < 3) {
      setEntrepriseError(true);
      valid = false;
    } else {
      setEntrepriseError(false);
    }

    return valid;
  };

  const handleUpdateSuccessClose = () => {
    dispatch(setUpdateSuccess(false));
  };

  return (
    <div>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={updateSuccess}
        autoHideDuration={5000}
        onClose={handleUpdateSuccessClose}
      >
        <Alert severity="success">Les informations sont modifiées avec succès</Alert>
      </Snackbar>
      <ParentCard
        title="Client Information"
        footer={
          <>
            <Link href="/apps/client-profile/client">
              <Button variant="contained" color="error" sx={{ mr: 1 }}>
                Annuler
              </Button>
            </Link>
            <Button
              variant="contained"
              type="submit"
              style={{ backgroundColor: 'green' }}
              onClick={handleSubmit}
              color="primary"
            >
              Mettre à jour
            </Button>
          </>
        }
      >
        <Alert severity="info">Détails du client</Alert>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="nom-text">Nom</CustomFormLabel>
              <CustomTextField
                id="nom-text"
                variant="outlined"
                fullWidth
                value={nomState}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setNomState(e.target.value)}
                error={nomError}
                helperText={nomError ? 'Le nom doit contenir au moins 3 caractères' : ''}
              />
            </Grid>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="prenom-text">Prénom</CustomFormLabel>
              <CustomTextField
                id="prenom-text"
                variant="outlined"
                fullWidth
                value={prenomState}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setPrenomState(e.target.value)}
                error={prenomError}
                helperText={prenomError ? 'Le prénom doit contenir au moins 3 caractères' : ''}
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
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setAdresseState(e.target.value)}
                error={adresseError}
                helperText={adresseError ? 'L\'adresse doit contenir au moins 3 caractères' : ''}
              />
            </Grid>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="email-text">Email</CustomFormLabel>
              <CustomTextField
                id="email-text"
                variant="outlined"
                fullWidth
                value={emailState}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setEmailState(e.target.value)}
                error={emailError}
                helperText={emailError ? 'Format d\'email invalide' : ''}
              />
            </Grid>
          </Grid>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="telephone-text">Téléphone</CustomFormLabel>
              <CustomTextField
                id="telephone-text"
                variant="outlined"
                fullWidth
                value={telephoneState}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setTelephoneState(e.target.value)}
                error={telephoneError}
                helperText={telephoneError ? 'Le téléphone doit contenir au moins 8 caractères' : ''}
              />
            </Grid>
            <Grid item lg={6} md={12} sm={12}>
              <CustomFormLabel htmlFor="entreprise-text">Entreprise</CustomFormLabel>
              <CustomTextField
                id="entreprise-text"
                variant="outlined"
                fullWidth
                value={entrepriseState}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setEntrepriseState(e.target.value)}
                error={entrepriseError}
                helperText={entrepriseError ? 'L\'entreprise doit contenir au moins 3 caractères' : ''}
              />
            </Grid>
          </Grid>
          {groups.map((group, groupIndex) => (
            <div key={groupIndex}>
              <Alert severity="info">Détail Responsable {groupIndex + 1}</Alert>
              {group.responsables.map((responsable, index) => (
                <Grid container spacing={3} mb={3} key={index}>
                  <Grid item lg={4} md={6} sm={12}>
                    <CustomFormLabel htmlFor={`responsable-nom-${groupIndex}`}>Nom</CustomFormLabel>
                    <CustomTextField
                      id={`responsable-nom-${groupIndex}`}
                      variant="outlined"
                      fullWidth
                      value={responsable.nom}
                      onChange={(e: { target: { value: any; }; }) => handleResponsableChange(groupIndex, 'nom', e.target.value)}
                    />
                  </Grid>
                  <Grid item lg={4} md={6} sm={12}>
                    <CustomFormLabel htmlFor={`responsable-prenom-${groupIndex}`}>Prénom</CustomFormLabel>
                    <CustomTextField
                      id={`responsable-prenom-${groupIndex}`}
                      variant="outlined"
                      fullWidth
                      value={responsable.prenom}
                      onChange={(e: { target: { value: any; }; }) => handleResponsableChange(groupIndex, 'prenom', e.target.value)}
                    />
                  </Grid>
                  <Grid item lg={4} md={12} sm={12}>
                    <CustomFormLabel htmlFor={`responsable-fonction-${groupIndex}`}>Fonction</CustomFormLabel>
                    <CustomTextField
                      id={`responsable-fonction-${groupIndex}`}
                      variant="outlined"
                      fullWidth
                      value={responsable.fonction}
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
              {group.responsables[0].contacts.map((contact, contactIndex) => (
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
                    Ajouter Contact
                  </Button>
                </Grid>
              </Grid>
            </div>
          ))}
          <Button
            variant="contained"
            onClick={handleAddGroup}
          >
            Ajouter Responsable
          </Button>
        </form>
      </ParentCard>
    </div>
  );
};

export default ClientUpdate;
