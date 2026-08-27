import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../api'

export const fetchCountries = createAsyncThunk('countries/fetchAll', async ()=> api.getCountries())

const countriesSlice = createSlice({
  name: 'countries',
  initialState:{items:[], loading:false, error:null},
  reducers:{},
  extraReducers:(b)=>{
    b.addCase(fetchCountries.pending, (s)=>{s.loading=true; s.error=null})
    b.addCase(fetchCountries.fulfilled, (s,a)=>{s.loading=false; s.items=a.payload})
    b.addCase(fetchCountries.rejected, (s,a)=>{s.loading=false; s.error=a.error.message})
  }
})

export default countriesSlice.reducer
