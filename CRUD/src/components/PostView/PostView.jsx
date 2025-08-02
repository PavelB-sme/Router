

import { useState, useEffect } from 'react';
import './PostView.css'
import { useParams, useNavigate } from 'react-router-dom';

function PostView() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
        const fethData = async () => {
            try {
                const responce = await fetch(`http://localhost:7070/posts/${id}`);
                if (!responce.ok) {
                    throw new Error('Error fetch')
                }
                const data = await responce.json();
                setPost(data);
            }catch(err) {
                console.log(err)
            }finally {
                setLoading(false)
            }
        }
        fethData();
    }, [id]);

    const handleDelete = async () => {
        try {
            const response = await fetch(`http://localhost:7070/posts/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Что-то пошло не так');
            }
            navigate('/', { replace: true });
        } catch (err) {
            console.log(err);
        }
    }
    
    if(loading) {return <div>Загрузка...</div>;}

  return (
    <>
        <button onClick={() => navigate('/', { replace: true })}>
                ×
        </button>
      <div>
        <div>
            <img src="../vite.svg" alt="" />
            <h2>User name</h2>
        </div>
        <div>
            <p>{post.content}</p>
            <hr></hr>
        </div>
    </div>
        <div>
            <button onClick={() => navigate(`/posts/${id}/edit`)}>
            Редактировать
            </button>
            <button onClick={handleDelete}>
            Удалить пост
            </button>
        </div>
    </>
  )
}

export default PostView
