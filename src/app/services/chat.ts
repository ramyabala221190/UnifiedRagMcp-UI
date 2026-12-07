import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { BehaviorSubject, Observable, of, Subject } from 'rxjs';
import { Conversation } from '../models/chat';

@Injectable({providedIn:'root'})
export class ChatService {

    constructor(private http:HttpClient){}
    defaultActiveConversation= {messages:[],active:false,title:"New chat",_id:undefined};
    private userConversations$=new BehaviorSubject<Conversation>(this.defaultActiveConversation);
    private refreshConversations$= new BehaviorSubject<boolean>(false);
    private activeConversationId:string|undefined=undefined;

    setActiveConversationId(id:string|undefined){
        this.activeConversationId=id;
    }

    getActiveConversationId(){
        return this.activeConversationId;
    }

    setActiveUserConversation(conversation:Conversation){
       this.userConversations$.next(conversation);
    }

    getActiveUserConversation(){
        return this.userConversations$.asObservable();
    }

    triggerRefreshConversations(){
        this.refreshConversations$.next(true);
    }

    checkIfRefreshConversationTriggered(){
        return this.refreshConversations$.asObservable();
    }


    generateResponse(message:string,conversationId:string|undefined):Observable<{reply:{answer:string,conversationId:string}}>{
        return this.http.post<{reply:{answer:string,conversationId:string}}>(`${environment.serverUrl}/chat`,{message:message,conversation_id:conversationId});
    }

    fetchAllConversations():Observable<{chat_details:Conversation[]}>{
        return this.http.get<{chat_details:Conversation[]}>(`${environment.serverUrl}/details`);
    }
}
