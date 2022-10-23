import env from "../config";

export const API = {
    BASE: `${env.endpoint}/api`,
    SELF_ENDPOINT: `${env.selfEndpoint}`,
    AUTH: {
        LOGIN: (params = {}) => `${API.BASE}/auth/login`,
        CHECK_AUTH: (params = {}) => `${API.BASE}/auth/check_auth`,
        REGISTRATION: (params = {}) => `${API.BASE}/auth/registration`
    },
    STATIC:{
        BASE: `${env.endpoint}/static`,
        FETCH_AVATAR:(params={})=>`${API.STATIC.BASE}/${params.id}?width=${params.width?params.width:64}&height=${params.height?params.height:64}&quality=${params.quality?params.quality:90}`,
        UPLOAD_AVATAR:(params={})=>`${API.STATIC.BASE}/avatar`,
        DELETE_AVATAR:(params={})=>`${API.STATIC.BASE}/avatar`
    },
    FILES: {
        FETCH_FILES: (params = {}) => `${API.BASE}/files?${params.parent ? `parent=${params.parent}` : ''}${params.parent ? '&' : ''}${params.sort ? `sort=${params.sort}&sortDirection=${params.sortDirection}&` : ''}${params.search.length > 0 ? `search=${params.search}` : ''}`,
        FETCH_FILES_PUBLIC: (params = {}) => `${API.BASE}/files/get-public?linkId=${params.linkId}&${params.parent ? `parent=${params.parent}` : ''}${params.parent ? '&' : ''}${params.sort ? `sort=${params.sort}&sortDirection=${params.sortDirection}&` : ''}${params.search.length > 0 ? `search=${params.search}` : ''}`,
        CREATE_DIR: (params = {}) => `${API.BASE}/files`,
        UPLOAD_FILE: (params = {}) => `${API.BASE}/files/upload`,
        DOWNLOAD_FILE: (params = {}) => `${API.BASE}/files/download?id=${params.id}`,
        DOWNLOAD_PUBLIC_ALL: (params = {}) => `${API.BASE}/files/download-public?linkId=${params.linkId}`,
        DELETE_FILE: (params = {}) => `${API.BASE}/files/delete?id=${params.id}`,
        PREVIEW: (params = {}) => `${API.BASE}/files/preview?id=${params.id}&userId=${params.userId}`,
        CREATE_SHARE_DIR: (params = {}) => `${API.BASE}/files/share-create`,
    }
}
