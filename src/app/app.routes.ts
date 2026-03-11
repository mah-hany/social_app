import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { Home } from './features/home/home';
import { Profile } from './features/profile/profile';
import { Feedpage } from './features/homepages/feedpage/feedpage';
import { Myposts } from './features/homepages/myposts/myposts';
import { ChangePassword } from './features/change-password/change-password';
import { Notifications } from './features/notifications/notifications';

export const routes: Routes = [
    {path:'' , redirectTo:'login' , pathMatch:'full'},
    {path:'login' , component :Login},
    {path:'register' , component :Register},
    {path:'home' , component :Home ,children:[ 
        {path:'' , redirectTo:'Feedpage' , pathMatch:'full'},
        {path:'feed' , component :Feedpage ,title:'Feed'},
        {path:'myposts' , component :Myposts ,title:'My Posts'},
    ]},
    {path:'profile' , component :Profile ,title:'Profile'},
    {path:'notifications' , component :Notifications ,title:'Notifications'},
    {path:'change-password' , component :ChangePassword ,title:'Change Password'},
    {path:'**' , redirectTo:'login' , pathMatch:'full'},
];