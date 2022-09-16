import React, {useRef, useState} from 'react';
import FontAwesome from "../common/FontAwesome";
import {Col, Container, Dropdown, DropdownItem, DropdownMenu, DropdownToggle, Row} from "reactstrap";
import {useNavigate} from "react-router-dom";
import {URL_ROUTES} from "../../utils/routes";
import {useDispatch, useSelector} from "react-redux";
import {logoutUser} from "../../reducers/userReducer";
import {API} from "../../utils/api";
import {updateAvatar} from "../../actions/user";

const Navbar = () => {
    const isAuth = useSelector(state => state.user.isAuth)
    const user = useSelector(state => state.user.currentUser)
    const dispatch = useDispatch()
    const updAvatar = useRef()
    const navigate = useNavigate()
    const [showModalProfile, setShowModalProfile] = useState(false)

    function updateAvatarHandler(e) {
        console.log("FILE: ", e.target.files[0])
        dispatch(updateAvatar(e.target.files[0]))
    }

    return (
        <div className="navbar_custom">
            <input
                onChange={(event) => updateAvatarHandler(event)}
                multiple={false}
                className="d-none"
                ref={updAvatar}
                type="file"
                accept="image/jpeg, image/jpg"
            />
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
                    {isAuth &&
                        <Col xs={"auto"} className="ms-auto">
                            <Dropdown className="dropdown-profile" direction="down"
                                      toggle={() => setShowModalProfile(!showModalProfile)} isOpen={showModalProfile}>

                                {user.avatar && <DropdownToggle
                                    style={{
                                        cursor: "pointer",
                                        backgroundImage: `url("${API.STATIC.FETCH_AVATAR({id: user.avatar})}")`,
                                        backgroundSize: "cover",
                                        minHeight: "32px",
                                        minWidth: "32px",
                                        marginTop: "4px",
                                        borderRadius: "100%",
                                        marginBottom: "9px",
                                        paddingLeft: "10px",
                                        paddingRight: "10px",
                                        backgroundRepeat: "no-repeat",
                                        backgroundPosition: "center"
                                    }}>
                                </DropdownToggle>}
                                {!user.avatar &&
                                    <DropdownToggle style={{marginTop: "-6px"}}>
                                        <div className="avatar-null">
                                            <FontAwesome id="user-circle-o"/>
                                        </div>
                                    </DropdownToggle>}
                                <DropdownMenu right className="dropdown-menu-right" style={{inset: "none"}}>
                                    <DropdownItem toggle={false}>
                                        <div className="modal-profile">
                                            <Container>
                                                <Row>
                                                    <Col xs={'auto'} className="navbar_custom__logo small-text">
                                                        <FontAwesome id="cloud"/>
                                                        <div className="navbar_custom_header">Cloud disk</div>
                                                    </Col>
                                                    {
                                                        isAuth &&
                                                        <Col xs={"auto"} className="ms-auto ">
                                                            <div onClick={async () => {
                                                                dispatch(logoutUser())
                                                                localStorage.removeItem("token")
                                                                navigate(URL_ROUTES.LOGIN)
                                                            }} className="navbar_custom__login small-text">
                                                                Выход
                                                            </div>
                                                        </Col>
                                                    }
                                                </Row>
                                                <Row>
                                                    <Col xs={4}>
                                                        {user.avatar &&
                                                            <div className="">

                                                                <div
                                                                    onClick={(e) => {
                                                                        console.log("A", updAvatar)
                                                                        updAvatar.current.click()
                                                                    }}
                                                                    style={{
                                                                        cursor: "pointer",
                                                                        backgroundImage: `url("${API.STATIC.FETCH_AVATAR({
                                                                            id: user.avatar,
                                                                            width: 128,
                                                                            height: 128
                                                                        })}")`,
                                                                        backgroundSize: "cover",
                                                                        minHeight: "32px",
                                                                        minWidth: "32px",
                                                                        height: "60px",
                                                                        width: "60px",
                                                                        borderRadius: "100%",
                                                                        paddingLeft: "10px",
                                                                        paddingRight: "10px",
                                                                        backgroundRepeat: "no-repeat",
                                                                        backgroundPosition: "center"
                                                                    }}/>
                                                            </div>
                                                        }
                                                        {!user.avatar &&
                                                            <div className="avatar-null">
                                                                <FontAwesome onClick={(e) => {
                                                                    console.log("A", updAvatar)
                                                                    updAvatar.current.click()
                                                                }} id="user-circle-o"/>
                                                            </div>
                                                        }
                                                    </Col>
                                                    <Col xs={8}>
                                                        <Row className="info-block">
                                                            <Col className="ps-0 " xs={12}><span
                                                                className="email">{user.email}</span></Col>
                                                            <Col className="ps-0 mt-1 " xs={12}><span className="link">Моя учетная запись</span></Col>
                                                        </Row>
                                                    </Col>
                                                </Row>
                                                <Row>

                                                </Row>
                                            </Container>
                                        </div>
                                    </DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        </Col>
                    }
                    {/*{
                        isAuth &&
                        <Col xs={"auto"}>
                            <div onClick={async () => {
                                dispatch(logoutUser())
                                localStorage.removeItem("token")
                                navigate(URL_ROUTES.LOGIN)
                            }} className="navbar_custom__login">
                                Выход
                            </div>
                        </Col>
                    }*/}

                </Row>
            </Container>
        </div>


    );
};

export default Navbar;
