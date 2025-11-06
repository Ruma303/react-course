import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@popperjs/core'
import 'bootstrap/dist/js/bootstrap.bundle.min'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Man from './Pages/Man';
import Woman from './Pages/Woman';
import Tech from './Pages/Tech';
import ErrorPage from './Pages/ErrorPage';
import ProtectedRoute from './Utils/ProtectedRoute';

function App() {
    return (
        <>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/man' element={<Man />} />
                    <Route path='/woman' element={<Woman />} />
                    <Route path='/tech/:pin' element={
                        <ProtectedRoute>
                            <Tech />
                        </ProtectedRoute>
                    } />
                    <Route path="*" element={<ErrorPage />} />
                </Routes>
            </BrowserRouter>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </>
    )
}

export default App;