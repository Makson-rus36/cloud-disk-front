import React from 'react';
import PropTypes from 'prop-types';

const FontAwesome = (props) => {
    return (<div>
            <span onClick={props.onClick} className={`fa fa-${props.id} ${props.className} me-1`}></span>
        </div>
    );
};
FontAwesome.propTypes = {
    id: PropTypes.string,
    className: PropTypes.string,
    onClick: PropTypes.func
}

export default FontAwesome;
