import { useState } from 'react';
import './AddPost.css'
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

function AddPost() {
  const navigate = useNavigate();
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) return;

    try {
      const response = await fetch('http://localhost:7070/posts', 
        {
          method: 'POST',
          headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: uuidv4(),
          content: content.trim(),
        }),
        }
      )

      if (!response.ok) {
        throw new Error('Что-то пошло не так');
      }

      navigate('/', { replace: true });
    } catch (err) {
      console.log(err)
    }

  }

  return (
    <div>
      <button 
            onClick={() => navigate('/', { replace: true })}
          >
            ×
          </button>
      <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Текст нового поста"
          />
          <div>
            <button 
              type="submit" 
            >
              Опубликовать
            </button>
          </div>
        </form>
    </div>
  )
}

export default AddPost