import React from "react";
import "./Main.css"
import blog1 from "../../img/blog1.png"

function Main() {
    return (
        <>
            <div className="container">
                <div className="main-wrapper-medium">
                    <section id="main-content">
                        <h1 className="main-title">Popular topics</h1>
                        <nav className="main-content-nav">
                            <div className="left-side-nav">
                                <p className="activated-btn">All</p>
                                <p>Adventure</p>
                                <p>Travel</p>
                                <p>Fashion</p>
                                <p>Technology</p>
                                <p>Branding</p>
                            </div>
                            <p>View All</p>
                        </nav>
                        <div className="blog-list-top">
                            <div className="blog">
                                <img className="blog-image" src={blog1}></img>
                                <p className="blog-label">ADVENTURE</p>
                                <p className="blog-data">08.08.2021</p>
                                <h1 className="blog-title">Dream destinations to visit this<br />
                                    year in Paris</h1>
                                <p className="blog-text">Progressively incentivize cooperative systems through<br />
                                    technically sound functionalities. Credibly productivate<br />
                                    seamless data with flexible schemas.</p>
                                   
                            </div>
                            <div className="blog">
                                <img className="blog-image" src={blog1}></img>
                                <p className="blog-label">TRAVEL</p>
                                <p className="blog-data">08.08.2021</p>
                                <h1 className="blog-title">Breathtaking first-person photos<br />
                                around Europe
                                    </h1>
                                <p className="blog-text">Progressively incentivize cooperative systems through<br />
                                    technically sound functionalities. Credibly productivate<br />
                                    seamless data with flexible schemas.</p>
                                   
                            </div>
                            <div className="blog">
                                <img className="blog-image" src={blog1}></img>
                                <p className="blog-label">TECHNOLOGY</p>
                                <p className="blog-data">08.08.2021</p>
                                <h1 className="blog-title">What collectors need to know about<br />
                                authenticity
                                   </h1>
                                <p className="blog-text">Progressively incentivize cooperative systems through<br />
                                    technically sound functionalities. Credibly productivate<br />
                                    seamless data with flexible schemas.</p>
                                   
                            </div>
                                   <div className="blog">
                                <img className="blog-image" src={blog1}></img>
                                <p className="blog-label">FASHION</p>
                                <p className="blog-data">08.08.2021</p>
                                <h1 className="blog-title">Instagram artists with great<br />
                                photography skills
                                   </h1>
                                <p className="blog-text">Progressively incentivize cooperative systems through<br />
                                    technically sound functionalities. Credibly productivate<br />
                                    seamless data with flexible schemas.</p>
                                   
                            </div>
                        </div>
                        <div className="blog-list-botton">
                        <div className="blog">
                                <img className="blog-image" src={blog1}></img>
                                <p className="blog-label">ADVENTURE</p>
                                <p className="blog-data">08.08.2021</p>
                                <h1 className="blog-title">Thins to know before visiting<br />
                                Cave in Germany
                                   </h1>
                                <p className="blog-text">Progressively incentivize cooperative systems through<br />
                                    technically sound functionalities. Credibly productivate<br />
                                    seamless data with flexible schemas.</p>
                                   
                            </div>
                            <div className="blog">
                                <img className="blog-image" src={blog1}></img>
                                <p className="blog-label">FASHION</p>
                                <p className="blog-data">08.08.2021</p>
                                <h1 className="blog-title">Nina Smith vibrant work collab
                                with Nike Dunk<br />
                                    </h1>
                                <p className="blog-text">Progressively incentivize cooperative systems through<br />
                                    technically sound functionalities. Credibly productivate<br />
                                    seamless data with flexible schemas.</p>
                                   
                            </div>
                            <div className="blog">
                                <img className="blog-image" src={blog1}></img>
                                <p className="blog-label">TECHNOLOGY</p>
                                <p className="blog-data">08.08.2021</p>
                                <h1 className="blog-title">Richard Norton photorealistic<br />
                                rendering as real photos
                                  </h1>
                                <p className="blog-text">Progressively incentivize cooperative systems through<br />
                                    technically sound functionalities. Credibly productivate<br />
                                    seamless data with flexible schemas.</p>
                                   
                            </div>
                            <div className="blog">
                                <img className="blog-image" src={blog1}></img>
                                <p className="blog-label">FASHION</p>
                                <p className="blog-data">08.08.2021</p>
                                <h1 className="blog-title">25 quality collectors toys inspired<br />
                                by famous films
                                    </h1>
                                <p className="blog-text">Progressively incentivize cooperative systems through<br />
                                    technically sound functionalities. Credibly productivate<br />
                                    seamless data with flexible schemas.</p>
                                   
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </>
    )
}

export default Main;