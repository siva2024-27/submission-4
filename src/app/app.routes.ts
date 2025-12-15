import { Routes } from '@angular/router';
import { Card } from './card/card';
import { Home } from './pages/home/home';
import { Singleview } from './singleview/singleview';

export const routes: Routes = [
    {path:'home',component:Card},
   {path:'singleview-list/:titleid',component:Singleview},
 
];
