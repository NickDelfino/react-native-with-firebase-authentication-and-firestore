import { test } from 'node:test';
import assert from 'node:assert/strict';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import { getApp } from 'firebase/app';
import { initializeAuth, inMemoryPersistence } from 'firebase/auth';
import { createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import reducers from '../src/reducers/index.js';
import { authUser, checkUserAuth, emailChanged, passwordChanged } from '../src/actions/AuthActions.js';
import { saveNote, updateNote } from '../src/actions/NoteActions.js';
import { signOut } from '../src/actions/ProfileActions.js';

test('actual Firebase compat and modular APIs share the auth instance', async () => {
  firebase.initializeApp({apiKey:'test-key',projectId:'test-project'});
  const auth = initializeAuth(getApp(), {persistence:inMemoryPersistence});
  assert.equal(firebase.auth()._delegate, auth);
  assert.equal(typeof firebase.firestore().collection,'function');
  assert.ok(firebase.firestore.FieldValue.serverTimestamp());
  await firebase.app().delete();
});

test('auth listener, existing sign-in, sign-out, masked missing-account registration and failure', async t => {
  let listener, creations = 0, failure, disposed = false;
  const original = firebase.auth;
  firebase.auth = () => ({
    onAuthStateChanged(fn) { listener=fn; fn(null); return ()=>{disposed=true}; },
    async signInWithEmailAndPassword() {
      if (failure) throw Object.assign(new Error('sign-in failed'),{code:failure});
      listener({uid:'u1'});
    },
    async createUserWithEmailAndPassword() { creations++; listener({uid:'u1'}); },
    async signOut() { listener(null); }
  });
  t.after(()=>{firebase.auth=original;});
  const store=createStore(reducers, applyMiddleware(thunk));
  const unsubscribe=store.dispatch(checkUserAuth());
  assert.equal(store.getState().Auth.hasCheckedAuthState,true);
  store.dispatch(emailChanged('test@example.com'));
  store.dispatch(passwordChanged('test-password'));
  await store.dispatch(authUser('test@example.com','test-password'));
  assert.equal(store.getState().Auth.isLoggedIn,true);
  assert.equal(store.getState().Auth.password,'');
  await store.dispatch(signOut());
  assert.equal(store.getState().Auth.isLoggedIn,false);
  assert.equal(store.getState().Auth.hasCheckedAuthState,true);
  failure='auth/invalid-credential';
  await store.dispatch(authUser('test@example.com','test-password'));
  assert.equal(creations,1);
  assert.equal(store.getState().Auth.isLoggedIn,true);
  await store.dispatch(signOut());
  failure='auth/network-request-failed';
  await store.dispatch(authUser('test@example.com','test-password'));
  assert.equal(creations,1);
  assert.equal(store.getState().Auth.loading,false);
  assert.equal(store.getState().Auth.error.code,failure);
  unsubscribe();
  assert.equal(disposed,true);
});

test('note preserves data until successful write and clears after success', async t => {
  const originalAuth=firebase.auth, originalDb=firebase.firestore;
  let data, fail=false;
  firebase.auth=()=>({currentUser:{uid:'u1'}});
  const notes={doc:()=>({async set(value){if(fail) throw new Error('offline');data=value;}})};
  firebase.firestore=Object.assign(()=>({collection(name){assert.equal(name,'users');return {doc(id){assert.equal(id,'u1');return {collection(n){assert.equal(n,'notes');return notes;}};}};}}),{FieldValue:originalDb.FieldValue});
  t.after(()=>{firebase.auth=originalAuth;firebase.firestore=originalDb;});
  const store=createStore(reducers,applyMiddleware(thunk));
  store.dispatch(updateNote('hello'));
  fail=true;
  await store.dispatch(saveNote('hello'));
  assert.equal(store.getState().Session.note,'hello');
  fail=false;
  await store.dispatch(saveNote('hello'));
  assert.equal(data.note,'hello');
  assert.ok(data.uploadTime);
  assert.equal(store.getState().Session.note,'');
});
