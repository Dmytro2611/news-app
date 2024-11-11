import React from "react";
import './AboutUs.css';
import libary from "../../img/libary.jpg";
function AboutUs() {
    return (<>
        <div className="container">
            <div className="main-wrapper-medium">
                <section className="about-us">
                    <h1 className="about-us-title">About Us</h1>
                    <hr />
                    <div className="about-us-content">
                        <div className="about-text">
                            <p className="about-us-description">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vero, maxime. <br /> Nemo facere veritatis aliquid numquam. <br />Consequatur corrupti quibusdam delectus reiciendis praesentium <br />quo harum tempore sed odio distinctio incidunt dolor, dicta repellat est reprehenderit <br />facilis ipsam, earum eaque corporis voluptatum iure sequi! Beatae obcaecati distinctio,<br /> facere consequuntur, ab nam amet labore dicta eligendi sequi cumque quos doloremque voluptatum placeat <br />pariatur autem eveniet ratione unde incidunt voluptatem<br /> architecto exercitationem. Blanditiis quis, nostrum odit maiores culpa voluptatem in dicta reiciendis<br /> eveniet dolor necessitatibus error minus a, numquam perferendis porro unde eaque<br /> inventore. Aspernatur sint consequatur incidunt unde doloremque,<br /> corporis nostrum nihil porro id voluptatibus <br />ducimus voluptates minima ex sunt! Molestiae ad neque harum illum <br />quaerat porro sunt dolore explicabo voluptatum animi! Dolore, illo.</p>
                        </div>
                        <img className="about-img" src={libary} />
                    </div>
                    <hr/>
                </section>
            </div>
        </div>
    </>)
}
export default AboutUs;