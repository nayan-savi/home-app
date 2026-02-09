import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GoogleSheetService {
  private apiUrl =
    'https://script.google.com/macros/s/AKfycbzx2MCO00h7nUFgSVoI_90liw6F7v-mgRBUcNQw75F-nOxrcKzy-U8xKPyk-igiwmKNNw/exec';

  constructor(private http: HttpClient) {}

  public async getFlatsData(): Promise<any[]> {
    const response = await fetch(`${this.apiUrl}`, {
      method: 'GET',
      mode: 'cors',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    const data = await response.json();

    return data;
  }

  // getFlatsData(): any {
  //   this.http.get(this.apiUrl).subscribe({
  //     next: (res) => {
  //       return res;
  //     },
  //     error: (err) => console.error(err),
  //   });
  // }
}
