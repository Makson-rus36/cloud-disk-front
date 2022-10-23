import React, {useState} from 'react';
import Navbar from "../navbar/Navbar";
import {Col, Container, Row} from "reactstrap";
import FontAwesome from "../common/FontAwesome";
import {logoutUser} from "../../reducers/userReducer";
import {URL_ROUTES} from "../../utils/routes";
import {API} from "../../utils/api";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";


const Page = (props) => {
    const isAuth = useSelector(state => state.user.isAuth)
    const user = useSelector(state => state.user.currentUser)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [showModalProfile, setShowModalProfile] = useState(true)

    return (
        <div >
            {props.isShowNavbar === true &&
                <Navbar/>
            }

            {props.children}
        </div>
    );
};

Page.defaultProps={
    isShowNavbar: true
}

export default Page;
