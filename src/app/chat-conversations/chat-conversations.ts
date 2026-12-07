import { Component, computed, EventEmitter, inject, Input, Output, Signal } from '@angular/core';
import { Conversation } from '../models/chat';
import { ChatService } from '../services/chat';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-chat-conversations',
  imports: [CommonModule],
  templateUrl: './chat-conversations.html',
  styleUrl: './chat-conversations.scss',
})
export class ChatConversations {

  constructor(){}

  @Input('updatedChatDetails') updatedChatDetails!: Signal<Conversation[]>;
  @Output('activeReset')activeReset=new EventEmitter<boolean>();
  private chatService: ChatService = inject(ChatService);
  activeConversation = toSignal(this.chatService.getActiveUserConversation(), { initialValue: this.chatService.defaultActiveConversation })

  newConversation=computed(()=>{
    return this.activeConversation()._id == undefined;
  })

  openConversation(index: number) {
    const conversation: Conversation | undefined = this.updatedChatDetails().at(index);
    if (conversation) {
      this.chatService.setActiveUserConversation(conversation);
    };
  }

  startNewChat(){
    this.chatService.setActiveUserConversation(this.chatService.defaultActiveConversation);
    this.activeReset.emit(true);
  }

   refresh() {
    this.chatService.triggerRefreshConversations();
  }

}
