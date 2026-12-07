import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Chat } from './chat/chat';

export const routes: Routes = [
    {
        path: 'home',
        component: Home,
        children: [
            {
                path: "chat",
                outlet: "chatbox",
                component: Chat
            },
            {
                path:"chat/:id",
                outlet: "chatbox",
                component:Chat
            }
        ]
    },

    {
        path: "",
        pathMatch: "full",
        redirectTo: "home"
    }
];
