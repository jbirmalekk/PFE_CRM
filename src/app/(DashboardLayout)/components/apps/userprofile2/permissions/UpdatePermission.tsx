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
import { fetchModules } from '@/store/apps/module/ModuleSlice'; 
import { InputLabel, MenuItem, FormControl, Select} from '@mui/material'; 
import { useRouter } from 'next/navigation';
import { useSelector } from "@/store/hooks";
import { useDispatch } from 'react-redux';

import Link from 'next/link';
import { updatePermission ,fetchPermissionDataById, selectOpenSnack,setOpenSnack, selectUpdateSuccess,setUpdateSuccess, } from '@/store/apps/permission/PermissionSlice';

const PermissionUpdate = (id: string) => {
  const router = useRouter()

  const designation = useSelector((state => state.permissionReducer.designation))
  const description = useSelector((state => state.permissionReducer.description))
  const active = useSelector((state => state.permissionReducer.active))
  const categorieId = useSelector((state) => state.permissionReducer.categorieId);
  const [categorieIdState, setCategorieIdState] = useState('')
  
  const [designationState, setDesignationState] = useState('');
  const [descriptionState, setDescriptionState] = useState('');
  const [activeState, setActiveState] = useState(true);
  
  const [designationError, setDesignationError] = useState(false);
  const [descriptionError, setDescriptionError] = useState(false);

  const categories = useSelector((state) => state.moduleReducer.modules);

  const openSnack = useSelector(selectOpenSnack);
  const updateSuccess = useSelector(selectUpdateSuccess);
  const [snackMsg, setSnackMsg] = useState('');
  const dispatch = useDispatch();


  useEffect(()=>{
    if(!id)return
    console.log('id inside update user', id)
  },[id])

  useEffect(() => {
    if (!id ) return;
    const fetchPermissionData = async () => {
      try {
        const resultAction = dispatch(fetchPermissionDataById(id.id));
        const result: any = await resultAction;
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      }
    };
  
    fetchPermissionData();
  }, [id]);

      //Fetch Module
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
    if(!designation)return
    console.log('firstname', designation)
    setDesignationState(designation);
  }, [designation]);

  useEffect(() => {
    if(!description)return
    setDescriptionState(description);
  }, [description]);

  useEffect(() => {
    if(!categorieId)return
    setCategorieIdState(categorieId);
    console.log('categorieId', categorieId)
  }, [categorieId]);

  useEffect(() => {
    if(!active)return
    setActiveState(active);
  }, [active]);


  // useEffect(() => {
  //   // Si l'ID de la catégorie de la permission est défini et que les catégories sont disponibles
  //   if (categorieId && categories.length > 0) {
  //     const selectedCategory = categories.find(category => category._id === categorieId);
  //     // Si la catégorie sélectionnée est trouvée, mettez à jour son ID dans l'état
  //     if (selectedCategory) {
  //       console.log('first', first)
  //       setCategorieState(selectedCategory._id);
  //     }
  //   }
  // }, [categorieId, categories]);
 
 



  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }
    
      try {
        await dispatch(updatePermission({ 
          permissionId: id.id, 
          permissionData: {
            designation: designationState,
            description: descriptionState,
            active: activeState, 
            categorieId:categorieIdState,
            loading: false,
            error: null,
            openSnack: false,
            snackMsg: '',
            updateSuccess: false,
          } 
        }));
        
        router.push('/apps/user-profile2/permissions');
          
        console.log('Permission updated successfully.');
      } catch (error) {
        console.error('Failed to update permission:', error);
      }
 
    
  };
  
  const validateForm = () => {
    let valid = true;
  
    // Vérifier que le prénom contient au moins 3 caractères
    if (designationState.trim().length < 3) {
      setDesignationError(true);
      valid = false;
    } else {
      setDesignationError(false);
    }
  
    // Vérifier que le nom de famille contient au moins 3 caractères
    if (descriptionState.trim().length < 3) {
      setDescriptionError(true);
      valid = false;
    } else {
      setDescriptionError(false);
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
        autoHideDuration={4000}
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
        title="User Information"
        footer={
          <>
            <Link href="/apps/user-profile2/permissions">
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
        <Alert severity="info">Permission details</Alert>
              <form>
                <Grid container spacing={3} mb={3}>
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel htmlFor="designation-text">Designation</CustomFormLabel>
                  <CustomTextField
                   id="designation-text"
                   variant="outlined"
                   fullWidth
                   value={designationState}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDesignationState(e.target.value)}
                   error={designationError}
                   helperText={designationError ? 'Designation is required' : ''}
                  />
                  </Grid>
    

    
                  <Grid item lg={6} md={12} sm={12}>
                   <CustomFormLabel htmlFor="description-text">Description</CustomFormLabel>
                   <CustomTextField
                      id="description-text"
                      variant="outlined"
                      fullWidth
                      value={descriptionState}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescriptionState(e.target.value)}
                      error={descriptionError}
                      helperText={descriptionError ? 'Description is required' : ''}
                    />
                  </Grid>
              
                  <Grid item lg={6} md={12} sm={12}>
                  <CustomFormLabel>Active</CustomFormLabel>
                <div>
                  <input
                    type="radio"
                    id="active-yes"
                    name="active"
                    value="yes"
                    checked={activeState}
                    onChange={() => setActiveState(true)}
                  />
                  <label htmlFor="active-yes">Oui</label>
                </div>
                <div>
                  <input
                    type="radio"
                    id="active-no"
                    name="active"
                    value="no"
                    checked={!activeState}
                    onChange={() => setActiveState(false)}
                  />
                  <label htmlFor="active-no">Non</label>
                </div>
                </Grid>

                
              <Grid item lg={6} md={12} sm={12}>
                <FormControl fullWidth>
                  <InputLabel id="category-select-label">Module</InputLabel>
                  <Select
                    labelId="category-select-label"
                    id="category-select"
                    value={categorieIdState}
                    onChange={(e) => setCategorieIdState(e.target.value)}
                    label="Module" // Ajout d'un label pour l'accessibilité
                  >
                    {categories.map((category: { _id: React.Key | readonly string[] | null | undefined; Nom: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | React.PromiseLikeOfReactNode | Iterable<React.ReactNode> | null | undefined; }) => (
                      <MenuItem key={category._id} value={category._id} selected={category._id === categorieIdState}>
                        {category.Nom}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

                
                </Grid>
              </form>
              
               
             
            </>
          </ParentCard>
    </div>
  );
    
    
   
  };

export default PermissionUpdate;
