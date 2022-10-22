import React, {useEffect, useState} from 'react';
import {Col, Row} from "reactstrap";
import {useDispatch, useSelector} from "react-redux";
import File from "./file/File";
import FontAwesome from "../../common/FontAwesome";
import {formatSize} from "../../../utils/utils";
import {CSSTransition, TransitionGroup} from "react-transition-group";

import PropTypes from "prop-types";

const FileList = (props) => {
    const {sort, onChangeSort, selectedFiles, onSelectFiles, onUnselectFiles} = props
    const sortDirection = {
        "-1": "sort-desc",
        "1": "sort-asc"
    }

    useEffect(() => {
        if (selectedFiles.length === 0)
            setSelectAll(false)
        else
            setSelectAll(true)
    }, [selectedFiles])

    const fileView = useSelector(state => state.files.view)
    const [selectAll, setSelectAll] = useState(false)

    if (fileView === "PLATE_VIEW") {
        return (
            <div className="file-list_plate">
                <Row>
                    {
                        props.files.length === 0 &&
                        <div className="file-list__not-found">Files not found...</div>
                    }
                    {props.files.map(file => {
                        return (
                            <Col className="px-0" xs={6} md={2} lg={1}>
                                <File
                                    plate
                                    _id={file._id}
                                    name={file.name}
                                    type={file.type}
                                    date={file.date}
                                    size={formatSize(file.size)}

                                />
                            </Col>
                        )
                    })
                    }
                </Row>
            </div>
        )
    }


    const getComponentForSelect = (file) => {
        if (selectAll === true) {
            return (
                <span><FontAwesome id={"check-circle"}/></span>
            )
        }
        if (file && selectedFiles.find(value => value === file.id)) {
            return (
                <span><FontAwesome id={"check-circle"}/></span>
            )
        }
        return (
            <span><FontAwesome id={"circle-o"}/></span>
        )
    }

    function onSelectAllHandler() {
        onSelectFiles(0, true)
    }

    return (
        <div className="file-list">
            <Row>
                <Col xs={12}>
                    <div className="file-list__header">
                        <Row>
                            <Col xs={12} md={8} className="d-flex">
                                <span onClick={() => onSelectAllHandler()}>{getComponentForSelect()}</span>
                                <span className="d-flex sort-field text-start" onClick={() => onChangeSort("name")}>
                                <FontAwesome className="me-2" id={"file-o"}/> Название
                                <FontAwesome className="ms-1"
                                             id={sort.name === "name" ? sortDirection[sort.sortDirection] : "sort"}/>
                            </span>
                            </Col>
                            <Col className="text-end d-none d-md-block" md={2}>
                            <span onClick={() => onChangeSort("date")} className="d-inline-flex sort-field text-end">Дата<FontAwesome
                                className="ms-1"
                                id={sort.name === "date" ? sortDirection[sort.sortDirection] : "sort"}/></span>
                            </Col>
                            <Col className="text-end d-none d-md-block" md={2}>
                            <span onClick={() => onChangeSort("size")} className="d-inline-flex sort-field text-end">Размер<FontAwesome
                                className="ms-1"
                                id={sort.name === "size" ? sortDirection[sort.sortDirection] : "sort"}/></span>
                            </Col>
                        </Row>
                    </div>
                </Col>
                <Col xs={12}>
                    {props.loader === true ?
                        <div className="loader">
                            <div className="lds-ellipsis">
                                <div></div>
                                <div></div>
                                <div></div>
                                <div></div>
                            </div>
                        </div>
                        : <div>
                            {
                                props.files.length === 0 &&
                                <div className="file-list__not-found">Files not found...</div>
                            }
                            <div className="file-list__body">
                                <TransitionGroup>
                                    {props.files.map(file =>
                                        <CSSTransition
                                            key={file._id}
                                            timeout={500}
                                            classNames={'file'}
                                            exit={false}
                                        >
                                            <File
                                                onSelectFile={onSelectFiles}
                                                selectedFiles={selectedFiles}
                                                _id={file._id}
                                                name={file.name}
                                                type={file.type}
                                                date={file.date}
                                                owner={file.user}
                                                size={formatSize(file.size)}

                                            />
                                        </CSSTransition>
                                    )}
                                </TransitionGroup>
                            </div>
                        </div>
                    }
                </Col>
            </Row>

        </div>
    );
};

FileList.propTypes =
    {
        selectedFiles: PropTypes.array,
        onSelectFiles: PropTypes.func,
        onChangeSort: PropTypes.func,
        sort: PropTypes.object,
        files: PropTypes.array,
        loader: PropTypes.bool
    }

export default FileList;
