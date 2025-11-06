import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const ErrorPage = () => {
    const warn = () => {
        const toastId = "errorToast";
        if (!toast.isActive(toastId)) {
            toast.warn('La pagina non esiste.', {
                toastId: toastId,
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        }
    };

    useEffect(() => {
        warn();
    }, []);

    return (
        <>
            <div className='d-flex flex-column justify-content-center align-items-center'>
                <h1>404 - Bad request</h1>
                <Link to='/' className='fs-3'>Ritorna alla homepage</Link>
            </div>
        </>
    )
}

export default ErrorPage;