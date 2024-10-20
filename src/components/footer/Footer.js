import React from "react";
import './Footer.css';
import behance from "../../icons/behance.png";
import facebook from "../../icons/facebook.png";
import pinterest from "../../icons/pinterest.png";
import twitter from "../../icons/twitter.png";
import youtube from "../../icons/youtube.png";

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
                        </div>
                        <div>
                            <h1 className="footer-topic">Connections</h1>
                            <div className="footer-img-list">
                                <img src={facebook} />
                                <img src={twitter} />
                                <img src={youtube} />
                                <img src={pinterest} />
                                <img src={behance} />
                            </div>
                        </div>
                    </div>
                    <div className="sub-footer">
                        <h1 className="sub-footer-title">2021 | RUNO Publisher Studio</h1>
                        <p className="sub-footer-subscribe">Subscribe Now</p>
                    </div>
                </footer>
            </div>
        </div>


    </>);
};

export default Footer