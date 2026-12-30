import React, {useEffect, useState} from 'react';
import {Col, Row} from "reactstrap";
import PropTypes from "prop-types";
import FontAwesome from "../../../common/FontAwesome";
import {useDispatch, useSelector} from "react-redux";
import {pushToStack, setCurrentDir} from "../../../../reducers/fileReducer";
import {deleteFile, downloadFile, preview} from "../../../../actions/file";
import {API} from "../../../../utils/api";
import {cloneDeep} from "lodash";

const File = (props) => {
    const dispatch = useDispatch()
    const userId = useSelector(state => state.app.currentUser)
    const currentDir = useSelector(state => state.files.currentDir)
    const [image, setImage] = useState("")

    /*useEffect(()=>{
        if(props.type==='png')
            preview(props._id, userId)
                .then(value=>{
                setImage(value.data)
            })
    },[])*/

    function openDirHandler() {
        if (props.type === 'dir') {
            dispatch(pushToStack(currentDir))
            dispatch(setCurrentDir({id: props._id, name: props.name}))
        }
    }

    const getComponentForSelect = (id) =>{
        if(props.selectedFiles.find(value => value===id)){
            return (
                <span><FontAwesome id={"check-circle"}/></span>
            )
        }
        return (
            <span><FontAwesome id={"circle-o"}/></span>
        )
    }

    function downloadClickHandler(e) {
        e.stopPropagation()
        downloadFile({
            id: props._id,
            name: props.name
        })
    }

    function deleteClickHandler(e) {
        e.stopPropagation()
        dispatch(deleteFile(props._id))
    }

    if (props.plate) {
        return (<div className="file-list_plate__body_file_plate" onClick={() => {
                openDirHandler()
            }}>
                {["png", "svg", "jpg"].includes(props.type) === false ?
                    <FontAwesome id={props.type === "dir" ? 'folder' : 'file-text-o'}/>
                    :
                    <div
                        style={{
                            backgroundImage: `url("${API.FILES.PREVIEW({id: props._id, userId: userId})}")`,
                            backgroundSize: "contain",
                            minHeight: "48px",
                            paddingLeft: "10px",
                            paddingRight: "10px",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "center"
                        }}/>
                }
                <div className="name">{props.name}</div>
            </div>
        )
    }

    return (
        <div className="file-list__body_file" onClick={() => {
            openDirHandler()
        }}>
            <Row>
                <Col xs={12} md={8} className="text-start px-0 name-file">
                    <span onClick={(event)=>{
                        event.stopPropagation()
                        props.onSelectFile(props._id)
                    }}>
                        {getComponentForSelect(props._id)}
                    </span>
                    <FontAwesome className="me-2" id={props.type === "dir" ? 'folder' : 'file-text-o'}/> {props.name}
                </Col>
                <Col className="text-end px-0 date" md={2}>{props.date.split("T")[0]}</Col>
                <Col className="text-end px-0 size" md={2}>{props.size}</Col>
                {userId === props.owner &&
                    <Col className="text-end px-0 btn-download-block" md={2}>{props.type !== "dir" ?
                        <FontAwesome onClick={(e) => downloadClickHandler(e)} className="btn-download"
                                     id="download"/> : ""}</Col>
                }
                {userId === props.owner &&
                    <Col className="text-end px-0 btn-delete-block" md={2}><FontAwesome
                        onClick={(e) => deleteClickHandler(e)} className="btn-delete" id="trash"/></Col>
                }
            </Row>
        </div>
    );
};

File.propTypes = {
    selectedComponent: PropTypes.any,
    onSelectFile: PropTypes.func,
    _id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    name: PropTypes.string,
    type: PropTypes.string,
    size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    date: PropTypes.string,
    owner: PropTypes.object,
}


export default File;
