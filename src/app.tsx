import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import ChatWidget from './components/shared/chat-widtget';
import Navbar from './components/shared/navbar';
import TestRoutes from './components/shared/TestRoutes';
import Qollanmalar from './pages/guides';
import Home from './pages/home';
import Videodarslar from './pages/video-lessons';

const App = () => {
  const [testResult, setTestResult] = useState<any>(null);
  const [mistakes, setMistakes] = useState<any[]>([]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/qollanmalar" element={<Qollanmalar />} />
				<Route path="/videodarslar" element={<Videodarslar />} />
        <Route path="/testlar/*" element={
          <TestRoutes
            testResult={testResult}
            mistakes={mistakes}
            setTestResult={setTestResult}
            setMistakes={setMistakes}
          />
        } />
      </Routes>
      <ChatWidget />
    </>
  )
}

export default App;
