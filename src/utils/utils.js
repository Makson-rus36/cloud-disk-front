export const getAuth = () => {
    return {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
}


export const formatSize=(size)=>{
    if(size>1024*1024*1024)
        return (size/(1024*1024*1024)).toFixed(2)+" Gb"
    if(size>1024*1024)
        return (size/(1024*1024)).toFixed(2)+" Mb"
    if(size>1024)
        return (size/(1024)).toFixed(1)+" Kb"
    return size+" B"
}
