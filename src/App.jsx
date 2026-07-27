import PostForm from './components/PostForm'
import PostList from './components/PostList'
import Platforms from './components/Platforms'
import './App.css'

// Simple page that mirrors the screenshot: header, posts list, and inline add form.
function App() {
  return (
    <div className="page-root">
      <header className="site-header">
        <h1>Redux Toolkit Social Media</h1>
      </header>

      <main className="main-content">
        <section className="posts-section">
          <h2>Posts</h2>
          <PostList />
          <div className="inline-form">
            <PostForm simple />
          </div>
        </section>
        <Platforms />
      </main>
    </div>
  )
}

export default App
