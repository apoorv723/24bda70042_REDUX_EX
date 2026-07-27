import { memo, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deletePost, selectAllPosts } from '../redux/postsSlice'

// Simpler full-width post cards that match the screenshot layout.
const PostList = memo(function PostList() {
  const dispatch = useDispatch()
  const posts = useSelector(selectAllPosts)

  const handleDelete = useCallback(
    (id) => dispatch(deletePost(id)),
    [dispatch],
  )

  const formatDate = (iso) => {
    try {
      const d = new Date(iso)
      return d.toLocaleString()
    } catch (e) {
      return ''
    }
  }

  return (
    <div className="post-list-plain">
      {posts.map((post) => (
        <article key={post.id} className="post-card">
          <h3 className="post-title">{post.title}</h3>
          <div style={{ marginBottom: 8, color: '#555' }}>
            <small>{post.platform ? post.platform.toUpperCase() : 'General'} - {post.createdAt ? formatDate(post.createdAt) : ''}</small>
          </div>
          <div className="post-actions">
            <button className="delete-btn" onClick={() => handleDelete(post.id)}>Delete</button>
          </div>
          {post.content && <p className="post-body">{post.content}</p>}
        </article>
      ))}
    </div>
  )
})

export default PostList
