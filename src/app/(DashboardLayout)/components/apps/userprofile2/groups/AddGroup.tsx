import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Button, Grid, MenuItem,
  Select, FormControl, InputLabel, Snackbar, Alert, Checkbox, ListItemText, List, ListItem, ListItemSecondaryAction,
  FormControlLabel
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
import ParentCard from '../../../shared/ParentCard';

const AddGroup = () => {
  const [label, setLabel] = useState('');
  const [labelError, setLabelError] = useState(false);
  const [selectedModules, setSelectedModules] = useState({});
  const [selectedPermissions, setSelectedPermissions] = useState({});

  const permissions = useSelector(selectPermissions);
  const categories = useSelector((state) => state.moduleReducer.modules);
  const openSnack = useSelector(selectOpenSnack);
  const snackMsg = useSelector(selectSnackMsg);
  const updateSuccess = useSelector(selectUpdateSuccess);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      await dispatch(fetchModules());
      await dispatch(fetchPermissions());
    };
    fetchData();
  }, [dispatch]);

  useEffect(() => {
    console.log("Permissions: ", permissions);
  }, [permissions]);

  const handleModuleChange = (moduleId: any) => (event: { target: { checked: any; }; }) => {
    setSelectedModules({ ...selectedModules, [moduleId]: event.target.checked });
  };

  const handlePermissionChange = (moduleId: React.Key | null | undefined, permissionId: string) => (event: { target: { checked: any; }; }) => {
    setSelectedPermissions({
      ...selectedPermissions,
      [moduleId]: { ...selectedPermissions[moduleId], [permissionId]: event.target.checked }
    });
  };

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
  
    if (!validateForm()) {
      return;
    }
  
    try {
      const permissionsArray = [];
      for (const moduleId in selectedPermissions) {
        for (const permissionId in selectedPermissions[moduleId]) {
          if (selectedPermissions[moduleId][permissionId]) {
            permissionsArray.push(permissionId);
          }
        }
      }
  
      const body = { label, permissionId: permissionsArray };
      const headers = { 'Content-Type': 'application/json' };
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/group/createGroup`, body, { headers });
  
      if (response.status === 201) {
        dispatch(setUpdateSuccess(true));
        window.location.href = '/apps/user-profile2/groups';
      } else {
        const { data } = response;
        if (data.error === 'validation_error') {
          const { errors } = data;
          setLabelError(!!errors.label);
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
    if (label.trim().length < 3) {
      setLabelError(true);
      valid = false;
    } else {
      setLabelError(false);
    }
    return valid;
  };

  const categorizedPermissions = permissions.reduce((acc, permission) => {
    permission.categorie.forEach((category: { _id: string | number; }) => {
      if (!acc[category._id]) {
        acc[category._id] = { ...category, permissions: [] };
      }
      acc[category._id].permissions.push(permission);
    });
    return acc;
  }, {});
  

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
        title="Group Information"
        footer={
          <>
            <Link href="/apps/user-profile2/groups">
              <Button variant="contained" color="error" sx={{ mr: 1 }}>Cancel</Button>
            </Link>
            <Button variant="contained" type="submit" style={{ backgroundColor: 'green' }} onClick={handleSubmit} color="primary">
              Add Group
            </Button>
          </>
        }
      >
        <Alert severity="info">Group details</Alert>
        <form>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={12} md={12} sm={12}>
              <CustomFormLabel htmlFor="designation-text">Label</CustomFormLabel>
              <CustomTextField
                id="designation-text"
                variant="outlined"
                fullWidth
                value={label}
                onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setLabel(e.target.value)}
                error={labelError}
                helperText={labelError ? 'Label is required' : ''}
              />
            </Grid>
          </Grid>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={6} md={12} sm={12}>
              <FormControl fullWidth>
                <CustomFormLabel>Permissions</CustomFormLabel>
                {Object.values(categorizedPermissions).map((category) => (
               <List key={category._id}>
                 <ListItem>
                   <ListItemText primary={category.Nom} primaryTypographyProps={{ style: { fontWeight: 'bold' } }}/>
                 </ListItem>
                  {category.permissions.map((permission) => (
                 <ListItem key={permission._id}>
                  <FormControlLabel
                  control={
                 <Checkbox
                   checked={selectedPermissions[category._id]?.[permission._id] || false}
                   onChange={handlePermissionChange(category._id, permission._id)}
                  />
                 }
                 label={permission.designation} 
                  />
                 </ListItem>
                 ))}
                </List>
              ))}
              </FormControl>
            </Grid>
          </Grid>
        </form>
      </ParentCard>
    </div>
  );
};

export default AddGroup;
