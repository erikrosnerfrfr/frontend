// RootReducer.ts
import { combineReducers } from 'redux';
import authenticationReducer from './authenticationReducer'; // NEU

const rootReducer = combineReducers({
    authenticationReducer: authenticationReducer,
    
    // Weitere Reducer (z.B. messagesReducer, degreeCourseReducer) kommen später hier dazu
});

export default rootReducer;