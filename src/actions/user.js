import axios from "axios";
import {API} from "../utils/api";
import {setUser} from "../reducers/userReducer";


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
export const check_auth = () => {
    return async dispatch => {
        return axios.get(API.AUTH.CHECK_AUTH(),
            {
                headers: {Authorization: `Bearer ${localStorage.getItem("token")}`}
            }
        ).then(value => {
            console.log("D:", value.data)
            dispatch(setUser(value.data.user))
            localStorage.setItem("token", value.data.token)
        }).catch(error => {
            localStorage.removeItem("token")
        })
    }
}


