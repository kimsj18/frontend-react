import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Aaa from './routes/aaa';
import Bbb from './routes/bbb';

const 페이지목록 = createBrowserRouter([
    { path: "/", element: <App/> }, //시작페이지
    { path: "/aaa", element: <Aaa /> },
    { path: "/bbb", element: <Bbb></Bbb>}
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <RouterProvider router={페이지목록} />

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
