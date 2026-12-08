import { Component, Input, OnChanges } from '@angular/core';
import { MissionField } from '../../../mission-field-data';

@Component({
  selector: 'app-mission-field-gallery',
  templateUrl: './mission-field-gallery.html',
  styleUrl: './mission-field-gallery.css',
})
export class MissionFieldGallery implements OnChanges {
  @Input({ required: true }) field!: MissionField;

  selectedImage = '';

  ngOnChanges(): void {
    this.selectedImage = this.field?.images?.[0] ?? '';
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }
}
