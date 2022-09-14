const SET_NOTIFICATION = "SET_ERROR"
const DEL_NOTIFICATION = "DEL_ERROR"

const defaultState = {
    notification: []
}
export default function notificationReducer(state = defaultState, action) {
    switch (action.type) {
        case SET_NOTIFICATION:return {...state, notification: [...state.notification, action.payload]}
        case DEL_NOTIFICATION:return {...state, notification: [...state.notification.filter(value => value!==action.payload)]}
        default:
            return state
    }
}

export const addNotification=(NOTIFICATION)=>({type: SET_NOTIFICATION, payload:NOTIFICATION})
export const delNotification=(NOTIFICATION)=>({type: DEL_NOTIFICATION, payload:NOTIFICATION})
