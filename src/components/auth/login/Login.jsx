import React, {useState} from 'react';
import {Col, Container, Row} from "reactstrap";
import Input from "../../common/Input";
import Button from "../../common/Button";
import {login} from "../../../actions/user";
import {useDispatch} from "react-redux";
import {setUser} from "../../../reducers/userReducer";
import {useNavigate} from "react-router-dom";
import {URL_ROUTES} from "../../../utils/routes";
import {updateUser} from "../../../reducers/appReducer";


const Login = (props) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorsEmail, setErrorsEmail] = useState([])
    const [errorsPassword, setErrorsPassword] = useState([])
    const updateEmail = (value)=>{
        setEmail(value)
        setErrorsEmail([])
    }
    const updatePassword = (value)=>{
        setPassword(value)
        setErrorsPassword([])
    }
    const loginResult=async ()=>{
        login(email, password).then(value => {
            dispatch(setUser(value.data.user))
            dispatch(updateUser(value.data.user.id))
            localStorage.setItem("token", value.data.token)
            navigate(URL_ROUTES.DISK)
        }).catch(error=>{
            if (error.response.data.message.email) {
                setErrorsEmail([error.response.data.message.email])
            }
            if (error.response.data.message.password) {
                setErrorsPassword([error.response.data.message.password])
            }
        })
    }
    return (
        <div className="registration">
            <Container>
                <Row>
                    <Col xs={12} className="align-items-center">
                        <div className="registration__form mx-auto">
                            <Row>
                                <Col xs={12} className="d-flex align-items-center">
                                    <div className="mx-auto registration__form__title">Авторизация</div>
                                </Col>
                                <Col xs={12} className="my-2">
                                    <Input errors={errorsEmail} value={email} onChange={updateEmail} type="email" placeholder="Enter e-mail..." label="E-mail"/>
                                </Col>
                                <Col xs={12} className="my-2">
                                    <Input errors={errorsPassword} value={password} onChange={updatePassword} type="password" placeholder="Enter password..." label="Пароль"/>
                                </Col>
                                <Col xs={12} className="my-2 d-flex">
                                    <Button onClick={()=>{loginResult()}}
                                            className="mx-auto"
                                            disabled={false}
                                            text={"Войти"}/>
                                </Col>
                            </Row>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Login;
