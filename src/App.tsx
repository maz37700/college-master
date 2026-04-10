import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Subjects from './pages/Subjects';
import SubjectDetail from './pages/SubjectDetail';
import Lesson from './pages/Lesson';
import Quiz from './pages/Quiz';
import Exercise from './pages/Exercise';
import Progress from './pages/Progress';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <div className="max-w-lg mx-auto min-h-screen bg-bg relative">
        <Header />
        <main className="pb-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/subject/:subjectId" element={<SubjectDetail />} />
            <Route path="/lesson/:chapterId/:lessonId" element={<Lesson />} />
            <Route path="/quiz/:chapterId/:quizId" element={<Quiz />} />
            <Route path="/exercise/:chapterId/:exerciseId" element={<Exercise />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
