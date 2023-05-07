// import firebase from 'firebase'
import { initializeApp } from "firebase/app";
import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react'
import { FlatList, RefreshControl, Text, View } from 'react-native'
// import BottomSheet from 'react-native-bottomsheet-reanimated'                                                                                                                                                                                       
import { TouchableOpacity } from 'react-native-gesture-handler'
import { Button, Divider, Snackbar } from 'react-native-paper'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import { deletePost, fetchFeedPosts, reload, sendNotification } from '../../../redux/actions/index'
import { container, utils } from '../../styles'
import Post from './Post'
// require('firebase/firestore')
import { firebaseConfig } from '../../../../firebase-config'
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import BottomSheet from '@gorhom/bottom-sheet';



function Feed(props) {
    const [posts, setPosts] = useState([]);
    const [refreshing, setRefreshing] = useState(false)
    const [unmutted, setUnmutted] = useState(null)
    const [inViewPort, setInViewPort] = useState(0)
    // const [bottomSheetRef, setSheetRef] = useState(useRef(null))
    const [modalShow, setModalShow] = useState({ visible: false, item: null })
    const [isValid, setIsValid] = useState(true);


    const bottomSheetRef = useRef(null);

    const snapPoints = useMemo(() => ['25%', '50%'], []);

    const handleSheetChanges = useCallback((index) => {
        console.log('handleSheetChanges', index);
    }, []);


    // console.log("props.currentUser: ", props.currentUser);

    useEffect(() => {
        firebase.initializeApp(firebaseConfig);
        console.log('props.usersFollowingLoaded: ', props.usersFollowingLoaded);
        console.log('props.following.length: ', props.following.length);
        if (props.usersFollowingLoaded == props.following.length && props.following.length !== 0) {
            props.feed.sort(function (x, y) {
                return y.creation.toDate() - x.creation.toDate();
            })
           let arr = [];
            // console.log("propsٖfeed: ", props.feed);
            // console.log("emptyArr: ", arr);
            // console.log("propsٖfeed: ", props);
            // console.log("props.feed: ", props.feed);
            setPosts(props.feed);
            // setPosts(props.posts);
            // console.log("props.posts: ", props.posts);
            // console.log("props.postsSh: ", props.postsSh);
            // setPosts(props.postsSh);
            setRefreshing(false)
            for (let i = 0; i < props.feed.length; i++) {
                if (props.feed[i].type == 0) {
                    setUnmutted(i)
                    return;
                }
            }
        }
        props.navigation.setParams({ param: "value" })

    }, [props.usersFollowingLoaded, props.feed])

    const onViewableItemsChanged = useRef(({ viewableItems, changed }) => {
        if (changed && changed.length > 0) {
            setInViewPort(changed[0].index);
        }
    })



    // if (posts.length == 0) {
    //     return (<View />)
    // }

    // if (bottomSheetRef.current !== null) {
    //     if (modalShow.visible) {
    //         bottomSheetRef.snapTo(0)
    //     } else {
    //         bottomSheetRef.snapTo(1)
    //     }<
    // }
    return (

        // <View>
        //     <Text>What is</Text>
        // </View>


        <View style={[container.container, utils.backgroundWhite]}>
            <FlatList
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                            setRefreshing(true);
                            props.reload()
                        }}
                    />
                }
                // onViewableItemsChanged={onViewableItemsChanged.current}
                // viewabilityConfig={{
                //     waitForInteraction: false,
                //     viewAreaCoveragePercentThreshold: 70
                // }}
                // numColumns={1}
                horizontal={false}
                data={posts}
                // data={DATA}
                // keyExtractor={(item, index) => index.toString()}

                renderItem={({ item, index }) => (
                    <View key={index}>
                        {/* <Post route={{ params: { user: props.currentUser, item, index, unmutted, inViewPort, setUnmuttedMain: setUnmutted, setModalShow, feed: true } }} navigation={props.navigation} /> */}
                    </View>
                )}
            // renderItem={({ item }) => <Text style={{ fontSize: 28, padding: 40 }}>{item.na }</Text>}

            />

            {/* <BottomSheet
                ref={bottomSheetRef}
                snapPoints={snapPoints}
                enablePanDownToClose={true}
                index={0}
            > */}
                {/* <View >
                    <Text>Awesome 🎉</Text>
                </View> */}

                {/* <View>

                    {modalShow.item != null ?
                        <View>
                            <TouchableOpacity style={{ padding: 20 }}
                                onPress={() => {
                                    props.navigation.navigate("ProfileOther", { uid: modalShow.item.user.uid, username: undefined });
                                    setModalShow({ visible: false, item: null });
                                }}>
                                <Text >Profile</Text>
                            </TouchableOpacity>
                            <Divider />
                            {modalShow.item.creator == firebase.auth().currentUser.uid ?
                                <TouchableOpacity style={{ padding: 20 }}
                                    onPress={() => {
                                        props.deletePost(modalShow.item).then(() => {
                                            setRefreshing(true);
                                            props.reload()
                                        })
                                        setModalShow({ visible: false, item: null });
                                    }}>
                                    <Text >Delete</Text>
                                </TouchableOpacity>
                                : null}

                            <Divider />
                            <TouchableOpacity style={{ padding: 20 }} onPress={() => setModalShow({ visible: false, item: null })}>
                                <Text >Cancel</Text>
                            </TouchableOpacity>
                        </View>
                        : null}

                </View> */}

            {/* </BottomSheet> */}
            {/* <Snackbar
                visible={isValid.boolSnack}
                duration={2000}
                onDismiss={() => { setIsValid({ boolSnack: false }) }}>
                {isValid.message}
            </Snackbar> */}
        </View>

    )
}


const mapStateToProps = (store) => ({
    currentUser: store.userState.currentUser,
    following: store.userState.following,
    feed: store.usersState.feed,
    posts: store.userState.posts,
    postsSh: store.userState.postsSh,
    usersFollowingLoaded: store.usersState.usersFollowingLoaded,

})

const mapDispatchProps = (dispatch) => bindActionCreators({ reload, sendNotification, fetchFeedPosts, deletePost }, dispatch);

export default connect(mapStateToProps, mapDispatchProps)(Feed);
