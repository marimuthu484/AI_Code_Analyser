import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from '@/common/components/ErrorBoundary';
import AppRouter from './routes/AppRouter';

/**
 * Root App Component
 * Wraps application with global providers and error handling
 * - Error boundaries for fault isolation
 * - Toast notifications
 * - Router setup
 */
export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { 
              background: '#1e293b', 
              color: '#f8fafc', 
              border: '1px solid #334155', 
              fontFamily: 'Inter', 
              fontSize: '0.875rem' 
            },
            success: { 
              iconTheme: { primary: '#10b981', secondary: '#fff' },
              style: { background: '#1e293b/95', backdropFilter: 'blur(12px)' }
            },
            error: { 
              iconTheme: { primary: '#ef4444', secondary: '#fff' },
              style: { background: '#1e293b/95', backdropFilter: 'blur(12px)' }
            },
            loading: {
              style: { background: '#1e293b/95', backdropFilter: 'blur(12px)' }
            },
          }}
        />
        <AppRouter />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
