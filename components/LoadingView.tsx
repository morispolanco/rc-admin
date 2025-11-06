import React from 'react';

interface LoadingViewProps {
    message: string;
}

const LoadingView: React.FC<LoadingViewProps> = ({ message }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
            <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h2 className="text-2xl font-semibold text-white mb-4">Procesando...</h2>
            <p className="text-slate-400 text-lg max-w-md">{message}</p>
        </div>
    );
};

export default LoadingView;
