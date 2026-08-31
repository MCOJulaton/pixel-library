import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SettingsProvider } from './context/SettingsContext'
import { ProgressProvider } from './context/ProgressContext'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { LibraryPage } from './pages/LibraryPage'
import { BookDetailPage } from './pages/BookDetailPage'
import { ReaderPage } from './pages/ReaderPage'
import { MyBooksPage } from './pages/MyBooksPage'
import { AchievementsPage } from './pages/AchievementsPage'
import { SettingsPage } from './pages/SettingsPage'
import { NotFoundPage } from './pages/NotFoundPage'

function App() {
  return (
    <SettingsProvider>
      <ProgressProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/read/:bookId/:chapterId" element={<ReaderPage />} />
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/library/:bookId" element={<BookDetailPage />} />
              <Route path="/my-books" element={<MyBooksPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </SettingsProvider>
  )
}

export default App
