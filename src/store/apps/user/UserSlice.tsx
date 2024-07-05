import axios from 'axios';
import { filter, map } from 'lodash';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '../../store';
import Cookies from 'js-cookie';
import { UUID } from 'crypto';
import { RootState } from '@/store/store';


interface UserListState {
  _id: UUID,
  firstname: string,
  lastname: string,
  email: string,
  position: string,
  newPassword:string,
  groupId:UUID,
  
}

interface UserState {
  loading: boolean;
  id:UUID,
  firstname: string,
  lastname: string,
  email: string,
  position: string,
  newPassword: string,
  currentPassword: string,
  confirmPassword: string,
  groupId:UUID,
  error: string | null,
  openSnack: boolean,
  snackMsg: string,
  updateSuccess: boolean,
  users: UserListState[]
}

const initialState: UserState = {
  loading: false,
  id:"",
  firstname: '',
  lastname: '',
  email: '',
  position: '',
  newPassword: '',
  currentPassword: '',
  confirmPassword: '',
  groupId:"",
  error: null,
  openSnack: false,
  snackMsg: '',
  updateSuccess: false,
  users: []
};


export const fetchUsers = createAsyncThunk(
  'user/fetchUsers',
  async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/`);

      if (!response.data) {
        throw new Error('Failed to fetch users data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }

  }
);

export const fetchUserDataById = createAsyncThunk(
  'user/fetchUserDataById',
  async (userId: UUID, thunkAPI) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to fetch user data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);



export const updateUser = createAsyncThunk(
  'user/updateUserData',
  async ({ userData, userId }: { userData: UserState, userId: UUID }, thunkAPI) => {
    try {
      console.log('userData', userData)
      const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/update/${userId}`, userData, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to update user data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);
//update Admin User
export const updateAdminUser = createAsyncThunk(
  'user/updateAdminUserData',
  async ({ userData, userId }: { userData: UserState, userId: UUID }, thunkAPI) => {
    try {
      console.log('userData', userData)
      const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/updateAdminUser/${userId}`, userData, {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`,
        },
      });

      if (!response.data) {
        throw new Error('Failed to update user data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }
  }
);




export const usersSlice = createSlice({
  name: 'users',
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
      .addCase(fetchUserDataById.pending, (state) => {
        state.loading = true;
        state.firstname = ""
        state.lastname = ""
        state.email = ""
        state.position = ""
        state. groupId=""
        state.error = null
      })
      .addCase(fetchUserDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.firstname = action.payload.data.firstname;
        state.lastname = action.payload.data.lastname;
        state.email = action.payload.data.email;
        state.position = action.payload.data.position;
        state.groupId= action.payload.data.groupes;
        state.error = null;
      })
      .addCase(fetchUserDataById.rejected, (state, action) => {
        state.loading = false;
        state.firstname = ""
        state.lastname = ""
        state.email = ""
        state.position = ""
        state. groupId=""
        state.error = action.payload ? String(action.payload) : 'An error occurred'; // Utilisation de la valeur d'erreur renvoyée
      })
      //getAll
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload.data
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.users = []

      })
      //update
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        state.firstname = action.payload.data.firstname;
        state.lastname = action.payload.data.lastname;
        state.email = action.payload.data.email;
        state.position = action.payload.data.position;
        state.newPassword = action.payload.data.newPassword;
        state.currentPassword = action.payload.data.currentPassword;
        state.confirmPassword = action.payload.data.confirmPassword;
        state.groupId= action.payload.data.groupes;
        state.error = null;
        state.updateSuccess = true;
        state.openSnack = true;
        //state.snackMsg ="les informations sont modifiées avec succès";
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update user data';
        state.openSnack = true;
        state.snackMsg = "Mot de passe incorrect.";
      })
      //update admin user
      .addCase(updateAdminUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAdminUser.fulfilled, (state, action) => {
        state.loading = false;
        state.firstname = action.payload.data.firstname;
        state.lastname = action.payload.data.lastname;
        state.email = action.payload.data.email;
        state.position = action.payload.data.position;
        state.newPassword = action.payload.data.newPassword;
        state.error = null;
        state.updateSuccess = true;

      })
      .addCase(updateAdminUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update user data';
       
      });
      

  }
});

export const { setOpenSnack, setUpdateSuccess } = usersSlice.actions;
export const selectOpenSnack = (state: RootState) => state.userReducer.openSnack;
export const selectSnackMsg = (state: RootState) => state.userReducer.snackMsg;
export const selectUpdateSuccess = (state: RootState) => state.userReducer.updateSuccess;
export const selectUsers = (state: RootState) => state.userReducer.users;

export default usersSlice.reducer;
