import axios from 'axios';
import { filter, map } from 'lodash';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '../../store';
import Cookies from 'js-cookie';
import { UUID } from 'crypto';
import { RootState } from '@/store/store';

interface Contact {
  _id: string;
  type: string;
  contact: string;
}

interface Responsable {
  _id: string;
  nom: string;
  prenom: string;
  fonction: string;
  contacts: Contact[];
}

interface ClientListState {
    _id: UUID,
    nom: string,
    prenom: string,
    adresse: string,
    email: string,
    telephone: string,
    entreprise: string,

  }
  
  interface ClientState {
    loading: boolean;
    id:UUID,
    nom: string,
    prenom: string,
    adresse: string,
    email: string,
    telephone: string,
    entreprise: string,
    error: string | null,
    openSnack: boolean,
    snackMsg: string,
    updateSuccess: boolean,
    clients: ClientListState[],
    responsables: Responsable[]
  }
  
  const initialState: ClientState = {
    loading: false,
    id:"",
    nom: '',
    prenom: '',
    adresse: '',
    email: '',
    telephone: '',
    entreprise: '',
    error: null,
    openSnack: false,
    snackMsg: '',
    updateSuccess: false,
    clients: [],
    responsables: []
  };


  export const fetchClients = createAsyncThunk(
    'client/fetchClients',
    async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client/`);
  
        if (!response.data) {
          throw new Error('Failed to fetch clients data');
        }
  
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  );
  
  export const fetchClientDataById = createAsyncThunk(
    'user/fetchClientDataById',
    async (clientId: UUID, thunkAPI) => {
      if (!clientId) {
        return thunkAPI.rejectWithValue('Client ID is undefined');
      }
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client/${clientId}`, {
          headers: {
            Authorization: `Bearer ${Cookies.get('token')}`,
          },
        });
  
        if (!response.data) {
          throw new Error('Failed to fetch client data');
        }
  
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  );
  
  
  
  export const updateClient = createAsyncThunk(
    'client/updateClient',
    async ({ clientData, clientId }: { clientData: ClientState, clientId: string }, thunkAPI) => {
      try {
        const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/client/updateClient/${clientId}`, clientData, {
          headers: {
            Authorization: `Bearer ${Cookies.get('token')}`,
          },
        });
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  );
  
  
  
export const clientSlice = createSlice({
    name: 'clients',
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
        .addCase(fetchClientDataById.pending, (state) => {
          state.loading = true;
          state.nom = "";
          state.prenom ="";
          state.adresse = "";
          state.email="";
          state.telephone="";
          state.entreprise="";
          state.responsables = [];
          state.error = null
        })
        .addCase(fetchClientDataById.fulfilled, (state, action) => {
          state.loading = false;
          const { client, responsables } = action.payload.data;
          state.nom = client.nom;
          state.prenom = client.prenom;
          state.adresse = client.adresse;
          state.email = client.email;
          state.telephone = client.telephone;
          state.entreprise = client.entreprise;
          state.responsables = responsables;
          state.error = null;
        })
        .addCase(fetchClientDataById.rejected, (state, action) => {
          state.loading = false;
          state.nom = "";
          state.prenom ="";
          state.adresse = "";
          state.email="";
          state.telephone="";
          state.entreprise="";
          state.responsables = [];
          state.error = action.payload ? String(action.payload) : 'An error occurred'; // Utilisation de la valeur d'erreur renvoyée
        })
        //getAll
        .addCase(fetchClients.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(fetchClients.fulfilled, (state, action) => {
          state.clients = action.payload.data;
        })
        .addCase(fetchClients.rejected, (state, action) => {
          state.clients = []
  
        })
        //update
        .addCase(updateClient.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(updateClient.fulfilled, (state, action) => {
          state.loading = false;
          const { client, responsables } = action.payload.data;
          state.nom = client.nom;
          state.prenom = client.prenom;
          state.adresse = client.adresse;
          state.email = client.email;
          state.telephone = client.telephone;
          state.entreprise = client.entreprise;
          state.responsables = responsables;
          state.updateSuccess = true;
          state.openSnack = true;
          //state.snackMsg ="les informations sont modifiées avec succès";
        })
        .addCase(updateClient.rejected, (state, action) => {
          state.loading = false;
          state.error = action.error.message || 'Failed to update user data';
          state.openSnack = true;
         
        });
   
        
  
    }
  });
  
  export const { setOpenSnack, setUpdateSuccess } = clientSlice.actions;
  export const selectOpenSnack = (state: RootState) => state.clientReducer.openSnack;
  export const selectSnackMsg = (state: RootState) => state.clientReducer.snackMsg;
  export const selectUpdateSuccess = (state: RootState) => state.clientReducer.updateSuccess;
  export const selectClients = (state: RootState) => state.clientReducer.clients;
export default clientSlice.reducer;