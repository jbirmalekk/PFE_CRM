import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from 'js-cookie';
import { RootState } from '@/store/store';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { UUID } from "crypto";

interface UserState {
    loading: boolean
    id:UUID
    firstname:string
    lastname:string
    error: string | null
    openSnack: boolean
    snackMsg: string
}
// const storedFirstName = localStorage.getItem('firstName');
// const storedLastName = localStorage.getItem('lastName');

const initialState: UserState = {
  loading: false,
  id:"",
  firstname:'',
  lastname:'',
  error: null,
  openSnack: false,
  snackMsg: '',
};

export const loginUser = createAsyncThunk(
    
    'user/loginUser',
    async (userCredentials: { email: string, password: string }, thunkAPI) => {
        try {
            const request = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/login`, userCredentials);
            const response = await request.data;
            console.log('reponse', response)
            Cookies.set('token', request.data.token, { expires: 1 })
            // localStorage.setItem('user', JSON.stringify(response));
            return response.data;
        } catch (error) {
            throw error;
        }
    }
);


const authSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setOpenSnack: (state, action: PayloadAction<{ openSnack: boolean, snackMsg: string }>) => {
            state.openSnack = action.payload.openSnack;
            state.snackMsg = action.payload.snackMsg;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.id=""
                state.firstname=""
                state.lastname=""   
                state.error = null
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.id=action.payload._id;  
                state.firstname=action.payload.firstname;
                state.lastname=action.payload.lastname;  
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.id=""
                state.firstname=""
                state.lastname=""
                state.error = action.payload ? String(action.payload) : 'An error occurred'; // Utilisation de la valeur d'erreur renvoyée
                state.openSnack = true;
                state.snackMsg ="Adresse email ou mot de passe incorrect.";
            })
           
    }
});
export const { setOpenSnack } = authSlice.actions;

export const selectOpenSnack = (state: RootState) => state.authReducer.openSnack;
export const selectSnackMsg = (state: RootState) => state.authReducer.snackMsg;
export default authSlice.reducer;