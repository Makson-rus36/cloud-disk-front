import React from 'react';
import PropTypes from "prop-types";

const Button = (props) => {
    return (
        <div className={`${props.className} button-js`}>
            <button
                onClick={props.onClick}
                disabled={props.disabled}
                className="btn btn-primary">{props.text}
            </button>
        </div>
    );
};
Button.propTypes = {
    className: PropTypes.string,
    text: PropTypes.string,
    disabled: PropTypes.bool,
    onClick: PropTypes.func
}

export default Button;
