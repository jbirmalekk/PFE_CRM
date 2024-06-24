import React, { useState, useEffect } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Snackbar from '@mui/material/Snackbar';
import CustomTextField from '../../../forms/theme-elements/CustomTextField';
import CustomFormLabel from '../../../forms/theme-elements/CustomFormLabel';
import ParentCard from '../../shared/ParentCard';
import { useRouter } from 'next/navigation';
import { useSelector } from "@/store/hooks";
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import { updateEvent, fetchEventDataById, selectOpenSnack, setOpenSnack, selectUpdateSuccess, setUpdateSuccess } from '@/store/apps/event/EventSlice';
import { ListItem, FormControlLabel,FormControl , Checkbox, List, ListItemText, TextField } from '@mui/material';

const EventUpdate = (id: string) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const eventDetails = useSelector(state => state.eventReducer.events);
  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);

  const [designationEvState, setDesignationEvState] = useState('');
  const [descriptionEvState, setDescriptionEvState] = useState('')
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [heureDebut, setHeureDebut] = useState('');
  const [heureFin, setHeureFin] = useState('');
  const [designationEvError, setDesignationEvError] = useState(false);
  const [descriptionEvError, setDescriptionEvError] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  useEffect(()=>{
    if(!id)return
    console.log('id inside update user', id)
  },[id])

  useEffect(() => {
    if (!id ) return;
    const fetchEventData = async () => {
        try {
          const resultAction = await dispatch(fetchEventDataById(id));
          const result = await resultAction;
          if (result.payload) {
            setDesignationEvState(result.payload.designationEv || '');
            setDescriptionEvState(result.payload.descriptionEv || '');
            setDateDebut(result.payload.dateDebut || '');
            setDateFin(result.payload.dateFin || '');
            setHeureDebut(result.payload.heureDebut || '');
            setHeureFin(result.payload.heureFin || '');
          }
        } catch (error) {
          console.error('Failed to fetch event data:', error);
        }
      };
  
      fetchEventData();
  }, [id]);

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
     
      await dispatch(updateEvent({ 
        eventId: id, 
        eventData: {
          designationEv: designationEvState,
          descriptionEv: descriptionEvState,
          dateDebut,
          dateFin,
          heureDebut,
          heureFin,
        } 
      }));
      router.push('/apps/event/event');
    } catch (error) {
      console.error('Failed to update group:', error);
    }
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

 

  const handleUpdateSuccessClose = () => {
    dispatch(setUpdateSuccess(false));
  };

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
      <ParentCard
        title="Group Information"
        footer={
          <>
            <Link href="/apps/event/event">
              <Button variant="contained" color="error" sx={{ mr: 1 }}>
                Cancel
              </Button>
            </Link>
            <Button 
              variant="contained" 
              type="submit" 
              style={{ backgroundColor: 'green' }}
              onClick={handleSubmit}
              color="primary"
            >
              Update
            </Button>
          </>
        }
      >
        <Alert severity="info">Event details</Alert>
        <form>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={6} md={6} sm={12}>
            <CustomFormLabel htmlFor="designationEv-text">Designation</CustomFormLabel>
              <TextField
                id="designationEv-text"
                variant="outlined"
                fullWidth
                value={designationEvState}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setDesignationEvState(e.target.value)}
                error={designationEvError}
                helperText={designationEvError ? 'Designation must contain at least 3 characters' : ''}
              />
            </Grid>
            <Grid item lg={6} md={6} sm={12}>
            <CustomFormLabel htmlFor="designationEv-text">Description</CustomFormLabel>
              <TextField
                id="designationEv-text"
                variant="outlined"
                fullWidth
                value={descriptionEvState}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setDescriptionEvState(e.target.value)}
                error={descriptionEvError}
                helperText={descriptionEvError ? 'Description must contain at least 3 characters' : ''}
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


export default EventUpdate;