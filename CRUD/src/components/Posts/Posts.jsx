
import { useEffect, useState } from 'react'
import Card from '../Card/Card';
import { Link } from 'react-router-dom';

function Posts() {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fethData = async () => {
            try {
                const responce = await fetch('http://localhost:7070/posts');
                if (!responce.ok) {
                    throw new Error('Error fetch')
                }
                const data = await responce.json();
                setPosts(data);
            }catch(err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }
        fethData();
    }, []);

    if (loading) return <div>Получение постов...</div>;

    return (
      <>
        <div>
            <h1>Posts</h1>
            <Link to="/posts/new">
                Create Post
            </Link>
        </div>
        {posts.map((post) => (
            <Card key={post.id} post={post} />
        ))}
      </>
    )
}

export default Posts