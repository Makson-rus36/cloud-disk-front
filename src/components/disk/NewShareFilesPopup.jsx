import React, {useRef, useState} from 'react';
import {API} from "../../utils/api";
import Input from "../common/Input";
import Button from "../common/Button";
import {Modal as ModalR, ModalHeader, ModalBody} from 'reactstrap';
import {useDispatch, useSelector} from "react-redux";
import {createDir, createShareFiles} from "../../actions/file";
import {delErrorFile} from "../../reducers/fileReducer";
import {useNavigate} from "react-router-dom";

const NewShareFilesPopup = (props) => {
    const [value, setValue] = useState("")
    const [isCopied, setIsCopied] = useState(false)
    const [publicLink, setPublicLink] = useState("")
    let inputPublicLinRef = useRef();
    const dispatch = useDispatch()
    const createShare = async () => {
        const link = API.SELF_ENDPOINT + "/public/" + await createShareFiles(props.files, value)
        setPublicLink(link)
    }
    return (
        <ModalR
            isOpen={props.isShow}
            className="popup"
            toggle={() => {
                setValue("");
                setPublicLink("");
                setIsCopied(false)
                props.closePopup()
            }}
        >
            <ModalHeader className="has-title" toggle={() => {
                setValue("");
                setPublicLink("");
                setIsCopied(false)
                props.closePopup()
            }}>
                <div className="popup__content_header">
                    Поделиться файлами
                </div>
            </ModalHeader>
            <ModalBody>
                <div className="popup__content_body">
                    <Input value={value}
                           onChange={(v) => {
                               setValue(v)
                           }
                           }
                           label="Название общей папки"
                           placeholder="Введите название общей папки"
                           type="text"/>
                    <div className={`${publicLink.length===0?'d-none':'d-block'}`}>
                        <Input value={publicLink}
                               refLink={inputPublicLinRef}
                               readonly
                               label="Название общей папки"
                               placeholder="Введите название общей папки"
                               type="text"/>
                        <Button className="mt-2" btn_success={isCopied} onClick={() => {
                            setIsCopied(true)
                            if (window.isSecureContext) {
                                navigator.clipboard.writeText(publicLink)
                            } else {
                                console.log(inputPublicLinRef)
                                inputPublicLinRef.current.select();
                                document.execCommand('copy');
                                // This is just personal preference.
                                // I prefer to not show the whole text area selected.
                                inputPublicLinRef.current.focus();
                            }

                        }} text={isCopied===false?"Скопировать в буфер обмена":"Скопировано!"}/>
                    </div>


                </div>
                <div className="popup__content_footer">
                    {publicLink.length === 0 &&
                        <Button onClick={() => {
                            createShare()
                        }} text={"Открыть общий доступ"}/>
                    }
                </div>
            </ModalBody>
        </ModalR>
    );
};

export default NewShareFilesPopup;
