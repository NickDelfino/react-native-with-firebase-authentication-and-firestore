import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
import {
  EMAIL_CHANGED,
  PASSWORD_CHANGED,
  LOGIN_USER_FAIL,
  LOGIN_USER,
  LOGGED_IN,
  LOGGED_OUT
} from './types';


export const emailChanged = (email) => {
  return {
    type: EMAIL_CHANGED,
    payload: email
  };
};

export const passwordChanged = (password) => {
  return {
    type: PASSWORD_CHANGED,
    payload: password
  };
};

export const authUser = (email, password, navigation) => {
  return (dispatch) => {
    dispatch({type: LOGIN_USER});
    return firebase.auth().signInWithEmailAndPassword(email, password)
        .then(() => {})
        .catch((err) => {
          // Modern Firebase may mask a missing account as invalid-credential.
          // Preserve the sample's sign-in-or-create flow, but don't create on network errors.
          if (!['auth/user-not-found', 'auth/invalid-credential'].includes(err.code)) {
            return loginUserFail(dispatch, err);
          }
          return firebase.auth().createUserWithEmailAndPassword(email, password)
              .then(() => {})
              .catch((err) => loginUserFail(dispatch, err));
        });
  };
};

//This checks to see if the user is currently signed in.
export const checkUserAuth = () => {
  return (dispatch) => {
    return firebase.auth().onAuthStateChanged(function (user) {
      if (user) {
        dispatch({
          type: LOGGED_IN
        });
      } else {
        dispatch({
          type: LOGGED_OUT
        });
      }
    });
  };
};

const loginUserFail = (dispatch, error) => {
  dispatch({
    type: LOGIN_USER_FAIL,
    payload: {
      error: error
    }
  });
};
