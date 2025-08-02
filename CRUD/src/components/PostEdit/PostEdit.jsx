import './PostEdit.css'
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function PostEdit() {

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

      const handleSubmit = async (e) => {
        e.preventDefault();

        if(!post.content) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:7070/posts/${id}`, {
                method: 'PUT',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                id: parseInt(id),
                content: post.content.trim(),
                }),
            })

            if (!response.ok) {
                throw new Error('Что-то пошло не так');
            }

            navigate(`/posts/${id}`, { replace: true });
            
        } catch (err) {
            console.log(err)
        }
      }

      const handleChange = (e) => {
    setPost({...post, content: e.target.value});
  };

  if(loading) {return <div> Загрузка...</div>;}

  return (
    <>
    <button onClick={() => navigate(`/posts/${id}`)}>
            ×
          </button>
          <form onSubmit={handleSubmit}>
          <textarea
            value={post.content}
            onChange={handleChange}
            placeholder="Пост не должен быть пустым"
          />
          <div>
            <button 
              type="submit" 
            >
                Сохранить
            </button>
          </div>
        </form>
    </>

  )
}

export default PostEdit