import React, {useState} from 'react';
import Input from "../common/Input";
import Button from "../common/Button";
import {Modal as ModalR, ModalHeader, ModalBody} from 'reactstrap';
import {useDispatch, useSelector} from "react-redux";
import {createDir} from "../../actions/file";
import {delErrorFile} from "../../reducers/fileReducer";

const NewFilePopup = (props) => {
    const [value, setValue] = useState("")
    const dispatch = useDispatch()
    const createFile = () => {
        dispatch(createDir(props.currentDir?props.currentDir.id:null, value))
        setValue("")
        props.closePopup()
    }
    return (
        <ModalR
            isOpen={props.isShow}
            className="popup"
            toggle={props.closePopup}
        >
            <ModalHeader className="has-title" toggle={props.closePopup}>
                <div className="popup__content_header">
                    Создать папку
                </div>
            </ModalHeader>
            <ModalBody>
                <div className="popup__content_body">
                    <Input value={value}
                           onChange={(v) => {
                               setValue(v)
                           }
                           }
                           label="Название"
                           placeholder="Введите название папки..."
                           type="text"/>
                </div>
                <div className="popup__content_footer">
                    <Button onClick={() => {
                        createFile()
                    }} text="Сохранить"/>
                </div>
            </ModalBody>
        </ModalR>
    );
};

export default NewFilePopup;
