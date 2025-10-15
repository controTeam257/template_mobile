import userReducer from "./reducers/utilisateurReducer";
 import {createStore,combineReducers} from "redux";


export const store =createStore(
        combineReducers({
            user:userReducer,
            
        })
)