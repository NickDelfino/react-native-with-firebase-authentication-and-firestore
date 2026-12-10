import React from 'react';
import { StyleSheet, View, Platform, StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { createStore, applyMiddleware } from 'redux';
import { thunk as ReduxThunk } from 'redux-thunk';
import reducers from './src/reducers';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import { getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppNavigation } from './src/navigation/AppNavigation';
import {THEME_COLOR} from "./src/lib/Constants";

export default class App extends React.Component {

  constructor(props) {
    super(props);
    // Initialize Firebase
    const config = {
      apiKey: "<INSERT YOUR INFO HERE>",
      authDomain: "<INSERT YOUR INFO HERE>",
      databaseURL: "<INSERT YOUR INFO HERE>",
      projectId: "<INSERT YOUR INFO HERE>",
      storageBucket: "<INSERT YOUR INFO HERE>",
      messagingSenderId: "<INSERT YOUR INFO HERE>"
    };
    if (!firebase.apps.length) {
      firebase.initializeApp(config);
      initializeAuth(getApp(), { persistence: getReactNativePersistence(AsyncStorage) });
    }
    this.store = createStore(reducers, {}, applyMiddleware(ReduxThunk));
  }

  render() {
    const store = this.store;
    return (
        <Provider store={store}>
          <View style={styles.container}>
            {Platform.OS === 'ios' && <StatusBar barStyle='light-content'/>}
            {Platform.OS === 'android' && <View style={styles.statusBarUnderlay} />}
            <AppNavigation />
          </View>
        </Provider>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  statusBarUnderlay: {
    height: 24,
    backgroundColor: THEME_COLOR
  },
});