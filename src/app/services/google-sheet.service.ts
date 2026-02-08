import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GoogleSheetService {
  private readonly apiUrl =
    'https://script.google.com/macros/s/AKfycbxCNayUJsW51-Hr_X2JwVMHe8tvcolMIuBWyH2Rolh_IVliH9-cTkTEPYyboR_T8j__/exec';

  async getFlatsData(): Promise<any> {
    try {
      const response = await fetch(this.apiUrl);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching data from Google Sheets:', error);
      throw error;
    }
  }
}
