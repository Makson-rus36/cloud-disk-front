
const SET_FILES = "SET_FILES"
const SET_CURRENT_DIR = "SET_CURRENT_DIR"
const ADD_FILE = "ADD_FILE"
const ERROR_ADD_FILE = "ERROR_ADD_FILE"
const DEL_ERROR_ADD_FILE = "DEL_ERROR_ADD_FILE"
const PUSH_DIR_STACK = "PUSH_DIR_STACK"
const DELETE_FILE = "DELETE_FILE"

const LIST_VIEW = 'LIST_VIEW'
const PLATE_VIEW = 'PLATE_VIEW'

const defaultState = {
    files:[],
    currentDir:null,
    error:[],
    dirStack:[],
    view: LIST_VIEW
}

export default function fileReducer(state=defaultState, action){
    switch (action.type){
        case SET_FILES: return {...state, files: action.payload}
        case SET_CURRENT_DIR: return {...state, currentDir: action.payload}
        case ERROR_ADD_FILE: return {...state, error: [action.payload]}
        case DEL_ERROR_ADD_FILE: return {...state, error: []}
        case ADD_FILE: return {...state, error: [],files: [...state.files, action.payload]}
        case PUSH_DIR_STACK:return {...state, dirStack: [...state.dirStack, action.payload]}
        case DELETE_FILE:return {...state, files: [...state.files.filter(value => value._id !== action.payload)]}
        case LIST_VIEW:return {...state, view: LIST_VIEW}
        case PLATE_VIEW:return {...state, view: PLATE_VIEW}
        default:
            return state
    }
}

export const setFiles = (files)=>({type:SET_FILES, payload: files})
export const setCurrentDir = (dir)=>({type:SET_CURRENT_DIR, payload: dir})
export const addFile = (file)=>({type:ADD_FILE, payload: file})
export const addErrorFile = (error)=>({type:ERROR_ADD_FILE, payload: error})
export const delErrorFile = ()=>({type:DEL_ERROR_ADD_FILE, payload: []})
export const pushToStack=(dir)=>({type:PUSH_DIR_STACK, payload: dir})
export const deleteFileAction=(id)=>({type:DELETE_FILE, payload: id})
export const setViewList=()=>({type:LIST_VIEW})
export const setViewPlate=()=>({type:PLATE_VIEW})

