
export interface ConversationMessage{
    role:string,
    text:string,
    updatedAt:Date
}

export interface Conversation{
    messages:ConversationMessage[],
    title:string,
    _id:string|undefined,
    active:boolean

}