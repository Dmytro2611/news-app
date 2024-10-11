import Header from './components/header/Header';
import './App.css';
import Main from './components/main/Main';
import BigPost from "./components/big-post/BigPost";
import EditorPick from './components/editor-pick/EditorPick';
import Footer from  './components/footer/Footer';
function App() {
  return (
    <>
    <Header/>
    <Main/>
    <BigPost/>
    <EditorPick/>
    <Footer/>
    </>
  );
}

export default App;
