import env from "../config";

export const API = {
    BASE: `${env.endpoint}/api`,
    AUTH: {
        LOGIN: (params = {}) => `${API.BASE}/auth/login`,
        CHECK_AUTH: (params = {}) => `${API.BASE}/auth/check_auth`,
        REGISTRATION: (params = {}) => `${API.BASE}/auth/registration`
    },
    FILES:{
        FETCH_FILES:(params={})=>`${API.BASE}/files?${params.parent?`parent=${params.parent}`:''}${params.parent?'&':''}${params.sort?`sort=${params.sort}&sortDirection=${params.sortDirection}&`:''}${params.search.length>0?`search=${params.search}`:''}`,
        CREATE_DIR:(params={})=>`${API.BASE}/files`,
        UPLOAD_FILE:(params={})=>`${API.BASE}/files/upload`,
        DOWNLOAD_FILE:(params={})=>`${API.BASE}/files/download?id=${params.id}`,
        DELETE_FILE:(params={})=>`${API.BASE}/files/delete?id=${params.id}`,
        PREVIEW:(params={})=>`${API.BASE}/files/preview?id=${params.id}&userId=${params.userId}`,
    }
}
