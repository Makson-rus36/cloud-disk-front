import React from 'react';
import PropTypes from "prop-types";

const Input = (props) => {
    console.log("R",props.refLink)
    return (
        <div className={`${props.className} input-js ${props.errors.length>0?'error':''}`}>
            <div className="label">{props.label}</div>
            <input value={props.value}
                   ref={props.refLink}
                   onChange={(e)=>props.onChange(e.target.value)}
                   className="w-100" type={props.type}
                   placeholder={props.placeholder}
            />
            <div className="errors">
                {props.errors.map((error, index) => {
                    return(
                        <div key={index}>{error}</div>
                    )
                })}
            </div>
        </div>
    );
};

Input.defaultProps = {
    errors: []
}

Input.propTypes = {
    className: PropTypes.string,
    onChange: PropTypes.func,
    value: PropTypes.any,
    errors: PropTypes.array,
    type: PropTypes.string,
    placeholder: PropTypes.string,
    label: PropTypes.oneOfType([PropTypes.string, PropTypes.object])
}

export default Input;
