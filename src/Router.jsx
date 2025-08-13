import { Navigate, Route, Routes } from 'react-router-dom';
import { Counter } from './pages/Counter';
import { Home } from './pages/Home';
import { Users } from './pages/Users';

const Router = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/users" element={<Users />} />
        </Routes>
    );
}

export { Router };