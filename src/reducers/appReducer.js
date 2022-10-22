const SHOW_LOADER = 'SHOW_LOADER'
const HIDE_LOADER = 'HIDE_LOADER'
const INIT_ID = 'INIT_ID'
const SET_PUBLIC = "SET_PUBLIC"


const defaultState={
    loader: true,
    currentUser: 0,
    isPublic: false,
    linkId: 0
}

export default function appReducer(state=defaultState, action){
    switch (action.type) {
        case INIT_ID: return {...state, currentUser: action.payload}
        case SHOW_LOADER: return {...state, loader: true}
        case HIDE_LOADER: return {...state, loader: false}
        case SET_PUBLIC: return {...state, isPublic: action.payload.isPublic, linkId: action.payload.linkId}
        default:
            return state
    }
}

export const updateUser = (id)=>({type:INIT_ID, payload: id})
export const showLoader = ()=>({type: SHOW_LOADER})
export const hideLoader = ()=>({type: HIDE_LOADER})
export const setPublic = (isPublic, linkId)=>({type: SET_PUBLIC, payload: {isPublic, linkId}})
