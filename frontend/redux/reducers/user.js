import {
    CLEAR_DATA, USER_CHATS_STATE_CHANGE, USER_FOLLOWING_STATE_CHANGE, USER_POSTS_STATE_CHANGE, USER_STATE_CHANGE,
    USER_POSTS_SHOW_STATE_CHANGE, NOTIFICATIONS_STATE_CHANGE, NOTIFICATIONS_LIKES_STATE_CHANGE
} from "../constants"

const initialState = {
    currentUser: null,
    posts: [],
    chats: [],
    postsSh: [],
    following: [],
    notificationDataLikes: []
}

export const user = (state = initialState, action) => {
    switch (action.type) {
        case USER_STATE_CHANGE:
            return {
                ...state,
                currentUser: action.currentUser
            }
        case USER_POSTS_STATE_CHANGE:
            return {
                ...state,
                posts: action.posts
            }
        case USER_POSTS_SHOW_STATE_CHANGE: {
            return {
                ...state,
                postsSh: action.postsSh
            }
        }
        // case NOTIFICATIONS_STATE_CHANGE:
        //     return {
        //         ...state,
        //         notificationData: action.notification
        //     }
        case NOTIFICATIONS_LIKES_STATE_CHANGE:
            return {
                ...state,
                notificationDataLikes: action.notification
            }
        case USER_FOLLOWING_STATE_CHANGE:
            return {
                ...state,
                following: action.following
            }
        case USER_CHATS_STATE_CHANGE: {
            return {
                ...state,
                chats: action.chats
            }
        }
        case CLEAR_DATA:
            return initialState
        default:
            return state;
    }
}