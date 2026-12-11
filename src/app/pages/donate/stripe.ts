import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type DonationFrequency = 'one-off' | 'weekly' | 'monthly' | 'annually';

interface DonationDetails {
  amount: number;
  currency: 'NGN' | 'USD' | 'GBP' | 'EUR';
  frequency: DonationFrequency;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
}

export type StripeDonationRequest = DonationDetails &
  (
    | {
        donationType: 'mission-field';
        missionFieldId: string;
        missionFieldName: string;
      }
    | {
        donationType: 'program';
        programId: string;
        programName: string;
      }
  );

export interface StripeCheckoutResponse {
  checkoutUrl: string;
  reference?: string;
}

@Injectable({
  providedIn: 'root',
})
export class StripeService {
  private http = inject(HttpClient);

  createCheckout(donation: StripeDonationRequest): Observable<StripeCheckoutResponse> {
    return this.http.post<StripeCheckoutResponse>('/api/donations/checkout', donation);
  }
}
