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
  public flatsData = [];

  constructor(private googleSheetService: GoogleSheetService) {}

  ngOnInit() {
    this.googleSheetService.getFlatsData().then((data: any) => {
      this.flatsData = data.flatNumber;
      console.log(this.flatsData);
    });
  }
}
