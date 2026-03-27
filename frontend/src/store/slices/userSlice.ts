import type { User } from "@/type/user";
import { createSlice } from "@reduxjs/toolkit";

interface stateType {
    user: User | null
}

const intialState: stateType = {
    user: null
}

const userSlice = createSlice({
    name: "user",
    initialState: intialState,
    reducers: {
        addUser: (state, action) => {
            state.user = action.payload;
        }
    }
})

export const { addUser } = userSlice.actions;
export default userSlice.reducer; 