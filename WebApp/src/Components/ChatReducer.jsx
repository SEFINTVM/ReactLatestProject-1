export const initialvalue={
    users:[],
    messages:[],
    typing:""
}
let msg="";

 export function Chatreducer(state,action){
        
    switch(action.type){
        case "USERJOIN":
            return {...state,users:[...state.users,action.user]}
        case "MESSAGE":
            if(state.users.length!==0){
                msg="Sefin" +": "+ action.payload;
                return {...state,messages:[...state.messages,msg]}
            }else{
                return state;
            }
        case "USERTYPING":
            if(state.users.length!==0){
                msg="Sefin" +": "+ action.payload;
                return {...state,typing:msg}
            }else{
                return state;
            }
        case "DELETEUSER":
            return {...state,users:state.users.filter(user=> user.id!==action.id)}
    }
 }