import './App.css';
import UserInfoContext from './context/UserInfoContext';
import {useContext} from 'react';
import Comment from './components/Comment';
import BlogPage from './components/BlogPage';

function App() {
    const userInfo = useContext(UserInfoContext);
    return (
        <UserInfoContext.Provider value={userInfo}>
            <BlogPage />
        </UserInfoContext.Provider>
    );
}

export default App;
