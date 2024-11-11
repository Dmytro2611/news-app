import React, { useState } from "react";
import "./CreateArticle.css";
import img_placeholder from "../../img/img-placeholder.svg";

function Article() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [articleText, setArticleText] = useState("");
    const [selectedTags, setSelectedTags] = useState([]);

    const [titleError, setTitleError] = useState("");
    const [authorError, setAuthorError] = useState("");
    const [articleTextError, setArticleTextError] = useState("");
    const [tagError, setTagError] = useState("");

    const onTitleChange = (event) => setTitle(event.target.value);
    const onAuthorChange = (event) => setAuthor(event.target.value);
    const onTextChange = (event) => setArticleText(event.target.value);

    const onArticleTitleCreate = (event) => {
        event.preventDefault();
        let hasError = false;

        if (title === "") {
            setTitleError("Please fill the title!");
            hasError = true;
        } else {
            setTitleError("");
        }

        if (author === "") {
            setAuthorError("Please fill the author!");
            hasError = true;
        } else {
            setAuthorError("");
        }

        if (articleText === "") {
            setArticleTextError("Please fill the article text!");
            hasError = true;
        } else if (articleText.length < 1600) {
            setArticleTextError("Article must have at least 1600 characters!");
            hasError = true;
        } else {
            setArticleTextError("");
        }

        if (selectedTags.length < 1) {
            setTagError("Please choose at least one tag!");
        }
    };

    return (
        <div className="container">
            <div className="main-wrapper-medium">
                <section className="article">
                    <h1 className="article-title">Create article</h1>
                    <form className="article-form" onSubmit={onArticleTitleCreate}>
                        <label>Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={onTitleChange}
                            className={`article-input ${titleError ? "incorrect-input" : ""}`}
                        />
                        <label className="error-label">{titleError}</label>

                        <label>Author</label>
                        <input
                            type="text"
                            value={author}
                            onChange={onAuthorChange}
                            className={`article-input ${authorError ? "incorrect-input" : ""}`}
                        />
                        <label className="error-label">{authorError}</label>

                        <label>Article Text</label>
                        <textarea
                            value={articleText}
                            onChange={onTextChange}
                            className={`article-textarea ${articleTextError === "Please fill the article text!" ? "incorrect-article-textarea" : ""} ${articleTextError === "Article must have at least 1600 characters!" ? "incorrect-amount" : ""}`}

                        ></textarea>
                        <label
                            className={`${articleTextError === "Please fill the article text!" ? "error-label" : "error-amount-label"}`}>
                            {articleTextError}
                        </label>

                        <button type="submit" className="article-btn">Publish</button>
                    </form>
                </section>
            </div>
        </div>
    );
}

export default Article;
