// import "../ignoreWarnings";
import 'expo-dev-client';
import { getFocusedRouteNameFromRoute, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import 'expo-asset';
// import * as firebase from "firebase";

import _ from 'lodash';
import React, { Component } from 'react';//
import { Alert, Image, LogBox, View, Text } from 'react-native';
import { Provider } from 'react-redux';
import { applyMiddleware, createStore } from 'redux';
import thunk from 'redux-thunk';
import LoginScreen from './components/auth/Login';
import RegisterScreen from './components/auth/Register';
import MainScreen from './components/Main';
import SaveScreen from './components/main/add/Save';// // From this statement we will go for resolving TypeError: undefined is not an object (evaluating '_reactNative.TextInput.propTypes.style')
import ChatScreen from './components/main/chat/Chat';
import ChatListScreen from './components/main/chat/List';///
import CommentScreen from './components/main/post/Comment';
import PostScreen from './components/main/post/Post'; //ss
import EditScreen from './components/main/profile/Edit';
import ProfileScreen from './components/main/profile/Profile';
import BlockedScreen from './components/main/random/Blocked';
import { container } from './components/styles';
import rootReducer from './redux/reducers';
import { firebaseConfig } from '../firebase-config'
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";



const store = createStore(rootReducer, applyMiddleware(thunk))


const logo = require('./assets/logo.png')


const Stack = createStackNavigator();

export class App extends Component {
  constructor(props) {
    super()
    this.state = {
      loaded: false,

    }
  }




  componentDidMount() {
    firebase.initializeApp(firebaseConfig);

    firebase.auth().onAuthStateChanged((user) => {
      if (!user) {
        this.setState({
          loggedIn: false,
          loaded: true,
        })
      } else {
        this.setState({
          loggedIn: true,
          loaded: true,
        })
      }
    })
  }





  render() {

    // return (
    //   <View>
    //     <Text>What is</Text>
    //   </View>
    // )


    const { loggedIn, loaded } = this.state;
    if (!loaded) {
      return (
        <Image style={container.splash} source={logo} />
      )
    }

    if (!loggedIn) {
      return (
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Login">
            <Stack.Screen name="Register" component={RegisterScreen} navigation={this.props.navigation} options={{ headerShown: false }} />
            <Stack.Screen name="Login" navigation={this.props.navigation} component={LoginScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
      );
    }

    return (

      // <View>
      //   <Text>What is</Text>
      // </View>

      <Provider store={store}>
        <NavigationContainer >
          <Stack.Navigator initialRouteName="Main">
            <Stack.Screen key={Date.now} name="Main" component={MainScreen} options={({ route }) => {
                // console.log("route: ", route);
                const routeName = getFocusedRouteNameFromRoute(route) ?? 'Feed';
                // console.log("routeName: ", routeName);
                switch (routeName) {
                  case 'Camera': {
                    return {
                      headerTitle: 'Camera',
                    };
                  }
                  case 'chat': {
                    return {
                      headerTitle: 'Chat',
                    };
                  }
                  case 'Profile': {
                    return {
                      headerTitle: 'Profile',
                    };
                  }
                  case 'Search': {
                    return {
                      headerTitle: 'Search',
                    };
                  }
                  case 'Feed': {
                    // return {
                    //   headerTitle: 'Feed',
                    // };
                  }
                  default: {
                    return {
                      headerTitle: 'Tiny',
                    };
                  }
                }
              }}
            />
            <Stack.Screen key={Date.now()} name="Save" component={SaveScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="video" component={SaveScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="Post" component={PostScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="Chat" component={ChatScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="ChatList" component={ChatListScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="Edit" component={EditScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="Profile" component={ProfileScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="Comment" component={CommentScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="ProfileOther" component={ProfileScreen} navigation={this.props.navigation} />
            <Stack.Screen key={Date.now()} name="Blocked" component={BlockedScreen} navigation={this.props.navigation} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    )
  }
}

export default App
