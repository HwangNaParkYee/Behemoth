import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import RequireAuth from './auth/RequireAuth';
import AppLayout from './components/layout/AppLayout';
import ErrorBoundary from './components/layout/ErrorBoundary';
import { Loading } from './components/ui/Spinner';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const SignUp = lazy(() => import('./pages/SignUp'));
const Problems = lazy(() => import('./pages/Problems'));
const ProblemDetail = lazy(() => import('./pages/ProblemDetail'));
const ProblemSubmissions = lazy(() => import('./pages/ProblemSubmissions'));
const ProblemMySubmissions = lazy(() => import('./pages/ProblemMySubmissions'));
const ProblemQuestions = lazy(() => import('./pages/ProblemQuestions'));
const Submissions = lazy(() => import('./pages/Submissions'));
const SubmissionDetail = lazy(() => import('./pages/SubmissionDetail'));
const AllQuestions = lazy(() => import('./pages/AllQuestions'));
const QuestionDetail = lazy(() => import('./pages/QuestionDetail'));
const QuestionCreate = lazy(() => import('./pages/QuestionCreate'));
const QuestionEdit = lazy(() => import('./pages/QuestionEdit'));
const MyPage = lazy(() => import('./pages/MyPage'));
const ProblemCreate = lazy(() => import('./pages/ProblemCreate'));
const NotFound = lazy(() => import('./pages/NotFound'));

function Page({ children }) {
  const { pathname } = useLocation();
  return (
    <ErrorBoundary resetKey={pathname}>
      <Suspense fallback={<Loading className="flex-1" />}>{children}</Suspense>
    </ErrorBoundary>
  );
}

const authed = (element) => <RequireAuth>{element}</RequireAuth>;

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Page><Home /></Page>} />
        <Route path="/login" element={<Page><Login /></Page>} />
        <Route path="/signup" element={<Page><SignUp /></Page>} />
        <Route path="/problems" element={<Page><Problems /></Page>} />
        <Route path="/problem/:id/submissions" element={<Page><ProblemSubmissions /></Page>} />
        <Route path="/problem/:id/my-submissions" element={<Page>{authed(<ProblemMySubmissions />)}</Page>} />
        <Route path="/problem/:id/questions" element={<Page><ProblemQuestions /></Page>} />
        <Route path="/submissions" element={<Page><Submissions /></Page>} />
        <Route path="/submission/:submissionId" element={<Page>{authed(<SubmissionDetail />)}</Page>} />
        <Route path="/questions" element={<Page><AllQuestions /></Page>} />
        <Route path="/questions/new" element={<Page>{authed(<QuestionCreate />)}</Page>} />
        <Route path="/questions/:questionId" element={<Page><QuestionDetail /></Page>} />
        <Route path="/questions/:questionId/edit" element={<Page>{authed(<QuestionEdit />)}</Page>} />
        <Route path="/mypage" element={<Page>{authed(<MyPage />)}</Page>} />
        <Route path="/problem-create" element={<Page><ProblemCreate /></Page>} />
        <Route path="*" element={<Page><NotFound /></Page>} />
      </Route>
      <Route element={<AppLayout footer={false} />}>
        <Route path="/problem/:id" element={<Page><ProblemDetail /></Page>} />
      </Route>
    </Routes>
  );
}
