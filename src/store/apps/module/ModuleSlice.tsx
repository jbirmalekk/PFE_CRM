import axios from 'axios';
import { filter, map } from 'lodash';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '../../store';
import Cookies from 'js-cookie';
import { UUID } from 'crypto';
import { RootState } from '@/store/store';

interface Permission {
  _id: UUID;
  designation: string;
  description: string;
  active: boolean;
}


interface ModuleListState {
  _id: UUID,
  Nom: string,
  permissions: Permission[];
}

interface ModuleState {
  loading: boolean;
  id:UUID,
  Nom: string,
  permissions: Permission[];
  error: string | null,
  openSnack: boolean,
  snackMsg: string,
  updateSuccess: boolean,
  modules: ModuleListState[]
}

const initialState: ModuleState = {
  loading: false,
  id:"",
  Nom: '',
  permissions: [],
  error: null,
  openSnack: false,
  snackMsg: '',
  updateSuccess: false,
  modules: []
};


export const fetchModules = createAsyncThunk(
  'module/fetchModules ',
  async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/categorie/`);

      if (!response.data) {
        throw new Error('Failed to fetch module data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }

  }
);

export const fetchModuleDataById = createAsyncThunk(
  'module/fetchModuleDataById',
  async (moduleId: UUID, thunkAPI) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/categorie/${moduleId}`, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to fetch module data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);



export const updateModule = createAsyncThunk(
  'module/updateModuleData',
  async ({ moduleData, moduleId }: { moduleData: ModuleState, moduleId: UUID }, thunkAPI) => {
    try {
      console.log('moduleData', moduleData)
      const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/categorie/updateOnecategorie/${moduleId}`, moduleData, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to update module data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);





export const moduleSlice = createSlice({
  name: 'modules',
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
      .addCase(fetchModuleDataById.pending, (state) => {
        state.loading = true;
        state.Nom = ""
        state.permissions = [];
        state.error = null
      })
      .addCase(fetchModuleDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.Nom = action.payload.data.Nom;
        state.permissions = action.payload.data.permissions;
        state.error = null;
      })
      .addCase(fetchModuleDataById.rejected, (state, action) => {
        state.loading = false;
        state.Nom = ""
        state.permissions = [];
        state.error = action.payload ? String(action.payload) : 'An error occurred'; // Utilisation de la valeur d'erreur renvoyée
      })
      //getAll
      .addCase(fetchModules.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchModules.fulfilled, (state, action) => {
        state.modules = action.payload.data
      })
      .addCase(fetchModules.rejected, (state, action) => {
        state.modules = []

      })
      //update
      .addCase(updateModule.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateModule.fulfilled, (state, action) => {
        state.loading = false;
        state.Nom = action.payload.data.Nom;
        state.permissions=action.payload.data.permissions;
        state.error = null;
        state.updateSuccess = true;
       
      })
      .addCase(updateModule.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update module data';
     
      });
      

  }
});

export const { setOpenSnack, setUpdateSuccess } = moduleSlice.actions;
export const selectOpenSnack = (state: RootState) => state.moduleReducer.openSnack;
export const selectSnackMsg = (state: RootState) => state.moduleReducer.snackMsg;
export const selectUpdateSuccess = (state: RootState) => state.moduleReducer.updateSuccess;

export default moduleSlice.reducer;
