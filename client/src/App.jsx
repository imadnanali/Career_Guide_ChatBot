import { useContext } from 'react';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import LandingPage from './component/LandingPage.jsx';
import ChatBotContext from './context/ChatBotContext.jsx';
import AuthPages from './Pages/AuthPages.jsx';

function App() {
  const { user, loading } = useContext(ChatBotContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path='/' element={user ? <LandingPage /> : <Navigate to='/auth' />} />
        <Route path='/auth' element={!user ? <AuthPages /> : <Navigate to='/' />} />
      </Routes>
    </Router>
  );
}

export default App;