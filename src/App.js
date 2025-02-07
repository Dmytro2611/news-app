import Header from './components/header/Header';
import './App.css';
import Footer from './components/footer/Footer';
import AboutUs from './components/about-us/AboutUs';
import MainPage from "./pages/main-page/MainPage"
import Article from './components/create-article/CreateArticle.js';
import ArticlePage from './pages/article-page/ArticlePage.js';
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/article" element={<Article />} />
          <Route path="/article/:blogId" element={<Article />} />
          <Route path='/article/page/:blogId' element={<ArticlePage/>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
