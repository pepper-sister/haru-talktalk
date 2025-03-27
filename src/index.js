import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ReactDOM from 'react-dom/client';
import './styles/index.css';

import App from './App';
import Home from './pages/home';
import Chat from './pages/chat';
import Emotion from './pages/emotion';

const 페이지목록 = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/chat", element: <Chat /> },
      { path: "/emotion", element: <Emotion />}
    ]
  }
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={페이지목록} />);