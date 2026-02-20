import React from 'react';
import {useContext} from 'react';
import UserInfoContext from '../context/UserInfoContext';
export default function Comment() {
    const {username, isAdmin} = useContext(UserInfoContext);
    return (
        <div>
            <h2>Comment</h2>
            <p>Logged in as {username} </p>
            {isAdmin && <button>Edit Comment</button>}
        </div>
    );
}
