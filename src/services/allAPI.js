import { commonAPI } from "./commonAPI"
import { serverUrl } from "./serverUrl"

// register - post
export const registerApi = async(reqBody)=>{
    return await commonAPI("POST",`${serverUrl}/register`,reqBody)
}
// login - post
export const loginApi = async(reqBody)=>{
    return await commonAPI("POST",`${serverUrl}/login`,reqBody)
}
// GoogleLogin - post
export const GoogleLoginApi = async (reqBody) => {
    return await commonAPI("POST", `${serverUrl}/google-login`, reqBody)
}
// fetch user profile - get
export const fetchUserProfileApi = async (token) => {
    return await commonAPI("GET", `${serverUrl}/fetch-user-profile`, null, token)
}
// update user profile - put
export const updateUserProfileApi = async (reqBody, token) => {
    return await commonAPI("PUT", `${serverUrl}/user-profile`, reqBody, token)
}
// search songs from Spotify API
export const searchSpotifySongsApi = async (query) => {
  try {
    const result = await commonAPI("GET",`${serverUrl}/spotify/search?query=${encodeURIComponent(query)}`,"");
    return result;
  } catch (err) {
    console.error("Error fetching Spotify songs:", err);
  }
};