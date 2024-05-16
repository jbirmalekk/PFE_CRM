import React, { useState, useEffect } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Snackbar from '@mui/material/Snackbar';
import CustomTextField from '../../../forms/theme-elements/CustomTextField';
import CustomFormLabel from '../../../forms/theme-elements/CustomFormLabel';
import ParentCard from '../../../shared/ParentCard';
import { useRouter } from 'next/navigation';
import { useSelector } from "@/store/hooks";
import { useDispatch } from 'react-redux';
import Link from 'next/link';
import { updateGroup, fetchGroupDataById, selectOpenSnack, setOpenSnack, selectUpdateSuccess, setUpdateSuccess } from '@/store/apps/group/GroupSlice';
import { fetchModules } from '@/store/apps/module/ModuleSlice';
import { fetchPermissions } from '@/store/apps/permission/PermissionSlice';
import { MenuItem, FormControl, InputLabel, Select, ListItem, FormControlLabel, Checkbox, List, ListItemText } from '@mui/material';

const GroupUpdate = (id: string) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const label = useSelector(state => state.groupReducer.label);
  const categorieId = useSelector(state => state.groupReducer.categorieId);
  const permissionId = useSelector(state => state.groupReducer.permissionId);

  const [labelState, setLabelState] = useState('');
  const [categorieIdState, setCategorieIdState] = useState('');
  const [permissionIdState, setPermissionIdState] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState({});
  
  const [labelError, setLabelError] = useState(false);
  
  const group = useSelector(state => state.groupReducer.groups);
  const modules = useSelector(state => state.moduleReducer.modules);
  const permissions = useSelector(state => state.permissionReducer.permissions);
  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);
  const [snackMsg, setSnackMsg] = useState('');

  useEffect(()=>{
    if(!id)return
    console.log('id inside update user', id)
  },[id])

  useEffect(() => {
    if (!id ) return;
    const fetchGroupData = async () => {
      try {
        const resultAction = dispatch(fetchGroupDataById(id.id));
        const result: any = await resultAction;
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      }
    };
  
    fetchGroupData();
  }, [id]);

  useEffect(() => {
    if (group) {
      setLabelState(group.label);
      setCategorieIdState(group.categorieId);
      const initialPermissions = {};
      group.permissions.forEach(permissionId => {
        initialPermissions[permissionId] = true;
      });
      setSelectedPermissions(initialPermissions);
    }
  }, [group]);

  useEffect(() => {
    const fetchModule = async () => {
      try {
        const resultAction = dispatch(fetchModules())
        const result : any = await resultAction
      } catch (error) {
      }
    }
    fetchModule()
    
  }, []);

  useEffect(() => {
    const fetchPermission = async () => {
      try {
        const resultAction = dispatch(fetchPermissions())
        const result : any = await resultAction
      } catch (error) {
      }
    }
    fetchPermission()
    
  }, []);

  useEffect(() => {
    if (!label) 
      setLabelState(label);
  }, [label]);

 

  useEffect(() => {
    if (!permissionId) 
      setPermissionIdState(permissionId);
  }, [permissionId]);

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      await dispatch(updateGroup({ 
        groupId: id.id, 
        groupData: {
          label: labelState,
          permissionId: permissionIdState,
          loading: false,
          error: null,
          openSnack: false,
          snackMsg: '',
          updateSuccess: false,
        } 
      }));
      router.push('/apps/user-profile2/groups');
    } catch (error) {
      console.error('Failed to update group:', error);
    }
  };

  const validateForm = () => {
    let valid = true;
    if (labelState.trim().length < 3) {
      setLabelError(true);
      valid = false;
    } else {
      setLabelError(false);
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
            <Link href="/apps/user-profile2/groups">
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
        <Alert severity="info">Group details</Alert>
        <form>
        <Grid container spacing={3} mb={3}>
          <Grid item lg={6} md={12} sm={12}>
            <CustomFormLabel htmlFor="label-text">Label</CustomFormLabel>
            <CustomTextField
              id="label-text"
              variant="outlined"
              fullWidth
              value={labelState}
              onChange={(e: { target: { value: React.SetStateAction<string>; }; }) => setLabelState(e.target.value)}
            />
          </Grid>
          <Grid item lg={6} md={12} sm={12}>
            <FormControl fullWidth>
              <InputLabel id="module-select-label">Module</InputLabel>
              <Select
                labelId="module-select-label"
                id="module-select"
                value={categorieIdState}
                onChange={(e) => setCategorieIdState(e.target.value)}
              >
                {modules.map(module => (
                  <MenuItem key={module._id} value={module._id}>
                    {module.Nom}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item lg={6} md={12} sm={12}>
            <FormControl fullWidth>
              <CustomFormLabel>Permissions</CustomFormLabel>
              {modules.map((module) => (
                <List key={module._id}>
                  <ListItem>
                    <ListItemText primary={module.Nom} primaryTypographyProps={{ style: { fontWeight: 'bold' } }}/>
                  </ListItem>
                  {permissions.map((permission) => (
                    <ListItem key={permission._id}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={selectedPermissions[permission._id] || false}
                            onChange={(e) => setSelectedPermissions({ ...selectedPermissions, [permission._id]: e.target.checked })}
                          />
                        }
                        label={`${permission.designation} (${permission.description})`} 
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

export default GroupUpdate;
