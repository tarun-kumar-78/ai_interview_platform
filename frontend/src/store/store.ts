import { configureStore } from "@reduxjs/toolkit";
import userReducer from '@/store/slices/userSlice.ts'
import authSlice from '@/store/slices/authSlice.ts'

const store = configureStore({
    reducer: {
        user: userReducer,
        auth: authSlice
    }
})

export type RootState = ReturnType<typeof store.getState>;
export default store;