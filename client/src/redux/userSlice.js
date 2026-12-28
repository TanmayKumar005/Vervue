import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
    name:"user",
    initialState:{
        userData: null
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData = action.payload
        }
    }
})

export const {setUserData} = userSlice.actions

export default userSlice.reducer