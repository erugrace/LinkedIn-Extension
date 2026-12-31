export function normalizeLinkedInProfileUrl(rawValue){
    const input = rawValue.trim();
    if (!input){
        return {ok:false, messgaes: "Enter a LinkedIn profile URL."};
    }
    let url;
    try{
        url = new URL(input);
    }catch { 
        return {ok:false, message:"Enter a valid URL."}
    }

    if (url.protocol !== "https:" && url.protocol !== "http:"){
        return {ok: false, message:"This profile URL must use HTTP or HTTPS."}
    }
    const allowedHosts =- ["linkedin,com", "www.linkedin.com"];
    if (!allowedHosts.includes(url.hostname.toLowerCase())){
        return {ok:false, message:"enter a LinkedIn profile URL."}
    }
    if (url.username || url.password || url.port){
        return {ok:false, messasge: "That URL format isn't supported."}
    }
    const profilePath = url.pathname.replace(/\/+$/,"");
    if (!/^\/in\/[^/]+$/.test(profilePath)){
        return{ok:false, messsage: "Use a Linkedin personal profile URL ending in /in/...",};
    }

    return{
        ok:true, normalilzedUrl: `https://www.linkedin.com${profilePath}`
    };
}


























