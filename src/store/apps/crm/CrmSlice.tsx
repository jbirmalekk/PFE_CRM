import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '@/store/store';
import { UUID } from 'crypto';
import Cookies from 'js-cookie';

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

interface CrmListData {
  _id: UUID;
  Type: string;
  users: User[];
  client: Client[];
  evenements: Evenement[];
  date: Date;
  avancement: number;
  startDate : Date;
  endDate: Date;
  startTime: Date;
  endTime: Date;
  description : string;
  type: string;
  meet: string;
  address: string;

}

interface CrmState {
  loading: boolean;
  _id: UUID;
  Type: string;
  users: User[];
  client: Client[];
  evenements: Evenement[];
  date: Date;
  avancement: number;
  startDate : Date;
  endDate: Date;
  startTime: Date;
  endTime: Date;
  description : string;
  type: string;
  meet: string;
  address:string;
  crm: [];
  error: string | null;
  openSnack: boolean;
  snackMsg: string;
  updateSuccess: boolean;
}

const initialState: CrmState = {
  loading: false,
  _id: "" as UUID,
  Type: '',
  users: [],
  client: [],
  evenements: [],
  date: new Date(),
  avancement: 0,
  startDate: new Date(),
  endDate: new Date(),
  startTime: new Date(),
  endTime: new Date(),
  description: '',
  type: '',
  meet: '',
  address:'',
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
      
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/plan/`, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });


      if (!response.data) {
        throw new Error('Failed to fetch plan data');
      }
      return response.data
    } catch (error) {
      throw error;
    }
  }
);

export const updatePlan = createAsyncThunk(
  'plan/updatePlan',
  async ({ planData, planId }: { planData: CrmState, planId: UUID }, thunkAPI) => {
    try {
      console.log('planData', planData)
      const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/plan/updatePlan/${planId}`, planData , {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to update plan data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);

export const fetchPlanDataById = createAsyncThunk(
  'plan/fetchEventDataById',
  async (planId: UUID, thunkAPI) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/plan/${planId}`, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to fetch plan data');
      }

      return response.data;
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
      //get all crm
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
      })
      //get all plan
      .addCase(fetchPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlans.fulfilled, (state, action)  => {
        state.loading = false;
        state.crm = action.payload.data
      })
      .addCase(fetchPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch plan data';
        state.crm = [];
      })
      //update plan
      .addCase(updatePlan.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePlan.fulfilled, (state, action) => {
        state.loading = false;
        state.startDate = action.payload.data.startDate;
        state.endDate = action.payload.data.endDate;
        state.startTime =action.payload.data.startTime;
        state.endTime = action.payload.data.endTime;
        state.description = action.payload.data.description;
        state.type = action.payload.data.type;
        state.meet = action.payload.data.meet;
        state.address = action.payload.data.address;
        state.users = action.payload.data.userIds;
        state.client = action.payload.data.clientIds;
        state.evenements = action.payload.data.eventIds;
        state.error = null;
        state.updateSuccess = true;
        state.openSnack = true;
        
      })
      .addCase(updatePlan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update plan data';
        state.openSnack = true;
       
      })
      //get by id plan  
      .addCase(fetchPlanDataById.pending, (state) => {
        state.loading = true;
        state.startDate = new Date();
        state.endDate = new Date();
        state.startTime = new Date();
        state.endTime = new Date();
        state.description = "";
        state.type = "";
        state.meet = "";
        state.address = "";
        state.users = [];
        state.client = []
        state.evenements = [];
        state.error = null
      })
      .addCase(fetchPlanDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.startDate = action.payload.data.startDate;
        state.endDate = action.payload.data.endDate;
        state.startTime =action.payload.data.startTime;
        state.endTime = action.payload.data.endTime;
        state.description = action.payload.data.description;
        state.type = action.payload.data.type;
        state.meet = action.payload.data.meet;
        state.address = action.payload.data.address;
        state.users = action.payload.data.userIds;
        state.client = action.payload.data.clientIds;
        state.evenements = action.payload.data.eventIds;
        state.error = null;
      })
      .addCase(fetchPlanDataById.rejected, (state, action) => {
        state.loading = false;
        state.startDate = new Date();
        state.endDate = new Date();
        state.startTime = new Date();
        state.endTime = new Date();
        state.description = "";
        state.type = "";
        state.meet = "";
        state.address = "";
        state.users = [];
        state.client = []
        state.evenements = [];
        state.error = action.payload ? String(action.payload) : 'An error occurred'; // Utilisation de la valeur d'erreur renvoyée
      })
 
  }
});

export const { setOpenSnack, setUpdateSuccess } = crmSlice.actions;
export const selectOpenSnack = (state: RootState) => state.crmReducer.openSnack;
export const selectSnackMsg = (state: RootState) => state.crmReducer.snackMsg;
export const selectUpdateSuccess = (state: RootState) => state.crmReducer.updateSuccess;
export const selectCrm = (state: RootState) => state.crmReducer.crm;

export default crmSlice.reducer;
