import { Component, OnInit } from '@angular/core';
import { GoogleSheetService } from '../services/google-sheet.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-homepage',
  imports: [CommonModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.scss',
})
export class Homepage implements OnInit {
  public flatsData: any;

  constructor(private googleSheetService: GoogleSheetService) {}

  ngOnInit() {
    try {
      this.googleSheetService.getFlatsData().then((data) => {
        this.flatsData = data.flatNumber;
      });
    } catch (error) {
      console.error('Error loading flats data:', error);
    }
  }
}
