import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';
import { RegisterComponent } from './Pages/register/register.component';
import { LoginComponent } from './Pages/login/login.component';
import { AddNoteComponent } from './Pages/add-note/add-note.component';
import { EditNoteComponent} from './Pages/update-note/update-note.component';

export const routes: Routes = [
  { path: "", redirectTo: "signin", pathMatch: "full" },
  { path: "home", component: HomeComponent },
  { path: "signup", component: RegisterComponent },
  { path: "signin", component: LoginComponent },
  { path: "add-note", component: AddNoteComponent },
  { path: "edit-note/:id", component: EditNoteComponent },
];
