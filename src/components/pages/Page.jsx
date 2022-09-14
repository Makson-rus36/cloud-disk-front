import React from 'react';
import Navbar from "../navbar/Navbar";

const Page = (props) => {
    return (
        <div>
            <Navbar/>
            {props.children}
        </div>
    );
};

export default Page;
