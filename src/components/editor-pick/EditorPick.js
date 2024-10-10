import React from "react";
import './EditorPick.css';
import blog from "../../img/editor-blog.png";
function EditorPick() {
    return (<>
        <div className="container">
            <div className="main-wrapper-medium">
                    <h1 className="metro-title">Editor’s Pick</h1>
                    <div className="editors-blog-list">
                        <div className="blog">
                        <img src={blog} className="editor-img"/>
                        <p className="editor-label">FASHION</p>
                        <p className="editor-data">08.08.2021</p>
                        <h1 className="editor-title">Richird Norton photorealistic<br/> rendering as real photos</h1>
                        <p className="editor-description">Progressively incentivize cooperative systems through<br/> technically sound functionalities. The credibly productivate <br/>seamless data.</p>
                    </div>
                    <div className="blog">
                        <img src={blog} className="editor-img"/>
                        <p className="editor-data">08.08.2021</p>
                        <h1 className="editor-title">Richird Norton photorealistic<br/> rendering as real photos</h1>
                        <p className="editor-description">Progressively incentivize cooperative systems through<br/> technically sound functionalities. The credibly productivate <br/>seamless data.</p>
                    </div>
                    <div className="blog">
                        <img src={blog} className="editor-img"/>
                        <p className="editor-data">08.08.2021</p>
                        <h1 className="editor-title">Richird Norton photorealistic<br/> rendering as real photos</h1>
                        <p className="editor-description">Progressively incentivize cooperative systems through<br/> technically sound functionalities. The credibly productivate <br/>seamless data.</p>
                    </div>
                </div>
                </div>
            </div>

    </>
    );
}
export default EditorPick; 