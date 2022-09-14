import React from 'react';
import FontAwesome from "../common/FontAwesome";
import {Col, Container, Row} from "reactstrap";
import {useNavigate} from "react-router-dom";
import {URL_ROUTES} from "../../utils/routes";
import {useDispatch, useSelector} from "react-redux";
import {logoutUser} from "../../reducers/userReducer";

const Navbar = () => {
    const isAuth = useSelector(state=>state.user.isAuth)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    return (
        <div className="navbar_custom">
            <Container>
                <Row>
                    <Col xs={'auto'} className="navbar_custom__logo">
                        <FontAwesome id="cloud"/>
                        <div className="navbar_custom_header">Cloud disk</div>
                    </Col>
                    {!isAuth &&
                        <Col xs={'auto'} className="ms-auto">
                            <div onClick={() => {
                                navigate(URL_ROUTES.LOGIN)
                            }} className="navbar_custom__login">
                                Вход
                            </div>
                        </Col>
                    }
                    {!isAuth &&
                        <Col xs={'auto'}>
                            <div onClick={() => {
                                navigate(URL_ROUTES.REGISTRATION)
                            }} className="navbar_custom__registration">Регистрация
                            </div>
                        </Col>
                    }
                    {
                        isAuth&&
                        <Col xs={"auto"} className="ms-auto">
                            <div onClick={async () => {
                                dispatch(logoutUser())
                                localStorage.removeItem("token")
                                navigate(URL_ROUTES.LOGIN)
                            }} className="navbar_custom__login">
                                Выход
                            </div>
                        </Col>
                    }

                </Row>
            </Container>
        </div>
    );
};

export default Navbar;
