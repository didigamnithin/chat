import React from 'react';
import { LogIn } from 'lucide-react';
import { signInWithPopup, signOut, signInWithRedirect } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { cn } from '../lib/utils';

export function Header() {
  const [user, setUser] = React.useState(auth.currentUser);
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);

  React.useEffect(() => {
    return auth.onAuthStateChanged((user) => {
      setUser(user);
    });
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      if (error.code === 'auth/popup-blocked') {
        console.warn('Popup blocked, falling back to redirect');
        await signInWithRedirect(auth, googleProvider);
      } else {
        console.error('Error signing in:', error);
        alert(`Login failed: ${error.message}`);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsProfileOpen(false);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <header className="absolute top-0 right-0 p-2 md:p-4 flex items-center gap-2 md:gap-4 z-50">
      {user ? (
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-gray-600 hover:border-gray-400 transition-colors"
          >
            <img
              src={user.photoURL || 'https://via.placeholder.com/40'}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-lg border border-gray-700 p-4">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-700">
                <img
                  src={user.photoURL || 'https://via.placeholder.com/40'}
                  alt="Profile"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <div className="font-medium text-white">{user.displayName}</div>
                  <div className="text-sm text-gray-400 truncate">{user.email}</div>
                </div>
              </div>
              
              <button
                onClick={() => window.location.href = '/payment'}
                className="w-full mb-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 px-4 transition-colors"
              >
                Upgrade to Pro - $20/month
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left text-gray-300 hover:text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={handleLogin}
          className="flex items-center gap-2 bg-white text-gray-900 rounded-lg py-2 px-4 hover:bg-gray-100 transition-colors text-sm md:text-base"
        >
          <LogIn size={18} />
          <span className="hidden md:inline">Sign in with Google</span>
          <span className="md:hidden">Sign in</span>
        </button>
      )}
    </header>
  );
}