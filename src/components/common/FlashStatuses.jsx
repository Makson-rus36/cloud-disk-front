import React from 'react';
import PropTypes from "prop-types";
import {Alert} from "reactstrap";
import {useDispatch} from "react-redux";
import {delNotification} from "../../reducers/notificationReducer";

export const InfoStatus = ({ children }) => {
    return (
        <Alert color="info">{children}</Alert>
    );
};

export const ErrorStatus = ({ children }) => {
    return (
        <Alert color="danger">
            {children}
        </Alert>
    );
};

export const WarningStatus = ({ children }) => {
    return (
        <Alert color="warning">
            {children}
        </Alert>
    );
};

export const SuccessStatus = ({ children }) => {
    return (
        <Alert color="success">
            {children}
        </Alert>
    );
};

InfoStatus.propTypes = {
    children: PropTypes.any,
};
ErrorStatus.propTypes = {
    children: PropTypes.any,
};
WarningStatus.propTypes = {
    children: PropTypes.any,
};
SuccessStatus.propTypes = {
    children: PropTypes.any,
};

export const FlashStatuses = (props) => {
    const dispatch = useDispatch()
    let status = ""
    switch (props.type) {
        case "error":{
            status= <ErrorStatus>{props.message}</ErrorStatus>
            break;
        }
        case "success":{
            status= <SuccessStatus>{props.message}</SuccessStatus>
            break;
        }
        case "warning":{
            status= <WarningStatus>{props.message}</WarningStatus>
            break;
        }
        case "info":{
            status= <InfoStatus>{props.message}</InfoStatus>
            break;
        }
    }

    return (
        <div className="g-flash-messages">
            {status}
        </div>
    );
};
FlashStatuses.propTypes={
    message: PropTypes.any,
    type: PropTypes.string
}


