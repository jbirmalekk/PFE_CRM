import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";

import counterReducer from "./counter/counterSlice";
import CustomizerReducer from "./customizer/CustomizerSlice";
import EcommerceReducer from "./apps/eCommerce/ECommerceSlice";
import Ecommerce2Reducer from "./apps/eCommerce/EcommerceSlicev2";
import ChatsReducer from "./apps/chat/ChatSlice";
import NotesReducer from "./apps/notes/NotesSlice";
import EmailReducer from "./apps/email/EmailSlice";
import TicketReducer from "./apps/tickets/TicketSlice";
import ContactsReducer from "./apps/contacts/ContactSlice";
import UserProfileReducer from "./apps/userProfile/UserProfileSlice";
import UserProfile2Reducer from "./apps/userProfile/UserProfileSlice2";
import BlogReducer from "./apps/blog/BlogSlice";
import AuthReducer  from "./apps/user/AuthSlice";
import UserReducer from "./apps/user/UserSlice";
import PermissionReducer from "./apps/permission/PermissionSlice";
import GroupReducer from "./apps/group/GroupSlice";
import ClientReducer from "./apps/client/ClientSlice";
import ModuleReducer from "./apps/module/ModuleSlice";
import EventReducer from "./apps/event/EventSlice";
import CrmReducer from "./apps/crm/CrmSlice";
import storage from 'redux-persist/lib/storage';
import { persistStore, persistReducer } from 'redux-persist';


const persistConfig = {
  key: 'root',
  storage,
};

const rootReducer = combineReducers({
  counter: counterReducer,
  customizer: CustomizerReducer,
  ecommerceReducer: EcommerceReducer,
  ecommerce2Reducer: Ecommerce2Reducer,
  chatReducer: ChatsReducer,
  emailReducer: EmailReducer,
  notesReducer: NotesReducer,
  contactsReducer: ContactsReducer,
  ticketReducer: TicketReducer,
  userpostsReducer: UserProfileReducer,
  userpostsReducer2: UserProfile2Reducer,
  blogReducer: BlogReducer,
  authReducer : AuthReducer,
  userReducer : UserReducer,
  permissionReducer:PermissionReducer,
  groupReducer:GroupReducer,
  clientReducer:ClientReducer,
  moduleReducer:ModuleReducer,
  eventReducer:EventReducer,
  crmReducer:CrmReducer,
});


const persistedReducer = persistReducer(persistConfig, AuthReducer);

export const store = configureStore({
  reducer: {
    // reducer: persistedReducer,
    counter: counterReducer,
    customizer: CustomizerReducer,
    ecommerceReducer: EcommerceReducer,
    ecommerce2Reducer: Ecommerce2Reducer,
    chatReducer: ChatsReducer,
    emailReducer: EmailReducer,
    notesReducer: NotesReducer,
    contactsReducer: ContactsReducer,
    ticketReducer: TicketReducer,
    userpostsReducer: UserProfileReducer,
    userpostsReducer2: UserProfile2Reducer,
    blogReducer: BlogReducer,
    authReducer : persistedReducer,
    userReducer : UserReducer,
    permissionReducer:PermissionReducer,
    groupReducer:GroupReducer,
    clientReducer:ClientReducer,
    moduleReducer:ModuleReducer,
    eventReducer:EventReducer,
    crmReducer:CrmReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});


export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppState = ReturnType<typeof rootReducer>;
