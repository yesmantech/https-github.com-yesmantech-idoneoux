import { ErrorBoundary as ReactErrorBoundary, FallbackProps } from 'react-error-boundary';
import { ReactNode } from 'react';

interface ErrorBoundaryProps {
    children: ReactNode;
}

function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="text-center max-w-md">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Qualcosa è andato storto</h1>
                <pre className="mt-2 text-xs text-red-500 overflow-auto">{error.message}</pre>
                <button onClick={resetErrorBoundary} className="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-lg">Ricarica</button>
            </div>
        </div>
    );
}

export function ErrorBoundary({ children }: ErrorBoundaryProps) {
    return (
        <ReactErrorBoundary FallbackComponent={ErrorFallback} onReset={() => window.location.reload()}>
            {children}
        </ReactErrorBoundary>
    );
}