import { useCallback, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addPlatform, removePlatform, selectPlatforms } from '../redux/platformsSlice'

export default function Platforms() {
  const dispatch = useDispatch()
  const platforms = useSelector(selectPlatforms)
  const [name, setName] = useState('')

  const handleAdd = useCallback(
    (e) => {
      e.preventDefault()
      if (!name.trim()) return
      dispatch(addPlatform({ name: name.trim() }))
      setName('')
    },
    [dispatch, name],
  )

  const handleRemove = useCallback(
    (id) => dispatch(removePlatform(id)),
    [dispatch],
  )

  return (
    <section className="card platforms-card">
      <h2>Available Platforms</h2>
      <form className="simple-inline" onSubmit={handleAdd}>
        <input className="simple-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Platform Name" />
        <button type="submit">Add Platform</button>
      </form>

      <ul className="platform-list">
        {platforms.map((p) => (
          <li key={p.id} className="platform-item">
            <span>{p.name}</span>
            <button className="delete-btn" onClick={() => handleRemove(p.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  )
}
