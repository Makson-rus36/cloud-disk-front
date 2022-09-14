import React, {useState} from 'react';
import {Alert, Col, Container, Row} from "reactstrap";
import Input from "../../common/Input";
import Button from "../../common/Button";
import {registration} from "../../../actions/user";
import {useNavigate} from "react-router-dom";
import {URL_ROUTES} from "../../../utils/routes";

const Registration = (props) => {
    const navigate = useNavigate()
    const [isSuccessReg, setSuccessReg] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorsEmail, setErrorsEmail] = useState([])
    const [errorsPassword, setErrorsPassword] = useState([])
    const updateEmail = (value) => {
        setErrorsEmail([])
        setEmail(value)
    }
    const updatePassword = (value) => {
        setErrorsPassword([])
        setPassword(value)
    }
    const registrationResult = () => {
        registration(email, password).then(value => {
            setSuccessReg(true)
            setTimeout(()=>{
                navigate(URL_ROUTES.LOGIN)
            }, 2000)
        }).catch(error => {
            let errorsEmail = []
            let errorsPassword = []
            if (error.response.data.message.email) {
                errorsEmail.push([error.response.data.message.email])
            }
            if (error.response.data.errors && error.response.data.errors.errors) {
                error.response.data.errors.errors.map(e => {
                    if (e.param === "password") {
                        errorsPassword.push(e.msg)
                    }
                    if (e.param === "email") {
                        errorsEmail.push(e.msg)
                    }
                })
            }
            setErrorsEmail(errorsEmail);
            setErrorsPassword(errorsPassword)
        })
    }
    return (
        <div className="registration ">
            <Container>
                <Row>
                    <Col xs={12} className="align-items-center">
                        <div className="registration__form mx-auto">
                            <Row>
                                <Col xs={12} className="d-flex align-items-center">
                                    <div className="mx-auto registration__form__title">Регистрация</div>
                                </Col>
                                {isSuccessReg===true&&
                                    <Col xs={12}>
                                        <Alert color="success">
                                            User registration successful
                                        </Alert>
                                    </Col>
                                }
                                <Col xs={12} className="my-2">
                                    <Input errors={errorsEmail} onChange={updateEmail} value={email} type="email"
                                           placeholder="Enter e-mail..." label="E-mail"/>
                                </Col>
                                <Col xs={12} className="my-2">
                                    <Input errors={errorsPassword} onChange={updatePassword} value={password}
                                           type="password" placeholder="Enter password..." label="Пароль"/>
                                </Col>
                                <Col xs={12} className="my-2 d-flex">
                                    <Button onClick={() => {
                                        registrationResult()
                                    }}
                                            className="mx-auto"
                                            disabled={false}
                                            text={"Зарегистрироваться"}/>
                                </Col>
                            </Row>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Registration;
