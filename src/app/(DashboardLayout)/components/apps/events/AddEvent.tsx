import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Button, Grid, MenuItem,
  Select, FormControl, InputLabel, Snackbar, Alert, Checkbox, ListItemText, List, ListItem, ListItemSecondaryAction,
  FormControlLabel,
  TextField
} from '@mui/material';
import axios from 'axios';
import Link from 'next/link';
import CustomTextField from '../../../forms/theme-elements/CustomTextField';
import CustomFormLabel from '../../../forms/theme-elements/CustomFormLabel';
import { fetchModules } from '@/store/apps/module/ModuleSlice';
import {
  fetchPermissions,
  selectPermissions,
  setOpenSnack,
  setUpdateSuccess,
  selectOpenSnack,
  selectSnackMsg,
  selectUpdateSuccess
} from '@/store/apps/permission/PermissionSlice';
import { useRouter } from 'next/navigation';
import ParentCard from '../../shared/ParentCard';

const AddEvent = () => {
  const [designationEv, setDesignationEv] = useState('');
  const [designationEvError, setDesignationEvError] = useState(false);
  const [descriptionEv, setDescriptionEv] = useState('');
  const [descriptionEvError, setDescriptionEvError] = useState(false);
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [heureDebut, setHeureDebut] = useState('');
  const [heureFin, setHeureFin] = useState('');
  const openSnack = useSelector(selectOpenSnack);
  const snackMsg = useSelector(selectSnackMsg);
  const updateSuccess = useSelector(selectUpdateSuccess);
  const dispatch = useDispatch();


  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
  
    if (!validateForm()) {
      return;
    }
  
    try {
     
  
      const body = { designationEv, descriptionEv , dateDebut, dateFin, heureDebut, heureFin };
      const headers = { 'Content-Type': 'application/json' };
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/evenement/createevenement`, body, { headers });
  
      if (response.status === 201) {
        dispatch(setUpdateSuccess(true));
        window.location.href = '/apps/event/event';
      } else {
        const { data } = response;
        if (data.error === 'validation_error') {
          const { errors } = data;
          setDesignationEvError(!!errors.designationEv);
          setDescriptionEvError(!!errors.descriptionEv);
        } else {
          console.error('Error during registration:', data.error);
        }
      }
    } catch (error) {
      console.error('Error during registration:', error);
    }
  };
  
  const handleSnackClose = () => {
    dispatch(setOpenSnack({ openSnack: false, snackMsg: '' }));
  };

  const validateForm = () => {
    let valid = true;
    if (designationEv.trim().length < 3) {
      setDesignationEvError(true);
      valid = false;
    } else {
      setDesignationEvError(false);
    }
    return valid;
  };

 
  

  return (
    <div>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnack}
        autoHideDuration={5000}
        onClose={handleSnackClose}
      >
        <Alert severity="success">{snackMsg}</Alert>
      </Snackbar>
      <ParentCard
        title="Event Information"
        footer={
          <>
            <Link href="/apps/event/event">
              <Button variant="contained" color="error" sx={{ mr: 1 }}>Cancel</Button>
            </Link>
            <Button variant="contained" type="submit" style={{ backgroundColor: 'green' }} onClick={handleSubmit} color="primary">
              Add Event
            </Button>
          </>
        }
      >
        <Alert severity="info">Event details</Alert>
        <form>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={6} md={6} sm={12}>
              <CustomFormLabel htmlFor="designationEv-text">Designation</CustomFormLabel>
              <CustomTextField
                id="designationEv-text"
                variant="outlined"
                fullWidth
                value={designationEv}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setDesignationEv(e.target.value)}
                error={designationEvError}
                helperText={designationEvError ? 'Designation is required' : ''}
              />
            </Grid>
            <Grid item lg={6} md={6} sm={12}>
              <CustomFormLabel htmlFor="descriptionEv-text">Description</CustomFormLabel>
              <CustomTextField
                id="descriptionEv-text"
                variant="outlined"
                fullWidth
                value={descriptionEv}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setDescriptionEv(e.target.value)}
                error={descriptionEvError}
                helperText={descriptionEvError ? 'Description is required' : ''}
              />
            </Grid>
            <Grid item lg={6} md={6} sm={12}>
              <CustomFormLabel htmlFor="dateDebut-text">Start Date</CustomFormLabel>
              <TextField
                id="dateDebut-text"
                type="date"
                variant="outlined"
                fullWidth
                value={dateDebut}
                onChange={(e) => setDateDebut(e.target.value)}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item lg={6} md={6} sm={12}>
              <CustomFormLabel htmlFor="dateFin-text">End Date</CustomFormLabel>
              <TextField
                id="dateFin-text"
                type="date"
                variant="outlined"
                fullWidth
                value={dateFin}
                onChange={(e) => setDateFin(e.target.value)}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item lg={6} md={6} sm={12}>
              <CustomFormLabel htmlFor="heureDebut-text">Start Time</CustomFormLabel>
              <TextField
                id="heureDebut-text"
                type="time"
                variant="outlined"
                fullWidth
                value={heureDebut}
                onChange={(e) => setHeureDebut(e.target.value)}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item lg={6} md={6} sm={12}>
              <CustomFormLabel htmlFor="heureFin-text">End Time</CustomFormLabel>
              <TextField
                id="heureFin-text"
                type="time"
                variant="outlined"
                fullWidth
                value={heureFin}
                onChange={(e) => setHeureFin(e.target.value)}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
          </Grid>
         
        </form>
      </ParentCard>
    </div>
  );
};

export default AddEvent;
