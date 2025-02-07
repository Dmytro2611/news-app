import React, { useEffect, useState } from "react";
import { useParams, useNavigate, NavLink } from "react-router-dom";
import "./ArticlePage.css";
import authorImg from "../../img/author.png";
import fb from "../../icons/Fb.png";
import pn from "../../icons/Pn.png";
import tw from "../../icons/Tw.png";
import be from "../../icons/Be.png";
import dots_menu from "../../icons/dots.svg";

function ArticlePage() {
    const params = useParams();
    const AVERAGE_READING_SPEED_PER_MINUTE = 238;

    const [articleMenuOpen, setArticleMenuOpen] = useState(false);
    const [articleList, setArticleList] = useState([]);
    const [article, setArticle] = useState(null);
    const [timeForReadingArticle, setTimeForReadingArticle] = useState(0);
    const [showConfirm, setShowConfirm] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const data = localStorage.getItem("ArticleList");
        if (data) {
            setArticleList(JSON.parse(data));
        }
    }, []);

    useEffect(() => {
        const articleItem = articleList.find(a => a.id === Number(params.blogId));
        setArticle(articleItem);
    }, [articleList]);

    useEffect(() => {
        if (article) {
            const wordsCountInArticle = article.articleText.split(' ').length;
            setTimeForReadingArticle(Math.floor(wordsCountInArticle / AVERAGE_READING_SPEED_PER_MINUTE));
        }
    }, [article]);

    const onArticleMenuHandle = () => {
        setArticleMenuOpen(!articleMenuOpen);
    };

    const onArticleDelete = () => {
        setShowConfirm(true);
    };

    const confirmDelete = () => {
        const updatedArticleList = articleList.filter(articleItem => articleItem.id !== Number(params.blogId));
        setArticleList(updatedArticleList);
        localStorage.setItem("ArticleList", JSON.stringify(updatedArticleList));
        navigate("/");
    };
    
    const cancelDelete = () => {    
        setShowConfirm(false)
    }

    return (
        <>
            <section className="article-page">
                <div className="article-info">
                    <div className="article-date">{article ? article.date : "..."}</div>
                    <span className="article-line"></span>
                    <div className="article-reading-time">{timeForReadingArticle} minutes</div>
                </div>
                <div className="article-menu">
                    <img src={dots_menu} onClick={onArticleMenuHandle} alt="menu" />
                    {articleMenuOpen && (
                        <div className="article-menu-buttons">
                            <button onClick={onArticleDelete} className="menu-btn-del">Delete</button>
                            <NavLink to={`/article/${params.blogId}`}>
                            <button className="menu-btn-edit">Edit</button>
                            </NavLink>
                 
                        </div>
                    )}
                </div>
                <div className="article-content">
                    <h1>{article ? article.title : "..."}</h1>
                    <br />
                    {article ? article.articleText : "..."}
                </div>
                <div className="article-page-tags">
                    {article ? article.selectedTags.map((item, index) => (
                        <div key={index} className="article-tag">{item}</div>
                    )) : "Loading"}
                </div>
                <div className="author-line"></div>
                <div className="author-blog">
                    <div className="author">
                        <img src={authorImg} className="author-img" alt="author" />
                        <div className="author-info">
                            <p className="bold-p">By {article ? article.author : "..."}</p>
                            <p>Thinker & Designer</p>
                        </div>
                    </div>
                    <div className="author-media">
                        <img src={be} className="author-media-icons" alt="be" />
                        <img src={fb} className="author-media-icons" alt="fb" />
                        <img src={tw} className="author-media-icons" alt="tw" />
                        <img src={pn} className="author-media-icons" alt="pn" />
                    </div>
                </div>
            </section>
            {showConfirm && (
                <div className="article-delete-modal-overlay">
                    <div className="article-delete-modal">
                        <p className="confirm-question">Are you sure?</p>
                        <button onClick={confirmDelete} className="confirm-btn">Yes</button>
                        <button onClick={cancelDelete} className="cancel-btn">No</button>
                    </div>
                </div>
            )}
        </>
    );
}
export default ArticlePage;
