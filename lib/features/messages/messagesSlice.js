import { createSlice } from '@reduxjs/toolkit'

const messagesSlice = createSlice({
    name: 'messages',
    initialState: {
        list: [],
        loading: false,
        error: null
    },
    reducers: {
        addMessage: (state, action) => {
            state.list.push(action.payload)
        },
        clearMessages: (state) => {
            state.list = []
        },
        setMessages: (state, action) => {
            state.list = action.payload
        }
    }
})

export const { addMessage, clearMessages, setMessages } = messagesSlice.actions

export default messagesSlice.reducer
