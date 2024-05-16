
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
import { fetchModules } from '@/store/apps/module/ModuleSlice'; 
import { InputLabel, MenuItem, FormControl, Select} from '@mui/material'; 
  
const AddPermission = () => {
   
  const [designation, setDesignation] = useState('');
  const [description, setDescription] = useState('');
  const [active, setActive] = useState(true);
  const [categorieId, setCategorieId] = useState('');

  const [message, setMessage] = useState('');
  const [designationError, setDesignationError] = useState(false);
  const [descriptionError, setDescriptionError] = useState(false);
  const categories = useSelector((state) => state.moduleReducer.modules);
  const router = useRouter();
  const dispatch = useDispatch();

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();

    console.log('Submitting form with the following data:', {
      designation,
      description,
      active,
      categorieId,
      message
    });
    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }
    try {
      // Send a POST request to your server with the permission's data
      const body = JSON.stringify({
        designation,
        description,
        active,
        categorieId,
      })
      const headers = { 'Content-Type': 'application/json' }
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/permission/createPermission`, body, {
        headers: headers,
      });
      console.log('response', response.status)
      if (response.status ===201) {
      //   // Redirect the user to the login page after successful registration
        router.push('/apps/user-profile2/permissions');
      } else {
        const { data } = response;
        if (data.error === 'validation_error') {
          const { errors } = data;
          // Reset error states before updating them
          setDesignationError(false);
          setDescriptionError(false);
          if (errors.designation) {
            setDesignationError(true);
          }
          if (errors.description) {
            setDescriptionError(true);
          }
        
        } else {
          console.error('Error during registration:', data.error);
        }
      }
    } catch (error) {
      console.error('Error during registration:', error);
    }
  };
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


  const validateForm = () => {
    let valid = true;

    // First name validation
    if (designation.trim().length < 3) {
      console.log('designation must contain at least 3 characters')
      setDesignationError(true);
      valid = false;
    } else {
      setDesignationError(false);
    }

    // Last name validation
    if (description.trim().length < 3) {
      console.log('lastname must contain at least 3 characters')
      setDescriptionError(true);
      valid = false;
    } else {
      setDescriptionError(false);
    }


    return valid;
  };
 

    return (
        <div>
          
         {/* ------------------------------------------------------------------------------------------------ */}
          {/* Basic Checkbox */}
          {/* ------------------------------------------------------------------------------------------------ */}
          <ParentCard
            title="Permission Information"
            footer={
              <>
                <Link href="/apps/user-profile2/permissions"><Button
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
                  Add Permission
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
                   value={designation}
                   onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDesignation(e.target.value)}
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
                      value={description}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDescription(e.target.value)}
                      error={descriptionError}
                      helperText={descriptionError ? 'Description is required' : ''}
                    />
                  </Grid>
              
                  <Grid item lg={6} md={12} sm={12}>
                   <CustomFormLabel>Active</CustomFormLabel>
                   <div style={{ display: 'flex' }}>
                     <div style={{ marginRight: '10px' }}>
                        <input
                        type="radio"
                        id="active-yes"
                        name="active"
                        value="yes"
                        checked={active}
                        onChange={() => setActive(true)}
                      />
                       <label htmlFor="active-yes">Oui</label>
                      </div>
                    <div>
                     <input
                     type="radio"
                     id="active-no"
                     name="active"
                     value="no"
                     checked={!active}
                     onChange={() => setActive(false)}
                     />
                     <label htmlFor="active-no">Non</label>
                    </div>
                   </div>
                  </Grid>
                  
                  <Grid item lg={6} md={12} sm={12}>
                   <FormControl fullWidth>
                     <InputLabel id="category-select-label">Module</InputLabel>
                     <Select
                        labelId="category-select-label"
                        id="category-select"
                        value={categorieId}
                        onChange={(e) => setCategorieId(e.target.value)}
                        label="Module" // Ajout d'un label pour l'accessibilité
                      >
                       {categories.map((category: { _id: React.Key | readonly string[] | null | undefined; Nom: string | number | boolean | React.ReactElement<any, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | React.PromiseLikeOfReactNode | Iterable<React.ReactNode> | null | undefined; }) => (
                       <MenuItem key={category._id} value={category._id}>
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



export default AddPermission;