import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import {fetchTasks} from '../utils/requestAPI';

//
export const loadTasks = createAsyncThunk('tasks/load',async()=>{
    const tasks = await fetchTasks();
    return tasks;
})
const tasksSlice = createSlice({
    name:'tasks',
    initialState:{
        items:[],
        filter:'All',
        loading: false,
        error: null
    },
    reducers:{
        //
        addTask:(state,action)=>{
            state.items.push(action.payload);
        },
        toggleDone:(state,action)=>{
            const task = state.items.find(t=>t.id === action.payload);
            if(task){
                task.done = !task.done;
            }
        },
        setFilter:(state,action)=>{
            state.filter = action.payload;
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(loadTasks.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(loadTasks.fulfilled, (state,action)=>{
            state.loading = false;
            state.items = action.payload;
        })
        .addCase(loadTasks.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.error.message;
        })
    }
}) 
export const {addTask,toggleDone,setFilter} = tasksSlice.actions;
export default tasksSlice.reducer;