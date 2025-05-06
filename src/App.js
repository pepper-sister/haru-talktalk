import { Outlet } from 'react-router-dom';
import './styles/App.css';

import Header from './components/header';
import Footer from './components/footer';

const App = () => {
    return (
        <div className="app__body">
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default App;
