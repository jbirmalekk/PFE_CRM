import axios from 'axios';
import { filter, map } from 'lodash';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '../../store';
import Cookies from 'js-cookie';
import { UUID } from 'crypto';
import { RootState } from '@/store/store';


interface EventListState {

  _id: UUID,
  designationEv: string,
  descriptionEv: string,
  dateDebut: string,
  dateFin: string,
  heureDebut: string,
  heureFin: string,
}


interface Eventstate {
  loading: boolean;
  id:UUID,
  designationEv: string,
  descriptionEv: string,
  dateDebut: string,
  dateFin: string,
  heureDebut: string,
  heureFin: string,
  active: Boolean,
  categorieId:UUID,
  error: string | null,
  openSnack: boolean,
  snackMsg: string,
  updateSuccess: boolean,
  events: EventListState[]
  
}

const initialState: Eventstate = {
  loading: false,
  id:"",
  designationEv: '',
  descriptionEv: '',
  dateDebut: '',
  dateFin: '',
  heureDebut: '',
  heureFin: '',
  error: null,
  openSnack: false,
  snackMsg: '',
  updateSuccess: false,
  events: [],
};


export const fetchEvents = createAsyncThunk(
  'event/fetchEvents',
  async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/evenement/`);

      if (!response.data) {
        throw new Error('Failed to fetch events data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }

  }
);

export const fetchEventDataById = createAsyncThunk(
  'event/fetchEventDataById',
  async (eventId: UUID, thunkAPI) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/evenement/${eventId}`, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to fetch event data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);
// const formatDateToISOString = (date: { toISOString: () => any; }) => date.toISOString();

// export const fetchEventDataById = createAsyncThunk(
//   'event/fetchEventDataById',
//   async (eventId, { rejectWithValue }) => {
//     try {
//       const response = await api.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/evenement/${eventId}`);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response.data);
//     }
//   }
// );


export const updateEvent = createAsyncThunk(
  'event/updateEvent',
  async ({ eventData, eventId }: { eventData: Eventstate, eventId: UUID }, thunkAPI) => {
    try {
      console.log('eventData', eventData)
      const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/evenement/updateevenement/${eventId}`, eventData, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to update event data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);





export const eventSlice = createSlice({
  name: 'Events',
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
      .addCase(fetchEventDataById.pending, (state) => {
        state.loading = true;
        state.designationEv = ""
        state.descriptionEv = ""
        state.dateDebut =""
        state.dateFin = ""
        state.heureDebut = '';
        state.heureFin = '';
        state.error = null
      })
      .addCase(fetchEventDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.designationEv = action.payload.data.designationEv;
        state.descriptionEv = action.payload.data.descriptionEv;
        state.dateDebut = new Date(action.payload.data.dateDebut).toISOString();
        state.dateFin = new Date(action.payload.data.dateFin).toISOString();
        state.heureDebut = action.payload.data.heureDebut;
        state.heureFin = action.payload.data.heureFin;
        state.error = null;
      })
      .addCase(fetchEventDataById.rejected, (state, action) => {
        state.loading = false;
        state.designationEv = ""
        state.descriptionEv = ""
        state.dateDebut = ""
        state.dateFin = ""
        state.heureDebut = '';
        state.heureFin = '';
        state.error = action.payload ? String(action.payload) : 'An error occurred'; // Utilisation de la valeur d'erreur renvoyée
      })
      //getAll
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.events = action.payload.data;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.events = []

      })
      //update
      .addCase(updateEvent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEvent.fulfilled, (state, action) => {
        state.loading = false;
        state.designationEv = action.payload.data.designationEv;
        state.descriptionEv = action.payload.data.descriptionEv;
        state.dateDebut = new Date(action.payload.data.dateDebut).toISOString();
        state.dateFin = new Date(action.payload.data.dateFin).toISOString();
        state.heureDebut = action.payload.data.heureDebut;
        state.heureFin = action.payload.data.heureFin;
        state.error = null;
        state.updateSuccess = true;
        state.openSnack = true;
        //state.snackMsg ="les informations sont modifiées avec succès";
      })
      .addCase(updateEvent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update event data';
        state.openSnack = true;
       
      });
 
      

  }
});

export const { setOpenSnack, setUpdateSuccess } = eventSlice.actions;
export const selectOpenSnack = (state: RootState) => state.eventReducer.openSnack;
export const selectSnackMsg = (state: RootState) => state.eventReducer.snackMsg;
export const selectUpdateSuccess = (state: RootState) => state.eventReducer.updateSuccess;
export const selectEvents = (state: RootState) => state.eventReducer.events;

export default eventSlice.reducer;
