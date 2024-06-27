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
import { ListItem, FormControlLabel,FormControl , Checkbox, List, ListItemText } from '@mui/material';

const GroupUpdate = (id: string) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const label = useSelector(state => state.groupReducer.label);
  const permissionId = useSelector(state => state.groupReducer.permissionId);
  const groupData = useSelector(state => state.groupReducer.groups);
  const modules = useSelector(state => state.moduleReducer.modules);
  const permissions = useSelector(state => state.permissionReducer.permissions);
  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);

  const [labelState, setLabelState] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState({});
  const [labelError, setLabelError] = useState(false);
  const [categorieIdState, setCategorieIdState] = useState('');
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
        console.error('Failed to fetch group data:', error);
      }
    };
  
    fetchGroupData();
  }, [id]);

    //Fetch Group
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
    if (groupData) {
      setLabelState(groupData.label || '');
      setCategorieIdState(groupData.categorieId || '');
      if (groupData.permissions) {
        const initialPermissions = {};
        groupData.permissions.forEach(permissionId => {
          initialPermissions[permissionId] = true;
        });
        setSelectedPermissions(initialPermissions);
      }
    }
  }, [groupData]);

  useEffect(() => {
    if (label) {
      setLabelState(label);
    }
  }, [label]);

  useEffect(() => {
    if (permissionId) {
      const initialPermissions = {};
      permissionId.forEach(id => {
        initialPermissions[id] = true;
      });
      setSelectedPermissions(initialPermissions);
    }
  }, [permissionId]);

  const handlePermissionChange = (permissionId) => (event) => {
    setSelectedPermissions({
      ...selectedPermissions,
      [permissionId]: event.target.checked
    });
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const permissionsArray = Object.keys(selectedPermissions).filter(permissionId => selectedPermissions[permissionId]);
      await dispatch(updateGroup({ 
        groupId: id, 
        groupData: {
          label: labelState,
          permissions: permissionsArray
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

  const categorizedPermissions = permissions.reduce((acc, permission) => {
    permission.categorie.forEach(category => {
      if (!acc[category._id]) {
        acc[category._id] = { ...category, permissions: [] };
      }
      acc[category._id].permissions.push(permission);
    });
    return acc;
  }, {});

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
                error={labelError}
                helperText={labelError ? 'Label must contain at least 3 characters' : ''}
              />
            </Grid>
          </Grid>
          <Grid container spacing={3} mb={3}>
            <Grid item lg={12} md={12} sm={12}>
              <FormControl fullWidth>
                <CustomFormLabel>Permissions</CustomFormLabel>
                {Object.values(categorizedPermissions).map((category) => (
                  <List key={category._id}>
                    <ListItem>
                      <ListItemText primary={category.Nom} primaryTypographyProps={{ style: { fontWeight: 'bold' } }} />
                    </ListItem>
                    {category.permissions.map((permission) => (
                      <ListItem key={permission._id}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedPermissions[permission._id] || false}
                              onChange={handlePermissionChange(permission._id)}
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

export default GroupUpdate;