import React, {useCallback, useEffect, useState} from 'react';
import Page from "./Page";
import {useDispatch, useSelector} from "react-redux";
import {createDir, downloadPublicFolder, getFiles, uploadFile} from "../../actions/file";
import {Col, Container, Row} from "reactstrap";
import FontAwesome from "../common/FontAwesome";
import FileList from "../disk/fileList/FileList";
import NewFilePopup from "../disk/NewFilePopup";
import {pushToStack, setCurrentDir, setViewList, setViewPlate} from "../../reducers/fileReducer";
import Uploader from "../disk/uploader/Uploader";
import Input from "../common/Input";
import _debounce from 'lodash/debounce';
import {useLocation} from "react-router-dom";
import NewShareFilesPopup from "../disk/NewShareFilesPopup";


const PageDisk = (props) => {
    const [showCreateDir, setShowCreateDir] = useState(false)
    const [showShareFiles, setShowShareFiles] = useState(false)
    const dispatch = useDispatch()

    const fileView = useSelector(state => state.files.view)
    const debounceFn = useCallback(_debounce(handleDebounceFn, 500), []);
    const loader = useSelector(state => state.app.loader)
    const files = useSelector(state => state.files.files)
    const user = useSelector(state => state.user.currentUser)
    const [selectFiles, setSelectFiles] = useState([])
    const error_selector = useSelector(state => state.files.error)
    const currentDir = useSelector(state => state.files.currentDir)
    const dirStack = useSelector(state => state.files.dirStack)
    const [dragEnter, setDragEnter] = useState(false)
    const isPublic = useSelector(state => state.app.isPublic)
    const linkId = useSelector(state => state.app.linkId)
    const location = useLocation()
    const [sort, setSort] = useState({
        name: "type",
        sortDirection: "1"
    })
    const [search, setSearchText] = useState("")

    useEffect(() => {
        dispatch(getFiles(currentDir, sort, search, isPublic, linkId))
    }, [currentDir, sort, user, isPublic, linkId])

    function createDirHandler() {
        setShowCreateDir(!showCreateDir)
    }

    function showShareModal() {
        setShowShareFiles(!showShareFiles)
    }

    function handleDebounceFn(dir, sort, inputValue) {
        dispatch(getFiles(dir, sort, inputValue, isPublic, linkId))
    }

    function closePopup() {
        setShowCreateDir(!showCreateDir)
    }

    function closeShareModal() {
        setShowShareFiles(!showShareFiles)
    }

    function onChangeSort(name) {
        let direction = "-1"
        if (sort.name === name) {
            direction = sort.sortDirection === "1" ? "-1" : "1"
            if (sort.sortDirection === "1") {
                name = "type"
                direction = "1"
            }
        }

        setSort({
            name: name,
            sortDirection: direction
        })
    }

    function onChangeSearch(value) {
        setSearchText(value);
        debounceFn(currentDir, sort, value);
    }

    function getPath() {
        return (<div className={"path-folder-container"}>
            {currentDir === null &&
                <div className={"active"}>Мои файлы</div>
            }
            {currentDir !== null &&
                dirStack.map((dir, index) => {
                        if (dir!==null && dirStack.findIndex(d=>d!==null && d.id===dir.id)===-1) {
                            function openDirHandler() {
                                dispatch(pushToStack(currentDir))
                                dispatch(setCurrentDir({id: dir.id, name: dir.name}))
                            }

                            if (dir === null)
                                return (<div><span>Мои файлы</span><span className={"delimetr"}>></span></div>)
                            return (
                                <div><span onClick={() => openDirHandler()}>{dir.name}</span><span
                                    className={"delimetr"}>></span></div>
                            )
                        }
                    }
                )
            }
            {
                currentDir !== null &&
                <div className={"active"}>{currentDir.name}</div>
            }
        </div>)
    }


    function backClickHandler() {
        const backDirId = dirStack.pop()
        dispatch(setCurrentDir(backDirId))
    }

    function uploadFileHandler(event) {
        const files = [...event.target.files]
        files.forEach(file => {
            dispatch(uploadFile(file, currentDir ? currentDir.id : currentDir))
        })
    }

    function dragEnterHandler(event) {
        event.preventDefault()
        event.stopPropagation()
        setDragEnter(true)
    }

    function dragLeaveHandler(event) {
        event.preventDefault()
        event.stopPropagation()
        setDragEnter(false)
    }

    function dragOverHandler(event) {
        event.preventDefault()
        event.stopPropagation()
        setDragEnter(true)
    }

    function dropHandler(event) {
        event.preventDefault()
        event.stopPropagation()
        let files = [...event.dataTransfer.files]
        setDragEnter(false)
        files.forEach(file => {
            dispatch(uploadFile(file, currentDir ? currentDir.id : currentDir))
        })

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

    async function downloadFolder() {
        await downloadPublicFolder(linkId)
    }

    function openShareModal() {
        console.log(selectFiles)
        setShowShareFiles(true)
    }

    return (
        <div>
            {error_selector.length > 0 &&
                error_selector.map((value) => {
                        return (<div>{value}</div>)
                    }
                )
            }
            <NewFilePopup
                closePopup={closePopup}
                isShow={showCreateDir}
                currentDir={currentDir}
            />
            <NewShareFilesPopup
                closePopup={closeShareModal}
                isShow={showShareFiles}
                files={selectFiles}
            />
            <Uploader/>
            <Page isShowNavbar={props.isShowNavbar}>
                {dragEnter === false ?
                    <div className="disk"
                         onDragEnter={dragEnterHandler}
                         onDragLeave={dragLeaveHandler}
                         onDragOver={dragOverHandler}
                    >
                        <Container>
                            <Row>
                                <Col xs={12} className="">
                                    <div className="disk__btns">
                                        <Row>
                                            <Col xs={"auto"} className="back-btn">
                                                <div onClick={() => backClickHandler()}><FontAwesome id="arrow-left"/>
                                                </div>
                                            </Col>
                                            {isPublic === true && linkId !== 0 &&
                                                <Col xs={"auto"}>
                                                    <div className="d-flex back-btn" onClick={() => downloadFolder()}>
                                                        <FontAwesome id="download"/> Скачать
                                                    </div>
                                                </Col>
                                            }
                                            {isPublic === false &&
                                                <Col xs={"auto"}>
                                                    <div onClick={() => createDirHandler()}
                                                         className="d-flex create-dir">
                                                        <FontAwesome className="me-1 " id="folder-o"/>Создать папку
                                                    </div>
                                                </Col>
                                            }
                                            {isPublic === false &&
                                                <Col xs={"auto"} className="d-flex">
                                                    <input multiple={true}
                                                           onChange={(event) => uploadFileHandler(event)}
                                                           type="file" id={"file-upload"} className="d-none"/>
                                                    <label htmlFor="file-upload"
                                                           className="create-file d-flex"><FontAwesome
                                                        className="me-1 " id="file-o"/>Загрузить файл</label>
                                                </Col>
                                            }
                                            {isPublic === false &&
                                                selectFiles.length > 0 &&
                                                <Col xs={"auto"}>
                                                    <div className="d-flex create-dir" onClick={() => openShareModal()}>
                                                        <FontAwesome id={"share"}/> Поделиться
                                                    </div>
                                                </Col>
                                            }
                                        </Row>
                                    </div>
                                </Col>
                            </Row>
                            <Row>
                                <Col xs={6}>
                                    <div className="d-flex view">
                                        <FontAwesome
                                            className={fileView === "LIST_VIEW" ? 'selected' : ''}
                                            id="list"
                                            onClick={() => dispatch(setViewList())}
                                        />
                                        <FontAwesome
                                            className={fileView !== "LIST_VIEW" ? 'selected' : ''}
                                            id="th-large"
                                            onClick={() => dispatch(setViewPlate())}
                                        />
                                    </div>
                                </Col>
                                <Col xs={6}>
                                    <div className="search-files">
                                        <Input type="text"
                                               placeholder="Поиск файлов..."
                                               value={search}
                                               onChange={onChangeSearch}
                                        />
                                    </div>
                                </Col>
                            </Row>
                            <Row>
                                <Col xs={12}>
                                    {getPath()}
                                </Col>
                            </Row>
                            <Row>
                                <Col xs={12}>
                                    <FileList loader={loader}
                                              files={files}
                                              sort={sort}
                                              selectedFiles={selectFiles}
                                              onSelectFiles={onSelectFileChange}
                                              onChangeSort={onChangeSort}/>
                                </Col>
                            </Row>
                        </Container>
                    </div>
                    :
                    <div className="drop-area"
                         onDrop={dropHandler}
                         onDragEnter={dragEnterHandler}
                         onDragLeave={dragLeaveHandler}
                         onDragOver={dragOverHandler}
                    >
                        Перетащите файлы сюда
                    </div>
                }
            </Page>
        </div>
    );
};

PageDisk.defaultProps = {
    isShowNavbar: true
}

export default PageDisk;
