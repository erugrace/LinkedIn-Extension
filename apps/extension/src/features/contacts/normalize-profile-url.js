export function normalizeLinkedInProfileUrl(rawValue){
    const input = rawValue.trim();
    if (!input){
        return { ok:false, message: "Enter a LinkedIn profile URL."};
    }
    let url;
    try{
        url = new URL(input);
    }catch { 
        return {ok:false, message:"Enter a valid URL."};
    }

    if (url.protocol !== "https:" && url.protocol !== "http:"){
        return {ok: false, message:"This profile URL must use HTTP or HTTPS."}
    }
    const allowedHosts = ["linkedin.com", "www.linkedin.com"];
    if (!allowedHosts.includes(url.hostname.toLowerCase())){
        return {ok:false, message:"Enter a LinkedIn profile URL."};
    }
    if (url.username || url.password || url.port){
        return {ok:false, message: "That URL format isn't supported."};
    }
   const profileMatch = url.pathname.match(/^\/in\/([^/]+)(?:\/.*)?$/i);

   if (!profileMatch){
    return{ok:false, message: "Use a LinkedIn Personal profile URL starting with /in/..."}
   }

   const profileSlug = profileMatch[1]

    return{
        ok:true, normalizedUrl: `https://www.linkedin.com${profileSlug}`
    };
}


























