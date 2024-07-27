import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '@/store/store';
import { UUID } from 'crypto';

interface Client {
  _id: UUID;
  nom: string;
  prenom: string;
  telephone: string;
  entreprise: string;
}

interface User {
  _id: UUID;
  firstname: string;
  lastname: string;
}

interface Evenement {
  _id: UUID;
  designationEv: string;
  descriptionEv: string;
  delai: string;
  avancement: string;
  order: number;
}

interface CrmData {
  _id: UUID;
  Type: string;
  users: User[];
  client: Client[];
  evenements: Evenement[];
  date: Date;
  avancement: number;
}

interface CrmState {
  loading: boolean;
  id: UUID;
  date: Date;
  avancement: number;
  crm: CrmData[];
  error: string | null;
  openSnack: boolean;
  snackMsg: string;
  updateSuccess: boolean;
}

const initialState: CrmState = {
  loading: false,
  id: "" as UUID,
  date: new Date(),
  avancement: 0,
  crm: [],
  error: null,
  openSnack: false,
  snackMsg: '',
  updateSuccess: false,
};

export const fetchCrms = createAsyncThunk(
  'crm/fetchCrms',
  async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/crm/`);

      if (!response.data) {
        throw new Error('Failed to fetch CRM data');
      }

      return response.data
    } catch (error) {
      throw error;
    }
  }
);

export const fetchPlans = createAsyncThunk(
  'plan/fetchPlans',
  async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/plan/`);

      if (!response.data) {
        throw new Error('Failed to fetch CRM data');
      }

      return response.data
    } catch (error) {
      throw error;
    }
  }
);

const crmSlice = createSlice({
  name: 'crm',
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
      .addCase(fetchCrms.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCrms.fulfilled, (state, action)  => {
        state.loading = false;
        state.crm = action.payload;
      })
      .addCase(fetchCrms.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch CRM data';
        state.crm = [];
      });
  }
});

export const { setOpenSnack, setUpdateSuccess } = crmSlice.actions;
export const selectOpenSnack = (state: RootState) => state.crmReducer.openSnack;
export const selectSnackMsg = (state: RootState) => state.crmReducer.snackMsg;
export const selectUpdateSuccess = (state: RootState) => state.crmReducer.updateSuccess;
export const selectCrm = (state: RootState) => state.crmReducer.crm;

export default crmSlice.reducer;
