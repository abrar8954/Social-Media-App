import { FontAwesome5 } from '@expo/vector-icons';
// import firebase from 'firebase';
// import { initializeApp } from "firebase/app";
import React, { useEffect, useState } from 'react';
import { FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import CachedImage from 'react-native-expo-cached-image';
import { Provider } from 'react-native-paper';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { fetchFeedPosts, fetchUserChats, sendNotification } from '../../../redux/actions/index';
import { container, text, utils } from '../../styles';
import { timeDifference } from '../../utils';
// require('firebase/firestore')
import { firebaseConfig } from '../../../../firebase-config'
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import "firebase/compat/database";
import { value } from 'deprecated-react-native-prop-types/DeprecatedTextInputPropTypes';
import moment from 'moment';

function Chat(props) {
    const [user, setUser] = useState(null)
    const [chat, setChat] = useState(null)
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState("")
    const [textInput, setTextInput] = useState(null)
    const [flatList, setFlatList] = useState(null)
    const [initialFetch, setInitialFetch] = useState(false)

    useEffect(() => {
        // console.log("props.route.params.notification with chat: "+props.route.params.notification);
        firebase.initializeApp(firebaseConfig);
        if (props.route.params.notification) {
            firebase.firestore()
                .collection("users")
                .doc(props.route.params.user)
                .get()
                .then((snapshot) => {
                    if (snapshot.exists) {
                        let user = snapshot.data();
                        user.uid = snapshot.id;

                        setUser(user)
                    }
                })
        }
        else {
            setUser(props.route.params.user)
        }

    }, [props.route.params.notification, props.route.params.user])


    useEffect(() => {
        console.log("User: ", user);
        if (user == null) {
            return;
        }
        if (initialFetch) {
            return;
        }
        console.log("props.chats: ", props.chats);
        console.log("user.uid: ", user.uid);
        const chat = props.chats.find(el => el.users.includes(user.uid));
        console.log("WhyHow: ", chat);
        setChat(chat)


        props.navigation.setOptions({
            headerTitle: () => (
                <View style={[container.horizontal, utils.alignItemsCenter, { overflow: 'hidden' }]}>
                    {
                        user.image == 'default' ?
                            (
                                <FontAwesome5
                                    style={[utils.profileImageSmall]}
                                    name="user-circle" size={35} color="black" />

                            )
                            :
                            (
                                <Image
                                    style={[utils.profileImageSmall]}
                                    source={{
                                        uri: user.image
                                    }}
                                />
                            )
                    }
                    <Text style={[text.bold, text.large, { flex: 1 }]} numberOfLines={1} ellipsizeMode='tail'>{props.route.params.user.username}</Text>
                </View>
            ),
        });
        if (chat !== undefined) {

            firebase.app().database('https://rn--instagram-clone-default-rtdb.asia-southeast1.firebasedatabase.app/').ref().child('chats').child(firebase.auth().currentUser.uid + user.uid)
                .on('value', snapshot => {
                    let messages = [];
                    snapshot.forEach(childsnapshot => {
                        let id = childsnapshot.key;
                        let data = childsnapshot.val();
                        messages.push({ "id": id, "data": data })
                    });
                    setMessages(messages);
                    console.log('messages: ', messages);
                    console.log('User data: ', snapshot.val());
                });



            // firebase.firestore()
            //     .collection("chats")
            //     .doc(chat.id)
            //     .collection("messages")
            //     .orderBy("creation", "asc")
            //     .onSnapshot((snapshot) => {

            //         let messages = snapshot.docs.map(doc => {
            //             const data = doc.data();
            //             const id = doc.id;
            //             return { id, ...data }
            //         })
            //         setMessages(messages)
            //     })

            // firebase.firestore()
            //     .collection('chats')
            //     .doc(chat.id)
            //     .update({
            //         [firebase.auth().currentUser.uid]: true,
            //     })
            setInitialFetch(true)

        } else {
            createChat()
        }
    }, [user, props.chats])

    const createChat = () => {
        firebase.firestore()
            .collection("chats")
            .add({
                users: [firebase.auth().currentUser.uid, user.uid],
                lastMessage: 'Send the first message',
                lastMessageTimestamp: firebase.firestore.FieldValue.serverTimestamp()
            }).then(() => {
                props.fetchUserChats()
            })
    }
    const onSend = () => {
        const textToSend = input;
        if (chat == undefined) {
            return;
        }

        if (input.length == 0) {
            return;
        }
        setInput("")


        textInput.clear()
  
        // let va = firebase.firestore.FieldValue.serverTimestamp();
     
    // console.log("timeDifference(new Date(), item.data.creation.toDate()) : ", firebase.database.ServerValue.TIMESTAMP.getDate() );
        firebase.app().database('https://rn--instagram-clone-default-rtdb.asia-southeast1.firebasedatabase.app/').ref().child('chats').child(firebase.auth().currentUser.uid + user.uid).push()
            .set({
                creator: firebase.auth().currentUser.uid,
                message: textToSend,
                senderRoom: firebase.auth().currentUser.uid + user.uid,
                creation: firebase.database.ServerValue.TIMESTAMP
            })
            .then(() => {
                firebase.app().database('https://rn--instagram-clone-default-rtdb.asia-southeast1.firebasedatabase.app/').ref().child('chats').child(user.uid + firebase.auth().currentUser.uid).push()
                    .set({
                        creator: firebase.auth().currentUser.uid,
                        message: textToSend,
                        recieverRoom: user.uid + firebase.auth().currentUser.uid,
                        creation: firebase.database.ServerValue.TIMESTAMP
                    })
                    .then(() => {

                        console.log('Data set.')
                    });

            });

        // console.warn("hi thereb!");

        // console.log("WhyHow chat.ida: ", chat.id);
        // firebase.firestore()
        //     .collection('chats')
        //     .doc(chat.id)
        //     .collection('messages')
        //     .add({
        //         creator: firebase.auth().currentUser.uid,
        //         text: textToSend,
        //         creation: firebase.firestore.FieldValue.serverTimestamp()
        //     })

        //     console.log("WhyHow chat.idb: ", chat.id);
        // firebase.firestore()
        //     .collection('chats')
        //     .doc(chat.id)
        //     .update({
        //         lastMessage: textToSend,
        //         lastMessageTimestamp: firebase.firestore.FieldValue.serverTimestamp(),
        //         [chat.users[0]]: false,
        //         [chat.users[1]]: false

        //     })

        // props.sendNotification(user.notificationToken, "New Message", textToSend, { type: "chat", user: firebase.auth().currentUser.uid })


    }


    // function render({item}) {

    //     console.log("Hi bro", );
    //     console.log("item: ", item);
    //     console.log("item.creator: ", item.creator);
    //     console.log("item.creator == firebase.auth().currentUser.uid: ", item.creator == firebase.auth().currentUser.uid);
    //     console.log("item.creation: ", item.creation);
    //     console.log("item.creator !== undefined && item.creation !== null: ", item.creator !== undefined && item.creation !== null);
    //     <View style={[utils.padding10, container.container, item.creator == firebase.auth().currentUser.uid ? container.chatRight : container.chatLeft]}>
    //                         {item.creator !== undefined && item.creation !== null ?
    //                             <View style={container.horizontal}>
    //                                 <View>
    //                                     <Text style={[utils.margin5Bottom, text.white]}>
    //                                         {item.text}
    //                                     </Text>
    //                                     {item.post != null ?

    //                                         <TouchableOpacity style={{ marginBottom: 20, marginTop: 10 }} onPress={() => { props.navigation.navigate("Post", { item: item.post, user: item.post.user }) }}>
    //                                             {item.post.type == 0 ?
    //                                                 <CachedImage
    //                                                     cacheKey={item.id}
    //                                                     style={{ aspectRatio: 1 / 1, width: 200 }}
    //                                                     source={{ uri: item.post.downloadURLStill }}
    //                                                 />
    //                                                 :

    //                                                 <CachedImage
    //                                                     cacheKey={item.id}
    //                                                     style={{ aspectRatio: 1 / 1, width: 200 }}
    //                                                     source={{ uri: item.post.downloadURL }}
    //                                                 />
    //                                             }
    //                                         </TouchableOpacity>
    //                                         : null}
    //                                     <Text
    //                                         style={[text.grey, text.small, utils.margin5Bottom, text.whitesmoke]}>
    //                                         {timeDifference(new Date(), item.creation.toDate())}
    //                                     </Text>
    //                                 </View>
    //                             </View>
    //                             : null}


    //                     </View>
    // }

    return (
        <View style={[container.container, container.alignItemsCenter, utils.backgroundWhite]}>
            <Provider>
                {/* {console.log("messageswuio: ", messages)} */}
                <FlatList
                    numColumns={1}
                    horizontal={false}
                    data={messages}
                    ref={setFlatList}
                    onContentSizeChange={() => { if (flatList != null) flatList.scrollToEnd({ animated: true }) }}

                    renderItem={ ({item}) => (
                        <View style={[utils.padding10, container.container, item.data.creator == firebase.auth().currentUser.uid ? container.chatRight : container.chatLeft]}>
                        {item.data.creator !== undefined && item.data.creation !== null ?
                            <View style={container.horizontal}>
                                <View>
                                    <Text style={[utils.margin5Bottom, text.white]}>
                                        {item.data.message}
                                    </Text>
                                    {item.post != null ?

                                        <TouchableOpacity style={{ marginBottom: 20, marginTop: 10 }} onPress={() => { props.navigation.navigate("Post", { item: item.post, user: item.post.user }) }}>
                                            {item.post.type == 0 ?
                                                <CachedImage
                                                    cacheKey={item.id}
                                                    style={{ aspectRatio: 1 / 1, width: 200 }}
                                                    source={{ uri: item.post.downloadURLStill }}
                                                />
                                                :

                                                <CachedImage
                                                    cacheKey={item.id}
                                                    style={{ aspectRatio: 1 / 1, width: 200 }}
                                                    source={{ uri: item.post.downloadURL }}
                                                />
                                            }
                                        </TouchableOpacity>
                                        : null}
                                    <Text
                                        style={[text.grey, text.small, utils.margin5Bottom, text.whitesmoke]}>
                                            {console.log( )}
                                         {timeDifference(new Date(), new Date( item.data.creation))} 
                                         {/* {moment.utc(item.data.creation).local().startOf('seconds').fromNow()} */}
                                    </Text>
                                </View>
                            </View>
                            : null}


                    </View>

                    )}
                />


                < View style={[container.horizontal, utils.padding10, utils.alignItemsCenter, utils.backgroundWhite, utils.borderTopGray]} >
                    {
                        props.currentUser.image == 'default' ?
                            (
                                <FontAwesome5
                                    style={[utils.profileImageSmall]}
                                    name="user-circle" size={35} color="black" />

                            )
                            :
                            (
                                <Image
                                    style={[utils.profileImageSmall]}
                                    source={{
                                        uri: props.currentUser.image
                                    }}
                                />
                            )
                    }


                    <View style={[container.horizontal, utils.justifyCenter, utils.alignItemsCenter]}>
                        < TextInput
                            ref={input => { setTextInput(input) }}
                            value={input}
                            multiline={true}
                            style={[container.fillHorizontal, container.input, container.container]}
                            placeholder='message...'
                            onChangeText={(input) => setInput(input)} />

                        < TouchableOpacity
                            onPress={() => onSend()}
                            style={{ width: 100, alignSelf: 'center' }}>
                            <Text style={[text.bold, text.medium, text.deepskyblue]} >Send</Text>
                        </TouchableOpacity >
                    </View>
                </View >
            </Provider>

        </View >

    )
}

const mapStateToProps = (store) => ({
    currentUser: store.userState.currentUser,
    chats: store.userState.chats,
    following: store.userState.following,
    feed: store.usersState.feed,

})
const mapDispatchProps = (dispatch) => bindActionCreators({ fetchUserChats, sendNotification, fetchFeedPosts }, dispatch);

export default connect(mapStateToProps, mapDispatchProps)(Chat);
