
import { combineReducers } from '@reduxjs/toolkit';
import addUserReducer from './Slice';

const rootReducer = combineReducers({
  user: addUserReducer,
  
});

export default rootReducer;
