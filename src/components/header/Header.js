import React from "react";
import "./Header.css";
import { NavLink } from "react-router-dom";
import behance from "../../icons/behance.png";
import facebook from "../../icons/facebook.png";
import pinterest from "../../icons/pinterest.png";
import twitter from "../../icons/twitter.png";
import youtube from "../../icons/youtube.png";
import searchIcon from "../../icons/search.png";

function Header() {
    return (
        <>
            <div className="container">
                <div className="main-wrapper-wide">
                    <header>
                        <h1 className="runo">RUNO</h1>

                        <nav className="nav-links">
                            <NavLink to="/" className={(navData) => navData.isActive ? "nav-active" : ""}>Home</NavLink>
                            <NavLink to="/about" className={(navData) => navData.isActive ? "nav-active" : ""}>About</NavLink>
                            <NavLink to="/article" className={(navData) => navData.isActive ? "nav-active" : ""}>Articles</NavLink>
                            <a>Contact Us</a>
                            <div className="nav-line"></div>
                            <div className="header-img-list">
                                <img src={facebook} />
                                <img src={twitter} />
                                <img src={youtube} />
                                <img src={pinterest} />
                                <img src={behance} />
                                <div className="nav-line"></div>
                                <img src={searchIcon} />
                            </div>
                        </nav>

                    </header>
                </div>
            </div>
            <div className="container">
                <div className="main-wrapper">
                    <section id="main-slider">
                        <div className="slider-container">
                            <div className="slider">
                                <div className="main-btn">
                                    <button className="slider-btn">ADVENTURE</button></div>
                                <h1 className="slider-title">Richird Norton photorealistic<br /> rendering as real photos</h1>
                                <div className="slider-description">
                                    <div className="slider-description-info">
                                        <p className="slider-info-date">08.08.2021</p>
                                        <div className="slider-info-line"></div>
                                    </div>
                                    <p className="slider-comment">Progressively incentivize cooperative systems through technically sound <br /> functionalities. The credibly productivate seamless data</p>
                                </div>
                                <div className="dots">
                                    <div className="dot activated-dot"></div>
                                    <div className="dot"></div>
                                    <div className="dot"></div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}

export default Header;