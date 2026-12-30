import axios from "axios";
import {API} from "../utils/api";
import {setFiles, setCurrentDir, addFile, addErrorFile, delErrorFile, deleteFileAction} from "../reducers/fileReducer";
import {getAuth} from "../utils/utils";
import {addNotification, delNotification} from "../reducers/notificationReducer";
import {addUploadFile, changeUploadFile, showUploader} from "../reducers/uploadReducer";
import {hideLoader, showLoader} from "../reducers/appReducer";
import b64ToBlob from "b64-to-blob";
import fileSaver from "file-saver/dist/FileSaver";

const FILE = "file"
const FOLDER = "dir"

export function getFiles(dirId, sort, search, isPublic, linkId) {
    return async dispatch => {
        dispatch(showLoader())
        let url = ""
        if(isPublic===true){
            url = API.FILES.FETCH_FILES_PUBLIC({
                parent: dirId?dirId.id:null,
                sort: sort.name,
                sortDirection: sort.sortDirection,
                search: search,
                linkId: linkId
            })
        }else{
            url = API.FILES.FETCH_FILES({
                parent: dirId?dirId.id:null,
                sort: sort.name,
                sortDirection: sort.sortDirection,
                search: search
            })
        }
        return axios.get(url, {headers: getAuth()})
            .then(value => {
                dispatch(setFiles(value.data))
            }).finally(f=>{
                dispatch(hideLoader())
            })
    }
}

/*export async function preview(id, u_id){
    return axios.get())
}*/

export function createShareFiles(files, name){
        return axios.post(API.FILES.CREATE_SHARE_DIR(),
            {
                filesId:files,
                name: name
            },{headers: getAuth()}
        ).then(value => {
            console.log("ID LINK: ", value.data.idLink)
            return value.data.idLink
        }).catch(error => {
            const notification = {
                type: "error",
                message: "Error"
            }
        })
}

export function createDir(dirId, name) {
    return async dispatch => {
        return axios.post(API.FILES.CREATE_DIR(),
            {
                name: name,
                type: FOLDER,
                parent: dirId
            },
            {headers: getAuth()})
            .then(value => {
                dispatch(addFile(value.data))
                const notification = {
                    type: "success",
                    message: value.data.type === "dir" ? `Папка ${value.data.name} создана успешно` : `Файл ${value.data.name} создан успешно`
                }
                dispatch(addNotification(notification))
                setTimeout(() => {
                    dispatch(delNotification(notification))
                }, 4000)
            }).catch(error => {
                const notification = {
                    type: "error",
                    message: error.response.data.message.fileCreateError.message
                }
                dispatch(addNotification(notification))
                setTimeout(() => {
                    dispatch(delNotification(notification))
                }, 4000)
            })
    }
}

export function uploadFile(file, dirId) {
    return async dispatch => {
        const formData = new FormData()
        formData.append("file", file)
        formData.append("fileName", encodeURI(file.name))
        if (dirId) {
            formData.append("parent", dirId)
        }

        const uploadFile = {name: file.name, progress: 0, id: Date.now()}
        dispatch(showUploader())
        dispatch(addUploadFile(uploadFile))
        return axios.post(API.FILES.UPLOAD_FILE(),
            formData,
            {
                headers: getAuth(),
                onUploadProgress: progressEvent => {
                    const totalLength = progressEvent.lengthComputable ? progressEvent.total : progressEvent.target.getResponseHeader("content-length") || progressEvent.target.getResponseHeader("x-decompressed-content-length");
                    uploadFile.progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
                    dispatch(changeUploadFile(uploadFile))

                }
            }).then(value => {
            dispatch(addFile(value.data))
            const notification = {
                type: "success",
                message: value.data.type === "dir" ? `Папка ${value.data.name} создана успешно` : `Файл ${(value.data.name)} создан успешно`
            }
            dispatch(addNotification(notification))
            setTimeout(() => {
                dispatch(delNotification(notification))
            }, 4000)
        }).catch(error => {
            const notification = {
                type: "error",
                message: error.response.data.message.fileCreateError
            }
            dispatch(addNotification(notification))
            setTimeout(() => {
                dispatch(delNotification(notification))
            }, 4000)
        })
    }
}

export async function downloadFile(file) {
    const response = await fetch(API.FILES.DOWNLOAD_FILE({
        id: file.id
    }), {headers: getAuth()})
    if (response.status === 200) {
        const blob = await response.blob()
        const downloadUrl = window.URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = downloadUrl
        link.download = file.name
        document.body.appendChild(link)
        link.click()
        link.remove()
    } else {

    }
}

export async function downloadPublicFolder(linkId) {
    window.open(API.FILES.DOWNLOAD_PUBLIC_ALL({
        linkId
    }), "_blank")
}

export function deleteFile(id) {
    return async dispatch => {
        return axios.delete(API.FILES.DELETE_FILE({id: id}), {headers: getAuth()})
            .then(value => {
                dispatch(deleteFileAction(id))
                const notification = {
                    type: "success",
                    message: value.data.message.fileDeleteSuccess
                }
                dispatch(addNotification(notification))
                setTimeout(() => {
                    dispatch(delNotification(notification))
                }, 4000)
            }).catch(error => {
                const notification = {
                    type: "error",
                    message: error.response.data.message.fileDeleteError
                }
                dispatch(addNotification(notification))
                setTimeout(() => {
                    dispatch(delNotification(notification))
                }, 4000)
            })
    }
}
