import {applyMiddleware, combineReducers, createStore} from "redux";
import {composeWithDevTools} from "redux-devtools-extension";
import thunk from "redux-thunk";
import userReducer from "./userReducer";
import fileReducer from "./fileReducer";
import 'font-awesome/css/font-awesome.min.css';
import "../assets/styles/index.scss"
import notificationReducer from "./notificationReducer";
import uploadReducer from "./uploadReducer";
import appReducer from "./appReducer";

const rootReducer = combineReducers({
    user: userReducer,
    files: fileReducer,
    notification: notificationReducer,
    upload: uploadReducer,
    app: appReducer
});

export const store = createStore(rootReducer, composeWithDevTools(applyMiddleware(thunk)))
