import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import AppHeader from './components/AppHeader/AppHeader';
import Aside from './components/Aside/Aside';
import Home from './Pages/Home/Home';
import Explore from './Pages/Explore/Explore';
import MyRecipes from './Pages/MyRecipes/MyRecipes';
import AddRecipe from './Pages/AddRecipe/AddRecipe';
import MyProfile from './Pages/MyProfile/MyProfile';
import SignIn from './Pages/SignIn/SignIn';
import Footer from './components/Footer/Footer';
import NotFound from './components/NotFound/NotFound';
import SignUp from './Pages/SignUp/SignUp';
import RecipePage from './components/RecipePage/RecipePage';
import PrivacyPolicy from './Pages/PrivacyPolicy/PrivacyPolicy';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import ForgotPasssword from './Pages/ForgotPassword/ForgotPassword';

function Layout() {
  return (
    <>
      <AuthProvider>
        <Aside />
        <div className='w-full bg-canvas'>
          <AppHeader />
          <main className='flex-1 flex flex-col gap-8 m-6 md:m-10 md:min-h-dvh max-w-section '>
            <Outlet />
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </>
  );
}

const children = [
  // publice
  { index: true, element: <Home /> },
  { path: '/explore', element: <Explore /> },
  { path: '/recipe/:id', element: <RecipePage /> },
  { path: '/sign-in', element: <SignIn /> },
  { path: '/sign-up', element: <SignUp /> },
  { path: '/privacy-policy', element: <PrivacyPolicy /> },
  { path: '/forgot-password', element: <ForgotPasssword /> },

  // protejate
  {
    element: <ProtectedRoute />,
    children: [
      { path: '/my-recipes', element: <MyRecipes /> },
      { path: '/add-recipe', element: <AddRecipe /> },
      { path: '/my-profile', element: <MyProfile /> },
    ],
  },

  { path: '*', element: <NotFound /> },
];

const router = createBrowserRouter([
  { path: '/', element: <Layout />, children },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
