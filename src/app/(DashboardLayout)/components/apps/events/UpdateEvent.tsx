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

  const designationEv = useSelector(state => state.eventReducer.designationEv);
  const descriptionEv = useSelector(state => state.eventReducer.descriptionEv);
  const delai = useSelector(state => state.eventReducer.delai);
  const avancement = useSelector(state => state.eventReducer.avancement);
  const order = useSelector(state => state.eventReducer.order);
  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);

  const [designationEvState, setDesignationEvState] = useState('');
  const [descriptionEvState, setDescriptionEvState] = useState('')
  const [delaiState, setDelaiState] = useState('');
  const [avancementState, setAvancementState] = useState('');
  const [orderState, setOrderState] = useState('');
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
          const resultAction = dispatch(fetchEventDataById(id.id));
          const result: any = await resultAction;
         
        } catch (error) {
          console.error('Failed to fetch event data:', error);
        }
      };
  
      fetchEventData();
  }, [id]);

  useEffect(() => {
    if(!designationEv)return
    console.log('designationEv', designationEv)
    setDesignationEvState(designationEv);
  }, [designationEv]);
  
  useEffect(() => {
    if(!descriptionEv)return
    console.log('descriptionEv', descriptionEv)
    setDescriptionEvState(descriptionEv);
  }, [descriptionEv]);

  useEffect(() => {
    if(!order)return
    console.log('order', order)
    setOrderState(order);
  }, [order]);
  
  useEffect(() => {
    if(!delai)return
    console.log('delai', delai)
    setDelaiState(delai);
  }, [delai]);

  useEffect(() => {
    if(!avancement)return
    console.log('avancement', avancement)
    setAvancementState(avancement);
  }, [avancement]);

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
     
      await dispatch(updateEvent({ 
        eventId: id.id, 
        eventData: {
          designationEv: designationEvState,
          descriptionEv: descriptionEvState,
          delai: setDelaiState,
          avancement : setAvancementState,
          order : setOrderState,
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
              <CustomFormLabel htmlFor="delai-text">Delai</CustomFormLabel>
              <TextField
                id="delai-text"
                variant="outlined"
                fullWidth
                value={delaiState}
                onChange={(e) => setDelaiState(e.target.value)}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item lg={6} md={6} sm={12}>
              <CustomFormLabel htmlFor="avancement-text">Avancement</CustomFormLabel>
              <TextField
                id="avancement-text"
                variant="outlined"
                fullWidth
                value={avancementState}
                onChange={(e) => setAvancementState(e.target.value)}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item lg={6} md={6} sm={12}>
              <CustomFormLabel htmlFor="order-text">Order</CustomFormLabel>
              <TextField
                id="order-text"
                variant="outlined"
                fullWidth
                value={orderState}
                onChange={(e) => setOrderState(e.target.value)}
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