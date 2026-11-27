import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MissionFieldDataService } from '../mission-fields/mission-field-data';
import { StripeService } from './stripe';

type DonationFrequency = 'one-off' | 'weekly' | 'monthly' | 'annually';
type DonationCurrency = 'NGN' | 'USD' | 'GBP' | 'EUR';

@Component({
  selector: 'app-donate',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink,],
  templateUrl: './donate.html',
  styleUrl: './donate.css',
})
export class Donate implements OnInit {
  private missionFieldService = inject(MissionFieldDataService);
  private stripeService = inject(StripeService);
  private route = inject(ActivatedRoute);

  currentStep = 1;
  totalSteps = 4;

  selectedFrequency: DonationFrequency = 'one-off';
  selectedCurrency: DonationCurrency = 'NGN';
  selectedAmount: number | null = 5000;

  isProcessing = false;
  paymentMessage = '';
  paymentStatus: 'success' | 'error' | 'cancelled' | '' = '';

  missionFields = this.missionFieldService.getMissionFields();

  missionSearch = new FormControl('');

  currencyOptions: { code: DonationCurrency; label: string }[] = [
    { code: 'NGN', label: 'Nigerian Naira (NGN)' },
    { code: 'USD', label: 'US Dollar (USD)' },
    { code: 'GBP', label: 'British Pound (GBP)' },
    { code: 'EUR', label: 'Euro (EUR)' },
  ];

  private currencySettings: Record<
    DonationCurrency,
    { locale: string; minimum: number; amounts: number[] }
  > = {
    NGN: { locale: 'en-NG', minimum: 100, amounts: [1000, 5000, 10000, 25000] },
    USD: { locale: 'en-US', minimum: 1, amounts: [5, 10, 25, 50] },
    GBP: { locale: 'en-GB', minimum: 1, amounts: [5, 10, 25, 50] },
    EUR: { locale: 'en-IE', minimum: 1, amounts: [5, 10, 25, 50] },
  };

  donationForm = new FormGroup({
    missionFieldId: new FormControl('', Validators.required),
    donorName: new FormControl('', Validators.required),
    donorEmail: new FormControl('', [Validators.required, Validators.email]),
    donorPhone: new FormControl(''),
  });

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const missionFieldId = params.get('missionField');

      if (missionFieldId && this.missionFields.some((field) => field.id === missionFieldId)) {
        this.donationForm.controls.missionFieldId.setValue(missionFieldId);
      }
    });
  }

  get filteredMissionFields() {
    const search = (this.missionSearch.value || '').trim().toLowerCase();

    if (!search) {
      return this.missionFields;
    }

    return this.missionFields.filter((field) =>
      `${field.name} ${field.location}`.toLowerCase().includes(search),
    );
  }

  get selectedMissionField() {
    return this.missionFields.find(
      (field) => field.id === this.donationForm.controls.missionFieldId.value,
    );
  }

  get amounts(): number[] {
    return this.currencySettings[this.selectedCurrency].amounts;
  }

  get minimumAmount(): number {
    return this.currencySettings[this.selectedCurrency].minimum;
  }

  get currencySymbol(): string {
    return (
      new Intl.NumberFormat(this.currencySettings[this.selectedCurrency].locale, {
        style: 'currency',
        currency: this.selectedCurrency,
        currencyDisplay: 'narrowSymbol',
      })
        .formatToParts(0)
        .find((part) => part.type === 'currency')?.value || this.selectedCurrency
    );
  }

  get formattedAmount(): string {
    return this.formatCurrency(this.selectedAmount || 0);
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat(this.currencySettings[this.selectedCurrency].locale, {
      style: 'currency',
      currency: this.selectedCurrency,
      maximumFractionDigits: 2,
    }).format(amount);
  }

  selectMission(fieldId: string): void {
    this.donationForm.controls.missionFieldId.setValue(fieldId);
    this.donationForm.controls.missionFieldId.markAsTouched();
  }

  selectCurrency(currency: DonationCurrency): void {
    this.selectedCurrency = currency;
    this.selectedAmount = this.amounts[1];
    this.paymentMessage = '';
    this.paymentStatus = '';
  }

  selectAmount(amount: number): void {
    this.selectedAmount = amount;
  }

  selectFrequency(frequency: DonationFrequency): void {
    this.selectedFrequency = frequency;
  }

  nextStep(): void {
    this.paymentMessage = '';
    this.paymentStatus = '';

    if (this.currentStep === 1) {
      const control = this.donationForm.controls.missionFieldId;
      control.markAsTouched();

      if (control.invalid) {
        return;
      }
    }

    if (this.currentStep === 2) {
      if (!this.selectedAmount || this.selectedAmount < this.minimumAmount) {
        this.paymentStatus = 'error';
        this.paymentMessage = `Please select an amount of at least ${this.formatCurrency(this.minimumAmount)}.`;
        return;
      }
    }

    if (this.currentStep === 3) {
      this.donationForm.controls.donorName.markAsTouched();
      this.donationForm.controls.donorEmail.markAsTouched();

      if (
        this.donationForm.controls.donorName.invalid ||
        this.donationForm.controls.donorEmail.invalid
      ) {
        return;
      }
    }

    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  goToStep(step: number): void {
    if (step < this.currentStep) {
      this.currentStep = step;
    }
  }

  startStripeCheckout(): void {
    this.paymentMessage = '';
    this.paymentStatus = '';

    if (
      this.donationForm.invalid ||
      !this.selectedMissionField ||
      !this.selectedAmount ||
      this.selectedAmount < this.minimumAmount
    ) {
      this.donationForm.markAllAsTouched();
      this.paymentStatus = 'error';
      this.paymentMessage = 'Please review your donation details.';
      return;
    }

    this.isProcessing = true;

    const donor = this.donationForm.getRawValue();

    this.stripeService
      .createCheckout({
        missionFieldId: this.selectedMissionField.id,
        missionFieldName: this.selectedMissionField.name,
        amount: this.selectedAmount,
        currency: this.selectedCurrency,
        frequency: this.selectedFrequency,
        donorName: donor.donorName || '',
        donorEmail: donor.donorEmail || '',
        donorPhone: donor.donorPhone || '',
      })
      .subscribe({
        next: (response: any) => {
          this.isProcessing = false;

          if (response.checkoutUrl) {
            window.location.href = response.checkoutUrl;
            return;
          }

          this.paymentStatus = 'error';
          this.paymentMessage = 'Checkout URL was not returned by the server.';
        },
        error: (error: any) => {
          this.isProcessing = false;
          this.paymentStatus = 'error';
          this.paymentMessage =
            error?.error?.message || 'Unable to start checkout. Please try again.';
        },
      });
  }
}
