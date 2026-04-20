import { configureStore } from '@reduxjs/toolkit';
import loginReducer from './slices/authentication/loginslice';
const store = configureStore({
    reducer: {
        login: loginReducer,
    },
});
export default store;