import { Component, inject, Input, linkedSignal, Signal } from '@angular/core';
import { ChatService } from '../services/chat';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navigation',
  imports: [CommonModule, RouterLink],
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
})
export class Navigation {

  private chatService: ChatService = inject(ChatService);

 
}
