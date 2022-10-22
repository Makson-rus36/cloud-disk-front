import axios from "axios";
import {API} from "../utils/api";
import {setUser, updateAva} from "../reducers/userReducer";
import {getAuth} from "../utils/utils";
import {addNotification, delNotification} from "../reducers/notificationReducer";
import {updateUser} from "../reducers/appReducer";


export const registration = async (email, password) => {
    return axios.post(API.AUTH.REGISTRATION({}), {
        email,
        password
    })
}
export const login = async (email, password) => {
    return axios.post(API.AUTH.LOGIN({}), {
        email,
        password
    })
}

export const updateAvatar = (file) => {
    return async dispatch => {
        const formData = new FormData()
        formData.append("file", file)
        return axios.post(API.STATIC.UPLOAD_AVATAR(),
            formData,
            {
                headers: getAuth()
            }).then(value => {
                console.log(value)
            dispatch(updateAva(value.data.user))
        }).catch(error=>{
            const notification = {
                type: "error",
                message: error.response.data.message.avatarUploadError
            }
            dispatch(addNotification(notification))
            setTimeout(() => {
                dispatch(delNotification(notification))
            }, 4000)
        })
    }
}

export const check_auth = () => {
    return async dispatch => {
        return axios.get(API.AUTH.CHECK_AUTH(),
            {
                headers: {Authorization: `Bearer ${localStorage.getItem("token")}`}
            }
        ).then(value => {
            console.log("D:", value.data)
            dispatch(setUser(value.data.user))
            dispatch(updateUser(value.data.user.id))
            localStorage.setItem("token", value.data.token)
        }).catch(error => {
            localStorage.removeItem("token")
        })
    }
}


