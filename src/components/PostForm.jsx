import { memo, useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addPost } from '../redux/postsSlice'
import { selectPlatforms } from '../redux/platformsSlice'

const PostForm = memo(function PostForm({ simple = false }) {
  const dispatch = useDispatch()
  const platforms = useSelector(selectPlatforms)
  const [title, setTitle] = useState('')
  const [platform, setPlatform] = useState(platforms[0]?.id || '')

  useEffect(() => {
    if (!platform && platforms[0]) setPlatform(platforms[0].id)
  }, [platforms, platform])

  const handleAdd = useCallback(
    (e) => {
      e.preventDefault()
      if (!title.trim()) return
      dispatch(addPost({ title: title.trim(), content: '', platform }))
      setTitle('')
    },
    [dispatch, title, platform],
  )

  if (simple) {
    return (
      <form className="simple-inline" onSubmit={handleAdd}>
        <input
          className="simple-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter Post Title"
        />

        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          {platforms.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        <button type="submit">Add Post</button>
      </form>
    )
  }

  return null
})

export default PostForm
