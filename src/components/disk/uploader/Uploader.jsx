import React from 'react';
import {Col, Container, Row} from "reactstrap";
import FontAwesome from "../../common/FontAwesome";
import {useDispatch, useSelector} from "react-redux";
import {hideUploader, removeUploadFile} from "../../../reducers/uploadReducer";

const Uploader = () => {
    const files = useSelector(state => state.upload.files)
    const isVisible = useSelector(state => state.upload.isVisible)
    const dispatch = useDispatch()

    return (isVisible === true &&
        <div className="uploader">

            <div className="uploader__header">
                <Container className="justify-content-between">
                    <Row>
                        <Col xs={"auto"} className="uploader__header_title">Загрузки</Col>
                        <Col xs={1} className="uploader__header_close ms-auto px-0"><FontAwesome onClick={()=>dispatch(hideUploader())} id="close"/></Col>
                    </Row>
                </Container>
            </div>
            <div className="uploader__body">
                <Container>
                    {files.map((file, index) => {
                        return (
                            <Row className="uploader__body_file">
                                <Col xs={2}>№{index + 1}</Col>
                                <Col xs={6} className="name">{file.name}</Col>
                                <Col xs={3} className="progress_upload align-baseline ms-auto">
                                    <progress max={100}  value={file.progress}/>
                                </Col>
                                <Col xs={1} className="px-0"><FontAwesome onClick={()=>dispatch(removeUploadFile(file.id))} id={"close"}/></Col>
                            </Row>
                        )
                    })}
                </Container>
            </div>
        </div>
    );
};

export default Uploader;
