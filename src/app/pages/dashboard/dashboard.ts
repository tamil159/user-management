import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  totalUsers = 25;
  admins = 5;
  activeUsers = 20;

  constructor(private router: Router) {}

  logout() {
    this.router.navigate(['/']);
  }
}