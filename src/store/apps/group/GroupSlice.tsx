import axios from 'axios';
import { filter, map } from 'lodash';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '../../store';
import Cookies from 'js-cookie';
import { UUID } from 'crypto';
import { RootState } from '@/store/store';

interface GroupListState {
  _id: UUID,
  label: string,
  permissionId:UUID,
  
}

interface GroupState {
  loading: boolean;
  id:UUID,
  label: string,
  permissionId:UUID,
  error: string | null,
  openSnack: boolean,
  snackMsg: string,
  updateSuccess: boolean,
  groups: GroupListState[]
}

const initialState: GroupState = {
  loading: false,
  id:"",
  label: '',
  permissionId:[],
  error: null,
  openSnack: false,
  snackMsg: '',
  updateSuccess: false,
  groups: []
};


export const fetchGroups = createAsyncThunk(
  'group/fetchGroups',
  async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/group/getGroups`);

      if (!response.data) {
        throw new Error('Failed to fetch users data');
      }

      return response.data;
    } catch (error) {
      throw error;
    }

  }
);

export const fetchGroupDataById = createAsyncThunk(
  'group/fetchGroupDataById',
  async (groupId: UUID, thunkAPI) => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/group/${groupId}`, {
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



export const updateGroup = createAsyncThunk(
  'group/updateGroupData',
  async ({ groupData, groupId }: { groupData: any, groupId: UUID }, thunkAPI) => {
    try {
      console.log('groupData', groupData)
      const response = await axios.put(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/group/update/${groupId}`, groupData, {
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





export const groupSlice = createSlice({
  name: 'groups',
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
      .addCase(fetchGroupDataById.pending, (state) => {
        state.loading = true;
        state.label = "";
        state.permissionId="";
        state.error = null
      })
      .addCase(fetchGroupDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.label = action.payload.data.label;
        state.permissionId=action.payload.data.permissions;
        state.error = null;
      })
      .addCase(fetchGroupDataById.rejected, (state, action) => {
        state.loading = false;
        state.label = "";
        state.permissionId="";
        state.error = action.payload ? String(action.payload) : 'An error occurred'; // Utilisation de la valeur d'erreur renvoyée
      })
      //getAll
      .addCase(fetchGroups.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGroups.fulfilled, (state, action) => {
        state.groups = action.payload.data
      })
      .addCase(fetchGroups.rejected, (state, action) => {
        state.groups = []

      })
      //update
      .addCase(updateGroup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateGroup.fulfilled, (state, action) => {
        state.loading = false;
        state.label = action.payload.data.label;
        state.permissionId=action.payload.data.permissions;
        state.error = null;
        state.updateSuccess = true;
        
       
      })
      .addCase(updateGroup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update group data';
     
      });
      

  }
});

export const { setOpenSnack, setUpdateSuccess } = groupSlice.actions;
export const selectOpenSnack = (state: RootState) => state.groupReducer.openSnack;
export const selectSnackMsg = (state: RootState) => state.groupReducer.snackMsg;
export const selectUpdateSuccess = (state: RootState) => state.groupReducer.updateSuccess;

export default groupSlice.reducer;
