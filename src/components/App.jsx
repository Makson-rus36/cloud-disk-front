import Navbar from "./navbar/Navbar";
import {BrowserRouter, Route, Routes, useLocation, useNavigate} from "react-router-dom";
import Registration from "./auth/registration/Registration";
import Login from "./auth/login/Login";
import {URL_ROUTES} from "../utils/routes";
import {useDispatch, useSelector} from "react-redux";
import Home from "./pages/Home";
import {useEffect} from "react";
import {check_auth} from "../actions/user";
import NotFound from "./pages/NotFound";
import PageDisk from "./pages/PageDisk";
import {Alert} from "reactstrap";
import {FlashStatuses} from "./common/FlashStatuses";
import {setPublic} from "../reducers/appReducer";
import PageDiskPublic from "./pages/PageDiskPublic";

function App() {
    const isAuth = useSelector(state => state.user.isAuth)
    const notifications = useSelector(state => state.notification.notification)
    const dispatch = useDispatch()

    useEffect(() => {
        console.log("INIT")
        dispatch(check_auth())
    }, [])

    useEffect(() => {
        const isPublic = window.location.pathname.includes("/public")
        const linkId = isPublic?window.location.pathname.split("/public/")[1]:0
        dispatch(setPublic(isPublic, linkId))
    }, [window.location.pathname])

    return (
        <BrowserRouter>
            <div>
                <div className="g-flash-block">
                    {notifications.length > 0 &&
                        notifications.map(value => {
                            console.log(value.type)
                            return (<FlashStatuses
                                type={value.type ? value.type : "info"}
                                message={value.message}
                            />)
                        })
                    }
                </div>
                {!isAuth &&
                    <Navbar/>
                }
                {!isAuth &&
                    <Routes>
                        <Route path={URL_ROUTES.REGISTRATION} element={<Registration/>}/>
                        <Route path={URL_ROUTES.LOGIN} element={<Login/>}/>
                        <Route exact path={`${URL_ROUTES.PUBLIC_DISK}/:id`} element={<PageDisk isShowNavbar={false}/>}/>
                        <Route path='*' element={<NotFound/>}/>
                    </Routes>
                }
                {isAuth &&
                    <Routes>
                        <Route path={URL_ROUTES.HOME} element={<Home/>}/>
                        <Route exact path={URL_ROUTES.DISK} element={<PageDisk/>}/>
                        <Route exact path={`${URL_ROUTES.PUBLIC_DISK}/:id`} element={<PageDisk/>}/>
                        <Route path='*' element={<NotFound/>}/>
                    </Routes>
                }
            </div>
        </BrowserRouter>
    );
}

export default App;
