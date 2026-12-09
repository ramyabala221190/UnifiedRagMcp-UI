import { afterNextRender, Component, computed, effect, ElementRef, inject, Injector, linkedSignal, Signal, signal, ViewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormGroup, FormControl, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil, tap, timeout, catchError, EMPTY, mergeMap, of } from 'rxjs';
import { Conversation, ConversationMessage } from '../models/chat';
import { ChatService } from '../services/chat';
import { CommonModule } from '@angular/common';
import { Resize } from '../directives/resize';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-chat-widget',
  imports: [FormsModule, CommonModule, Resize,ReactiveFormsModule,MarkdownComponent],
  templateUrl: './chat-widget.html',
  styleUrl: './chat-widget.scss',
})
export class ChatWidget {

  constructor(){
     effect(() => {
      // Track both signals so any message addition or loading spinner triggers a scroll
      this.msgList();
      this.loading();

      // Wait until Angular finishes rendering the updated DOM
      afterNextRender(() => {
        this.scrollToContainerBottom();
      }, { injector: this.injector });
    });
  }

  private injector = inject(Injector);
  private chatService: ChatService = inject(ChatService);
  private router:Router=inject(Router);
  private activeRoute:ActivatedRoute=inject(ActivatedRoute);
  errorMessage: string = "Error processing the message. Please try again after sometime.";
  userConversation: Signal<Conversation> = toSignal(this.chatService.getActiveUserConversation(), { initialValue: this.chatService.defaultActiveConversation });
  loading = signal(false);
  failed = signal(false);
  @ViewChild('chatContainer')chatContainer!:ElementRef<any>;


  chatForm = new FormGroup({
    messageText: new FormControl("", [Validators.required])
  })

  private destroy$ = new Subject<boolean>();

  ngOnDestroy() {
    this.destroy$.next(true);
    this.destroy$.complete();
  }

  closeChat(){
     this.router.navigate(
      [{ outlets: { [this.activeRoute.outlet]:null } }],
      { relativeTo: this.activeRoute.parent }
    );
  }


  private conversationId = linkedSignal(() => {
    const currentActiveConversation: Conversation = this.userConversation();
    return currentActiveConversation ? currentActiveConversation._id : undefined;
  })


  private messages = computed(() => {
    const currentConversationToOpen: Conversation = this.userConversation();
    console.log(currentConversationToOpen);
    return currentConversationToOpen ? currentConversationToOpen.messages : [];
  })

  msgList = linkedSignal(() => this.messages());



  updateMessageHistory(newMessage: ConversationMessage) {
    this.msgList.update((value: ConversationMessage[]) => {
      let currentMessageList: ConversationMessage[] = value;
      return currentMessageList.concat(newMessage)
    })
  }

  scrollToContainerBottom() {
    const container=this.chatContainer;
    if(!container){
      return;
    }
    container.nativeElement.scrollTo({
      top: container.nativeElement.scrollHeight,
      left: 0,
      behavior: 'smooth'
    })
  }


  prepareNewMessage() {
    const messageText:string|undefined=this.chatForm?.get('messageText')?.value || "";
    if (messageText && messageText.trim().length) {
      this.loading.set(true);
      this.failed.set(false);
      // create a new message from the user
      const newMessage: ConversationMessage = {
        text: messageText.trim(),
        updatedAt: new Date(),
        role: 'user'
      }
      this.updateMessageHistory(newMessage);
      this.sendMessage(messageText,true);

    }
  }

  sendMessage(userMessage:string,newMessage:boolean=false) {
    this.chatService.generateResponse(userMessage, this.conversationId()).pipe(
      takeUntil(this.destroy$),
      tap((
        result: { reply: { answer: string, conversationId: string } }
      ) => {
        this.loading.set(false);
        this.failed.set(false);
        this.chatForm.get('messageText')?.reset();
        this.conversationId.set(result.reply.conversationId);
        console.log(result);
        this.updateMessageHistory({
          text: result.reply.answer,
          updatedAt: new Date(),
          role: "assistant"
        })
        if(newMessage){
          this.chatService.setActiveConversationId(this.conversationId());
          this.chatService.triggerRefreshConversations();
        }
      }),
      timeout(300000),
      catchError((err) => {
        console.log(err);
        this.loading.set(false);
        this.failed.set(true);
        return EMPTY;
      })
    ).subscribe();
  }
}
