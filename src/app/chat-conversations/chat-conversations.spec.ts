import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatConversations } from './chat-conversations';

describe('ChatConversations', () => {
  let component: ChatConversations;
  let fixture: ComponentFixture<ChatConversations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatConversations],
    }).compileComponents();

    fixture = TestBed.createComponent(ChatConversations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
