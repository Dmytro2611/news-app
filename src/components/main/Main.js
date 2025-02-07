import React, { useEffect, useState } from "react";
import "./Main.css";
import blog1 from "../../img/blog1.png";
import blog2 from "../../img/blog2.png";
import blog3 from "../../img/blog3.png";
import blog4 from "../../img/blog4.png";
import blog5 from "../../img/blog5.png";
import blog6 from "../../img/blog6.png";
import blog7 from "../../img/blog7.png";
import blog8 from "../../img/blog8.png";
import { NavLink } from "react-router-dom";

function Main() {
  const [articleList, setArticleList] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      const data = localStorage.getItem("ArticleList");
      const jsonData = JSON.parse(data);
      setArticleList(jsonData);
    }, 500);
  }, []);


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
              {articleList == null ?
                <h1> Server Error</h1>
                : 
                  articleList.map((blog, index) => (
                    <NavLink to={`/article/page/${blog.id}`} style={{ textDecoration: "none" }}>
                      <div key={index} className="blog">
                        <img className="blog-image" src={blog.coverImageUrl} alt="blog" />
                        <p className="blog-label">{blog.label}</p>
                        <p className="blog-data">{blog.date}</p>
                        <h1 className="blog-title">{blog.title}</h1>
                        <p className="blog-text">{blog.text}</p>
                      </div>
                    </NavLink>
                  ))
                }

            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default Main;