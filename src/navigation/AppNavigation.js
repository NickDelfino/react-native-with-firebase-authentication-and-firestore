import React from 'react';
import { connect } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainNavigation from './MainNavigation';
import SignInScreen from '../screens/SignInScreen';
import { checkUserAuth } from '../actions';

class AppNav extends React.Component {
  componentDidMount() {
    this.unsubscribe = this.props.checkUserAuth();
  }
  componentWillUnmount() {
    this.unsubscribe?.();
  }
  render() {
    const { isLoggedIn, hasCheckedAuthState } = this.props;
    if (!hasCheckedAuthState) return null;
    return (
      <SafeAreaProvider>
        <NavigationContainer>
          {isLoggedIn ? <MainNavigation /> : <SignInScreen />}
        </NavigationContainer>
      </SafeAreaProvider>
    );
  }
}

export const AppNavigation = connect(state => ({
  isLoggedIn: state.Auth.isLoggedIn,
  hasCheckedAuthState: state.Auth.hasCheckedAuthState
}), { checkUserAuth })(AppNav);
