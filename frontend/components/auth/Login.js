// import firebase from 'firebase';
import React, { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { container, form } from '../styles';
// import { initializeApp } from 'firebase/app';
// import {
//   getAuth,
//   signInWithEmailAndPassword
// } from 'firebase/auth';
import { firebaseConfig } from '../../../firebase-config'
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

export default function Login(props) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');


    // const app = initializeApp(firebaseConfig);
    // const auth = getAuth(app);


    // const onSignUp = () => {
    //     firebase.auth().signInWithEmailAndPassword(email, password)
    // }

    const handleLogin = () => {
        // console.log("handlelogin");
        // signInWithEmailAndPassword(auth, email, password)
        //   .then((userCredentials) => {    //userCredentials
        //     const user = userCredentials.user;
        //     console.log('Logged in with:', user.email);


        //   })
        //   .catch(error => alert(error.message))

        firebase.auth().signInWithEmailAndPassword(email, password)
            .then((userCredentials) => {
                const user = userCredentials.user;
                console.log('Signed In with:', user.email);
            })
            .catch(() => {
                setIsValid({ bool: true, boolSnack: true, message: "Something went wrong" })
            })
    }

    return (
        <View style={container.center}>
            <View style={container.formCenter}>
                <TextInput
                    style={form.textInput}
                    placeholder="email"
                    onChangeText={(email) => setEmail(email)}
                />
                <TextInput
                    style={form.textInput}
                    placeholder="password"
                    secureTextEntry={true}
                    onChangeText={(password) => setPassword(password)}
                />

                <Button
                    style={form.button}
                    onPress={() => handleLogin()}
                    title="Sign In"
                />
            </View>


            <View style={form.bottomButton} >
                <Text
                    title="Register"
                    onPress={() => props.navigation.navigate("Register")} >
                    Don't have an account? SignUp.
                </Text>
            </View>
        </View>
    )
}

