import axios from 'axios';
import { filter, map } from 'lodash';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '../../store';
import Cookies from 'js-cookie';
import { UUID } from 'crypto';
import { RootState } from '@/store/store';


interface PermissionListState {
  categorie: any;
  _id: UUID,
  designation: string,
  description: string,
  active: Boolean,
  categorieId:UUID,
 
  
}


interface PermissionState {
  loading: boolean;
  id:UUID,
  designation: string,
  description: string,
  active: Boolean,
  categorieId:UUID,
  error: string | null,
  openSnack: boolean,
  snackMsg: string,
  updateSuccess: boolean,
  permissions: PermissionListState[]
  
}

const initialState: PermissionState = {
  loading: false,
  id:"",
  designation: '',
  description: '',
  active: true,
  categorieId:"",
  error: null,
  openSnack: false,
  snackMsg: '',
  updateSuccess: false,
  permissions: [],
};


export const fetchPermissions = createAsyncThunk(
  'permission/fetchPermissions',
  async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/permission/getPermissions`);

      if (!response.data) {
        throw new Error('Failed to fetch permissions data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }

  }
);

export const fetchPermissionDataById = createAsyncThunk(
  'permission/fetchPermissionDataById',
  async (permissionId: UUID, thunkAPI) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/permission/${permissionId}`, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to fetch permission data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);



export const updatePermission = createAsyncThunk(
  'permission/updatePermissionData',
  async ({ permissionData, permissionId }: { permissionData: PermissionState, permissionId: UUID }, thunkAPI) => {
    try {
      console.log('permissionData', permissionData)
      const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/permission/updateOnePermission/${permissionId}`, permissionData, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to update permission data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);





export const permissionSlice = createSlice({
  name: 'permissions',
  initialState,
  reducers: {
    setOpenSnack: (state, action: PayloadAction<{ openSnack: boolean, snackMsg: string }>) => {
      state.openSnack = action.payload.openSnack;
      state.snackMsg = action.payload.snackMsg;
    },
    setUpdateSuccess: (state, action: PayloadAction<boolean>) => {
      state.updateSuccess = action.payload;
    },

  },
  extraReducers: (builder) => {
    builder
      //get by id     
      .addCase(fetchPermissionDataById.pending, (state) => {
        state.loading = true;
        state.designation = ""
        state.description = ""
        state.active =true
        state.categorieId=""
        state.error = null
      })
      .addCase(fetchPermissionDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.designation = action.payload.data.designation;
        state.description = action.payload.data.description;
        state.active = action.payload.data.active;
        state.categorieId=action.payload.data.categorie;
        state.error = null;
      })
      .addCase(fetchPermissionDataById.rejected, (state, action) => {
        state.loading = false;
        state.designation = ""
        state.description = ""
        state.categorieId=""
        state.active =true
        state.error = action.payload ? String(action.payload) : 'An error occurred'; // Utilisation de la valeur d'erreur renvoyée
      })
      //getAll
      .addCase(fetchPermissions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPermissions.fulfilled, (state, action) => {
        state.permissions = action.payload.data;
      })
      .addCase(fetchPermissions.rejected, (state, action) => {
        state.permissions = []

      })
      //update
      .addCase(updatePermission.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePermission.fulfilled, (state, action) => {
        state.loading = false;
        state.designation = action.payload.data.designation;
        state.description = action.payload.data.description;
        state.active = action.payload.data.active;
        state.categorieId=action.payload.data.categorie;
        state.error = null;
        state.updateSuccess = true;
        state.openSnack = true;
        //state.snackMsg ="les informations sont modifiées avec succès";
      })
      .addCase(updatePermission.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update permission data';
        state.openSnack = true;
       
      });
 
      

  }
});

export const { setOpenSnack, setUpdateSuccess } = permissionSlice.actions;
export const selectOpenSnack = (state: RootState) => state.permissionReducer.openSnack;
export const selectSnackMsg = (state: RootState) => state.permissionReducer.snackMsg;
export const selectUpdateSuccess = (state: RootState) => state.permissionReducer.updateSuccess;
export const selectPermissions = (state: RootState) => state.permissionReducer.permissions;

export default permissionSlice.reducer;
