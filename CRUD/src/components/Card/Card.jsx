import './Card.css'
import { Link } from 'react-router-dom';

function Card({post}) {

  return (
    <div>
      <Link to={`/posts/${post.id}`}>
        <div>
            <img src="./vite.svg" alt="" />
            <h2>User name</h2>
        </div>
        <div>
            <p>{post.content}</p>
            <hr></hr> 
        </div>
      </Link>
      <div>
        <button>Like</button>
        <button>Comment</button>
      </div>
    </div>
  )
}

export default Card