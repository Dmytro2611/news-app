import React, { useEffect, useState } from "react";
import "./CreateArticle.css";
import media_image from "../../img/img-placeholder.svg";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

function Article() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [articleText, setArticleText] = useState("");
    const [selectedTags, setSelectedTags] = useState([]);
    const [imageUrl, setImageUrl] = useState(null);
    const [titleError, setTitleError] = useState("");
    const [authorError, setAuthorError] = useState("");
    const [articleTextError, setArticleTextError] = useState("");
    const [tagError, setTagError] = useState("");
    const [showModal, setShowModal] = useState(false);


    const [tagList, setTagList] = useState([
        "ADVENTURE", "NATURE", "SPORT", "TRAVEL", "FASHION", "TECHNOLOGY", "ART", "BEAUTY", "BEACHES", "SUMMER", "WELLNESS", "PHOTOGRAPHY"
    ]);
    const [articleList, setArticleList] = useState([]);

    const params = useParams()

    const [isCreatingState, setIsCreatingState] = useState(true);

    const [articleForEdit, setArticleForEdit] = useState(null);

    useEffect(() => {
        const data = localStorage.getItem("ArticleList");
        if (data == null) {
            setArticleList([]);
        } else {
            const jsonData = JSON.parse(data);
            setArticleList(jsonData);
        }

        if (params.blogId == undefined) {
            setIsCreatingState(true);
        } else {
            setIsCreatingState(false);
        }
    }, []);

    const onTitleChange = (event) => setTitle(event.target.value);
    const onAuthorChange = (event) => setAuthor(event.target.value);
    const onTextChange = (event) => setArticleText(event.target.value);
    const navigate = useNavigate();

    const onArticleCreate = (event) => {
        event.preventDefault();

        let hasError = false;

        if (title === "") {
            setTitleError("Please fill the title!");
            hasError = true;
        }else if(title.length > 15){
            setTitleError("Title should be less than 10 words")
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

        const date = new Date();
        let currentDay = date.getDate();
        let currentMonth = date.getMonth() + 1;
        let currentYear = date.getFullYear();

        if (currentDay < 10) {
            currentDay = "0" + currentDay;
        }
        if (currentMonth < 10) {
            currentMonth = "0" + currentMonth;
        }

        if (!hasError) {
            if (isCreatingState == true && !hasError) {
                const newArticle = {
                    id: articleList.length + 1,
                    title: title,
                    author: author,
                    articleText: articleText,
                    selectedTags: selectedTags,
                    coverImageUrl: imageUrl,
                    date: `${currentDay}.${currentMonth}.${currentYear}`
                };

                const tempArticleList = [...articleList, newArticle];
                const strData = JSON.stringify(tempArticleList);

                localStorage.setItem("ArticleList", strData);
                setArticleList(tempArticleList);
                setShowModal(true);

                setTimeout(() => {
                    setShowModal(false);
                    setTitle("");
                    setAuthor("");
                    setArticleText("");
                    setSelectedTags([]);
                    setImageUrl(null);
                    navigate("/");
                }, 1000);
            } else {
                const updatedArticleList = articleList.map((a) => {
                    if (a.id == params.blogId) {
                        const updatedArticle = {
                            id: a.id,
                            title: title,
                            author: author,
                            articleText: articleText,
                            selectedTags: selectedTags,
                            coverImageUrl: imageUrl,
                            date: `${currentDay}.${currentMonth}.${currentYear}`
                        };

                        return updatedArticle;
                    } else {
                        return a;
                    }
                });

                const stringData = JSON.stringify(updatedArticleList);
                localStorage.setItem("ArticleList", stringData);
                setArticleList(updatedArticleList);
                navigate("/");

            }
        };
    }


    const onTagClick = (tagName) => {
        if (selectedTags.includes(tagName)) {
            const newArr = selectedTags.filter(item => item !== tagName);
            setSelectedTags(newArr);
        } else {
            setSelectedTags([...selectedTags, tagName]);
        }
    };

    useEffect(() => {
        if (isCreatingState == false && articleList.length > 0) {
            const article = articleList.filter(a => a.id == params.blogId);
            setArticleForEdit(article[0])
            setTitle(article[0].title)
            setAuthor(article[0].author)
            setArticleText(article[0].articleText)
            setSelectedTags(article[0].selectedTags)
            setImageUrl(article[0].coverImageUrl)
        }
    }, [articleList])

    const handleImageChange = (event) => {
        const file = event.target.files[0];

        if (file != null) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageUrl(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="container">
            <div className="main-wrapper-medium">
                <section className="article">
                    <h1 className="article-title">{isCreatingState == true ? "Create" : "Edit"} article</h1>
                    <form className="article-form" onSubmit={onArticleCreate}>
                        <label>Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={onTitleChange}
                            className={`article-input ${titleError ? "incorrect-input" : ""}`}
                        />
                        <label className="error-label">{titleError}</label>

                        <div className="form_input-group">
                            <div className="form_labels-group">
                                <label>Image</label>
                            </div>

                            {imageUrl == null ? (
                                <div className="cover-img">
                                    <img className="img-placeholder" src={media_image} alt="Placeholder" />
                                </div>
                            ) : (
                                <img src={imageUrl} alt="User picked media" className="cover-image-preview" />
                            )}
                            <input className="form-input-image" type="file" accept="image/*" onChange={handleImageChange} />
                        </div>

                        <label>Author</label>
                        <input
                            type="text"
                            value={author}
                            onChange={onAuthorChange}
                            className={`article-input ${authorError ? "incorrect-input" : ""}`}
                        />
                        <label className="error-label">{authorError}</label>

                        <div className="form_labels-group">
                            <label>Tags</label>
                        </div>
                        <div className="tags">
                            {tagList.map((item, index) => (
                                <div
                                    key={index}
                                    className={`tag ${selectedTags.includes(item) ? "choosen-tag" : ""}`}
                                    onClick={() => onTagClick(item)}
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                        <label className="error-label">{tagError}</label>

                        <label>Article Text</label>
                        <textarea
                            value={articleText}
                            onChange={onTextChange}
                            className={`article-textarea ${articleTextError ? "incorrect-article-textarea" : ""}`}
                        ></textarea>
                        <label className="error-label">{articleTextError}</label>
                        <div>
                            <button type="submit" className="article-btn">
                                {isCreatingState == true ? "Publish" : "Edit"}
                            </button>
                        </div>
                    </form>
                    {showModal && (
                        <div className="module-window-container">
                            <div className="module-window">
                                <h1>Your article had been created!</h1>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

export default Article;
