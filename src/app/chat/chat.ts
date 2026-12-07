import { Component, inject, linkedSignal, Signal, WritableSignal } from '@angular/core';
import { Conversation } from '../models/chat';
import { ChatService } from '../services/chat';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap, tap } from 'rxjs';
import { ChatWidget } from '../chat-widget/chat-widget';
import { ChatConversations } from '../chat-conversations/chat-conversations';


@Component({
  selector: 'app-chat',
  imports: [ChatWidget, ChatConversations],
  templateUrl: './chat.html',
  styleUrls: ['./chat.scss']
})
export class Chat {

  constructor() { }

  private chatService: ChatService = inject(ChatService);
  activeConversationChanged = toSignal(this.chatService.getActiveUserConversation(), { initialValue: this.chatService.defaultActiveConversation })
  private chatDetails: Signal<Conversation[]> = toSignal(
    this.chatService.checkIfRefreshConversationTriggered().pipe((switchMap((value: boolean) => {
      console.log("refreshing", value);
      return this.chatService.fetchAllConversations().pipe(
        map((result) => {
          const chatDetails = JSON.parse(JSON.stringify(result.chat_details));
          const currentConversationId: string | undefined = this.chatService.getActiveConversationId();
          if (currentConversationId == undefined) {
            return chatDetails.map((x: Partial<Conversation>) => {
              return {
                ...x,
                ...{ active: false }
              }
            })
          }
          const updatedConversationList= this.handleUpdateActiveConversation(chatDetails, currentConversationId);
          const activeConversation= updatedConversationList.find(x=>x._id == currentConversationId);
          if(activeConversation){
          this.chatService.setActiveUserConversation(activeConversation);
          }
          return updatedConversationList;
        }),
        tap((final)=>{
          console.log(final);
        })
      )
    }))), { initialValue: [] });

  updatedChatDetails: WritableSignal<Conversation[]> = linkedSignal(() => this.chatDetails());

  ngOnInit() {
    this.chatService.getActiveUserConversation().subscribe((result) => {
      if (result._id !== undefined) {
        this.updateActiveConversation(result._id);
      }
    })
  }

  resetActiveConversations(){
     this.updatedChatDetails.update((value:Conversation[])=>{
      return value.map((x=>{
        return {
          ...x,
          ...{active:false}
        }
      }))
     })
  }

  handleUpdateActiveConversation(conversation: Conversation[], conversationId: string) {
    return conversation.map((detail) => {
      return conversationId == detail._id ? { ...detail, ...{ active: true } } : { ...detail, ...{ active: false } }
    })
  }

  updateActiveConversation(conversationId: string) {
    this.updatedChatDetails.update((value: Conversation[]) => this.handleUpdateActiveConversation(value, conversationId))
  }

}