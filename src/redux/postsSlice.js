import { createAsyncThunk, createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit'

// createEntityAdapter keeps posts in a normalized shape and gives useful helpers.
const postAdapter = createEntityAdapter({
  selectId: (post) => post.id,
  sortComparer: (a, b) => a.title.localeCompare(b.title),
})

const samplePosts = [
  {
    id: 1,
    title: 'Redux Toolkit Basics',
    content: 'Use createSlice to manage state in a predictable and organized way.',
    createdAt: new Date().toISOString(),
    platform: 'instagram',
  },
  {
    id: 2,
    title: 'Async Data Loading',
    content: 'createAsyncThunk helps load remote data with loading and error states.',
    createdAt: new Date().toISOString(),
    platform: 'twitter',
  },
]

const initialState = postAdapter.getInitialState({
  status: 'idle',
  error: null,
})

postAdapter.setAll(initialState, samplePosts)

// createAsyncThunk fetches posts from JSONPlaceholder and handles pending/fulfilled/rejected states.
export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')

      if (!response.ok) {
        throw new Error('Unable to load posts from the API')
      }

      return await response.json()
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
)

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    // Basic CRUD actions for local post management.
    addPost: (state, action) => {
      const post = {
        id: Date.now(),
        title: action.payload.title,
        content: action.payload.content || '',
        createdAt: new Date().toISOString(),
        platform: action.payload.platform || null,
      }

      postAdapter.addOne(state, post)
    },
    updatePost: (state, action) => {
      const { id, title, content } = action.payload

      postAdapter.updateOne(state, {
        id,
        changes: { title, content },
      })
    },
    deletePost: (state, action) => {
      postAdapter.removeOne(state, action.payload)
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        // Normalize fetched posts into our entity shape
        const mapped = action.payload.map((p) => ({
          id: p.id,
          title: p.title,
          content: p.body || '',
          createdAt: new Date().toISOString(),
          platform: null,
        }))
        postAdapter.setAll(state, mapped)
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Something went wrong'
      })
  },
})

export const { addPost, updatePost, deletePost } = postsSlice.actions

export const {
  selectAll: selectAllPosts,
  selectById: selectPostById,
  selectIds: selectPostIds,
} = postAdapter.getSelectors((state) => state.posts)

export const selectPostsStatus = (state) => state.posts.status
export const selectPostsError = (state) => state.posts.error

// createSelector memoizes derived state and avoids recomputing it unnecessarily.
export const selectPostCount = createSelector([selectAllPosts], (posts) => posts.length)

export default postsSlice.reducer
