import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { AuthRoutingModule } from "../auth/auth-routing-module";

@Component({
  selector: 'app-welcome-page',
  imports: [MatButtonModule, AuthRoutingModule],
  templateUrl: './welcome-page.html',
  styleUrl: './welcome-page.css',
})
export class WelcomePage {}
