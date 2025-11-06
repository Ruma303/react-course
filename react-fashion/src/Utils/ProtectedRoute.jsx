import React from 'react';
import { Navigate, useParams } from 'react-router-dom';

const ProtectedRoute = ({children}) => {
    const { pin } = useParams();

    if (pin === "123") {
        return children;
    } else {
        return (<>
            <Navigate to='/' replace />
        </>
        );
    }
}

export default ProtectedRoute;