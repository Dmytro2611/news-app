import React from "react";
import './Footer.css';

function Footer() {
    return (<>
        <div className="container">
            <div className="main-wrapper-wide">
                <footer>
                    <div className="contents">
                        <div>
                            <h1 className="footer-topic">Contact the Publisher</h1>
                            <p>mike@runo.com</p>
                            <p>+944 450 904 505</p></div>
                        <div >
                            <h1 className="footer-topic">Explorate</h1>
                            <p>About</p>
                            <p>Partners</p>
                            <p>Job Opportunities</p>
                            <p>Advertise</p>
                            <p>Membership</p></div>
                        <div>
                            <h1 className="footer-topic">Headquarter</h1>
                            <p>191 Middleville Road,<br />
                                NY 1001, Sydney<br />
                                Australia</p>
                        </div><div>
                            <h1 className="footer-topic">Connections</h1>
                        </div>
                    </div>
                    <div className="sub-footer">
                        <h1 className="sub-footer-title">2021 | RUNO Publisher Studio</h1>
                    </div>
                </footer>
            </div>
        </div>


    </>);
};

export default Footer