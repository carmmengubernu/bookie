import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function MainNavigation(props) {
  const { user } = useAuth();

  return (
    <nav className={`main-navigation ${props.isMenuOpen ? 'open' : ''}`}>
      <NavLink
        to='/'
        className={props.isActive && 'active'}
        onClick={props.onCloseMenu}>
        <span>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 20 20'
            fill='none'>
            <path
              d='M12.5 17.4993V10.8327C12.5 10.6117 12.4122 10.3997 12.2559 10.2434C12.0996 10.0871 11.8877 9.99935 11.6667 9.99935H8.33333C8.11232 9.99935 7.90036 10.0871 7.74408 10.2434C7.5878 10.3997 7.5 10.6117 7.5 10.8327V17.4993M2.5 8.33308C2.49994 8.09064 2.55278 7.8511 2.65482 7.63118C2.75687 7.41126 2.90566 7.21625 3.09083 7.05975L8.92417 2.05975C9.22499 1.80551 9.60613 1.66602 10 1.66602C10.3939 1.66602 10.775 1.80551 11.0758 2.05975L16.9092 7.05975C17.0943 7.21625 17.2431 7.41126 17.3452 7.63118C17.4472 7.8511 17.5001 8.09064 17.5 8.33308V15.8331C17.5 16.2751 17.3244 16.699 17.0118 17.0116C16.6993 17.3242 16.2754 17.4997 15.8333 17.4997H4.16667C3.72464 17.4997 3.30072 17.3242 2.98816 17.0116C2.67559 16.699 2.5 16.2751 2.5 15.8331V8.33308Z'
              strokeWidth='1.7'
              strokeLinecap='round'
              stroke='#606B64'
            />
          </svg>
        </span>
        Home
      </NavLink>

      <NavLink
        to='/explore'
        className={props.isActive && 'active'}
        onClick={props.onCloseMenu}>
        <span>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 20 20'
            fill='none'>
            <g clipPath='url(#clip0_27_2672)'>
              <path
                d='M18.334 10C18.334 14.6028 14.6028 18.334 10 18.334C5.39727 18.334 1.66602 14.6028 1.66602 10C1.66602 5.39727 5.39727 1.66602 10 1.66602C14.6028 1.66602 18.334 5.39727 18.334 10ZM13.5334 6.4662L12.03 10.9757C11.9482 11.2212 11.8103 11.4443 11.6273 11.6273C11.4443 11.8103 11.2212 11.9482 10.9757 12.03L6.4662 13.5334L7.96966 9.02391C8.05148 8.7784 8.18935 8.55532 8.37234 8.37234C8.55532 8.18935 8.7784 8.05148 9.02391 7.96966L13.5334 6.4662Z'
                strokeWidth='1.7'
                strokeLinecap='round'
                stroke='#606B64'
              />
            </g>
            <defs>
              <clipPath id='clip0_27_2672'>
                <rect
                  width='20'
                  height='20'
                  fill='white'
                />
              </clipPath>
            </defs>
          </svg>
        </span>
        Explore
      </NavLink>
      {!user.isAuthenticated && (
        <NavLink
          to='/sign-in'
          className={props.isActive && 'active'}
          onClick={props.onCloseMenu}>
          <span>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='20'
              height='20'
              viewBox='0 0 20 24'
              fill='none'>
              <path
                d='M18.0003 20.0005C18.0003 18.409 17.3681 16.8828 16.2428 15.7575C15.1175 14.6322 13.5912 14 11.9998 14M11.9998 14C10.4084 14 8.88215 14.6322 7.75684 15.7575C6.63154 16.8828 5.99934 18.409 5.99934 20.0005M11.9998 14C14.2091 14 16.0001 12.209 16.0001 9.99966C16.0001 7.79035 14.2091 5.99934 11.9998 5.99934C9.79051 5.99934 7.9995 7.79035 7.9995 9.99966C7.9995 12.209 9.79051 14 11.9998 14ZM22.0006 11.9998C22.0006 17.5231 17.5231 22.0006 11.9998 22.0006C6.47653 22.0006 1.99902 17.5231 1.99902 11.9998C1.99902 6.47653 6.47653 1.99902 11.9998 1.99902C17.5231 1.99902 22.0006 6.47653 22.0006 11.9998Z'
                strokeWidth='1.7'
                strokeLinecap='round'
                stroke='#26332C'
              />
            </svg>
          </span>
          Sign In
        </NavLink>
      )}
      {user.isAuthenticated && (
        <>
          <NavLink
            to='/my-recipes'
            className={props.isActive && 'active'}
            onClick={props.onCloseMenu}>
            <span>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 20 20'
                fill='none'>
                <path
                  d='M10 5.83333V17.5M10 5.83333C10 4.94928 9.6488 4.10143 9.02363 3.47631C8.39846 2.85119 7.55054 2.5 6.66642 2.5H2.49942C2.27838 2.5 2.06641 2.5878 1.91011 2.74408C1.75382 2.90036 1.66602 3.11232 1.66602 3.33333V14.1667C1.66602 14.3877 1.75382 14.5996 1.91011 14.7559C2.06641 14.9122 2.27838 15 2.49942 15H7.49982C8.16291 15 8.79885 15.2634 9.26772 15.7322C9.7366 16.2011 10 16.837 10 17.5M10 5.83333C10 4.94928 10.3512 4.10143 10.9764 3.47631C11.6016 2.85119 12.4495 2.5 13.3336 2.5H17.5006C17.7216 2.5 17.9336 2.5878 18.0899 2.74408C18.2462 2.90036 18.334 3.11232 18.334 3.33333V14.1667C18.334 14.3877 18.2462 14.5996 18.0899 14.7559C17.9336 14.9122 17.7216 15 17.5006 15H12.5002C11.8371 15 11.2012 15.2634 10.7323 15.7322C10.2634 16.2011 10 16.837 10 17.5'
                  strokeWidth='1.7'
                  strokeLinecap='round'
                  stroke='#606B64'
                />
              </svg>
            </span>
            My Recipes
          </NavLink>
          <NavLink
            to='/add-recipe'
            className={props.isActive && 'active'}
            onClick={props.onCloseMenu}>
            <span>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 20 20'
                fill='none'>
                <g clipPath='url(#clip0_27_2684)'>
                  <path
                    d='M6.66642 10H10M10 10H13.3336M10 10V6.66642M10 10V13.3336M18.334 10C18.334 14.6028 14.6028 18.334 10 18.334C5.39727 18.334 1.66602 14.6028 1.66602 10C1.66602 5.39727 5.39727 1.66602 10 1.66602C14.6028 1.66602 18.334 5.39727 18.334 10Z'
                    strokeWidth='1.7'
                    strokeLinecap='round'
                    stroke='#606B64'
                  />
                </g>
                <defs>
                  <clipPath id='clip0_27_2684'>
                    <rect
                      width='20'
                      height='20'
                      fill='white'
                    />
                  </clipPath>
                </defs>
              </svg>
            </span>
            Add Recipe
          </NavLink>
          <NavLink
            to='/my-profile'
            className={props.isActive && 'active'}
            onClick={props.onCloseMenu}>
            <span>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='20'
                height='20'
                viewBox='0 0 20 20'
                fill='none'>
                <path
                  d='M9.99998 10.8333C12.3009 10.8333 14.1662 8.96785 14.1662 6.66667C14.1662 4.36548 12.3009 2.5 9.99998 2.5C7.69903 2.5 5.83373 4.36548 5.83373 6.66667C5.83373 8.96785 7.69903 10.8333 9.99998 10.8333ZM9.99998 10.8333C11.7679 10.8333 13.4634 11.5357 14.7136 12.786C15.9637 14.0362 16.666 15.7319 16.666 17.5M9.99998 10.8333C8.23205 10.8333 6.53653 11.5357 5.28641 12.786C4.03629 14.0362 3.33398 15.7319 3.33398 17.5'
                  strokeWidth='1.7'
                  strokeLinecap='round'
                  stroke='#606B64'
                />
              </svg>
            </span>
            My Profile
          </NavLink>
        </>
      )}
    </nav>
  );
}

export default MainNavigation;
