
const SET_USER = "SET_USER"
const SET_AVATAR = "SET_AVATAR"
const LOGOUT_USER = "LOGOUT_USER"

const defaultState = {
    currentUser:{

    },
    id:0,
    isAuth: false
}

export default function userReducer(state=defaultState, action){
    switch (action.type){
        case SET_AVATAR:
            return {
                ...state,
                currentUser: {...state.currentUser, avatar: action.payload.avatar}
            }
        case SET_USER:
            return {
                ...state,
                currentUser: action.payload,
                isAuth: true,
                id: action.payload.id
            };
        case LOGOUT_USER:
            return {
                ...state,
                currentUser: {},
                isAuth: false,
                id:0
            }
        default:
            return state
    }
}

export const setUser = user =>({type: SET_USER, payload: user})
export const updateAva = user =>({type: SET_USER, payload: user})
export const logoutUser = () =>({type: LOGOUT_USER, payload: {}})
