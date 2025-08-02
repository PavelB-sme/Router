import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Posts from './components/Posts/Posts'
import AddPost from './components/AddPost/AddPost'
import PostView from './components/PostView/PostView'
import PostEdit from './components/PostEdit/PostEdit'

function App() {


  return (
    <Router>
      <div>
          <Routes>
            <Route path='/' element={<Posts />}/>
            <Route path='/posts/new' element={<AddPost/>}/>
            <Route path='/posts/:id' element={<PostView/>}/>
            <Route path='/posts/:id/edit' element={<PostEdit/>}/>
          </Routes>
      </div>
    </Router>
  )
}

export default App
