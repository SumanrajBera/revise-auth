import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "authentication",
    initialState: {
        userId: null,
        username: null
    },
    reducers: {
        setUser: (state, payload) => {
            state.userId = payload.userId
            state.username = payload.username
        },
        clearUser: (state) => {
            state.userId = null
            state.username = null
        }
    },
    extraReducers: (builder) => {

    }
})

export default authSlice.reducer