## Table of Contents

- [App Description](#app-description)
- [Questions, Comments, Concerns](#questions-feedback)
- [Setting Up Cloud Firestore](#setting-up-cloud-firestore)
- [Folder Structure](#folder-structure)
- [Running Example](#running-example)

## App Description

This app showcases React Native authentication and data storage integrations with Firebase and Cloud Firestore. The user can sign in to the app and
if the user doesn't exist an account will be created and authenticated. On the calendar tab, there is a text box where they can input text to 
save to the data store. On the profile tab, there is a logout button which kicks the user back to the sign in page.

## Questions, Comments, Concerns

Please direct any questions, comments, or concerns to the issues section of the repo. Thanks for your feedback. 

## Folder Structure

The project structure is made with going further in mind. Actions and reducers are moved
into their own directories since there would be many of them in a React Native application. A lib
directory has been added for constant variables.


```
react-native-with-firebase-authentication-and-firestore/
  .expo/
  assets/
    icon.png
    splash.png
  README.md
  package.json
  src/
    actions/
      index.js
      types.js
      AuthAction.js
      ProfileAction.js
      NoteAction.js
    components/
      index.js
      Input.js
      Button.js
    lib/
      Constants.js
    navigation/
      AppNavigation.js
      MainNavigation.js
    reducers/
      AuthReducer.js
      index.js
      ProfileReducer.js
      NoteReducer.js
    screens/
      ProfileScreen.js
      NoteScreen.js
      SignInScreen.js
  .babelrc
  .watchmanconfig
  app.json
  App.js
```

## Setting Up Cloud Firestore

Cloud Firestore setup is similar to firebase realtime database setup. 

The main thing that is needed are the initialization keys generated when making a database
on the site so the example app works. 

Go to [firebase.google.com](https://firebase.google.com/). Login or create an account if
you don't already have one. 

Then, go to console. Select the "Add Project" square. 

Name your project anything you like and then on the following page select the option
"Add Firebase to your web app". 

A popup will appear with configuration information. Copy the entire config variable and 
paste it over the placeholder one in ../App.js. 

Then you are good to go. Your app will start using your Cloud Firestore.

## Running Example

To run the project simply clone this repository and navigate into it in terminal. 

Run npm install to acquire dependencies. 

Add in the cloud firestore config object if you haven't already.

Use Node.js 24 and run `npm ci`, then `npm start` to open the Expo development server. Use a compatible Expo Go client or a development build on a device or emulator. Run `npx expo export --platform all` to check the Android and iOS production bundles. Enable email/password authentication and configure Firestore security rules in your Firebase project before testing sign-in and note storage.
