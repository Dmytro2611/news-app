import React from "react";
import "./CreateArticle.css";
import img_placeholder from "../../img/img-placeholder.svg";

function Article() {
    return (
        <>
            <div className="container">
                <div className="main-wrapper-medium">
                    <section className="article">
                        <h1 className="article-title">Create article</h1>
                        <form className="article-form">
                            <label>Title</label>
                            <input type="text" className="incorrect-input article-input" />
                            <label>Image</label>
                            <img src={img_placeholder} className="img-placeholder incorrect-placeholder" />
                            <input type="file" className="file-upload incorrect-input article-input" />
                            <label>Author</label>
                            <input type="text " className="incorrect-input article-input" />
                            <label>Tags</label>
                            <div className="tags">
                                <p className="tag">ADVENTURE</p>
                                <p className="tag">NATURE</p>
                                <p className="tag">SPORT</p>
                                <p className="tag">TRAVEL</p>
                                <p className="tag">FASHION</p>
                                <p className="tag">TECHNOLOGY</p>
                                <p className="tag">ART</p>
                                <p className="tag">BEAUTY</p>
                            </div>
                            <label>Article Text</label>
                            <textarea className="article-textarea incorrect-article-textarea">

                            </textarea>
                            <button className="article-btn">Publish</button>
                        </form>

                    </section>
                </div>
            </div>
        </>
    )
}
export default Article;