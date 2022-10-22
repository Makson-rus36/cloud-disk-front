import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import Page from "./Page";
import {Col, Container, Row} from "reactstrap";
import FontAwesome from "../common/FontAwesome";
import ListFilesPublic from "../disk/public/ListFilesPublic";
import {useDispatch, useSelector} from "react-redux";
import {setCurrentDir} from "../../reducers/fileReducer";
import {useLocation} from "react-router-dom";

const PageDiskPublic = props => {
    const dispatch = useDispatch()
    const loader = useSelector(state => state.app.loader)
    const files = useSelector(state => state.files.files)
    const user = useSelector(state => state.user.currentUser)
    const [selectFiles, setSelectFiles] = useState([])
    const currentDir = useSelector(state => state.files.currentDir)
    const dirStack = useSelector(state => state.files.dirStack)
    const isPublic = useSelector(state => state.app.isPublic)
    const location = useLocation()


    useEffect(()=>{

    },[])



    function backClickHandler() {
        const backDirId = dirStack.pop()
        dispatch(setCurrentDir(backDirId))
    }

    function downloadFolder() {

    }

    function onSelectFileChange(file = 0, isAll = false) {
        if (isAll === true) {
            if (selectFiles.length === files.length) {
                setSelectFiles([])
            } else {
                let arr = []
                files.map(value => {
                    arr.push(value._id)
                })
                setSelectFiles(arr)
            }
        } else {
            let isExist = selectFiles.find(value => value === file)
            if (isExist)
                setSelectFiles(selectFiles.filter(value => value !== file))
            else
                setSelectFiles([...selectFiles, file])
        }
    }

    return (
        <Page>
            <div className="disk">
                <Container>
                    <Row>
                        <Col xs={12}>
                            <div className="disk__btns">
                                <Row>
                                    <Col xs={"auto"} className="back-btn">
                                        <div onClick={() => backClickHandler()}><FontAwesome id="arrow-left"/>
                                        </div>
                                    </Col>
                                    <Col xs={"auto"}>
                                        <div className="d-flex back-btn" onClick={()=>downloadFolder()}>
                                            <FontAwesome id="download"/> Скачать
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        </Col>
                    </Row>
                    <Row>
                        <Col xs={12}>
                            <ListFilesPublic
                                loader={loader}
                                files={files}
                                selectedFiles={selectFiles}
                                onSelectFiles={onSelectFileChange}
                            />
                        </Col>
                    </Row>
                </Container>
            </div>

        </Page>
    );
};

PageDiskPublic.propTypes = {

};

export default PageDiskPublic;
