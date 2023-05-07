import { FontAwesome5 } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { queryUsersByUsername } from '../../../redux/actions/index';
import { container, text, utils } from '../../styles';

// require('firebase/firestore');
import { firebaseConfig } from '../../../../firebase-config'
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

function Search(props) {
    const [users, setUsers] = useState([])
    // console.log("users: ", users);

    useEffect(() => { }, [
        firebase.initializeApp(firebaseConfig)
    ])
    return (
        <View style={[utils.backgroundWhite, container.container]}>
            <View style={{ marginVertical: 30, paddingHorizontal: 20 }}>
                <TextInput
                    style={utils.searchBar}
                    placeholder="Type Here..."
                    onChangeText={(search) => props.queryUsersByUsername(search).then(setUsers)} />
            </View>


            <FlatList
                numColumns={1}
                horizontal={false}
                data={users}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[container.horizontal, utils.padding10Sides, utils.padding10Top]}
                        onPress={() => props.navigation.navigate("Profile", { uid: item.id, username: undefined })}>

                        {item.id != firebase.auth().currentUser.uid ?


                          /* {*/ item.image == 'default' ?
                                (
                                    <FontAwesome5
                                        style={[utils.profileImage, utils.marginBottomSmall]}
                                        name="user-circle" size={50} color="black" />

                                )
                                :
                                (
                                    <Image
                                        style={[utils.profileImage, utils.marginBottomSmall]}
                                        source={{
                                            uri: item.image
                                        }}
                                    />
                                )
                            // }
                            :
                            null
                        }


                        {item.id != firebase.auth().currentUser.uid ?
                            <View style={utils.justifyCenter}>
                                <Text style={text.username}>{item.username}</Text>
                                <Text style={text.name} >{item.name}</Text>
                            </View>
                            :
                            null
                        }
                    </TouchableOpacity>

                )}
            />
        </View>
    )
}

const mapDispatchProps = (dispatch) => bindActionCreators({ queryUsersByUsername }, dispatch);

export default connect(null, mapDispatchProps)(Search);