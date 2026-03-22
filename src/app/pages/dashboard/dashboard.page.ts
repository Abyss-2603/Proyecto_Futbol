import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { MatchesService } from '../../../services/matches.service';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class DashboardPage implements OnInit {
  matches: any[] = [];

  private router = inject(Router);
  private matchesService = inject(MatchesService);

  ngOnInit() {
    this.matchesService.getMatches().subscribe({
      next: (data) => {
        this.matches = data;
      },
      error: (err) => {
        console.error('Error al conectar con /api/matches:', err);
      }
    });
  }

  goToDetails(id: string) {
    this.router.navigate(['/match-detail', id]);
  }
}