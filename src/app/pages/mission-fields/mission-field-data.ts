import { Injectable } from '@angular/core';

export interface MissionField {
  id: string;
  name: string;
  location: string;
  category: string;
  image: string;
  description: string;
  fieldType: 'Local' | 'International';
  continent: string;
  country: string;
  state: string;
  city: string;
  about: {
    title: string;
    content: string;
    vision: string;
    objectives: string[];
  };
  recentUpdates: {
    id: string;
    image: string;
    title: string;
    description: string;
  }[];
}

interface MissionRecord {
  id: string;
  name: string;
  group: string;
  fieldType: 'Local' | 'International';
  continent: string;
  country: string;
  state: string;
  city: string;
}

@Injectable({
  providedIn: 'root',
})
export class MissionFieldDataService {
  private readonly missionRecords: MissionRecord[] = [
    // MIV Nigeria Missions
    ...['Mele-Muku Field', 'Olanla Field', 'Kupalo Field', 'Laleye Field'].map((name) => ({
      id: this.createId(name),
      name,
      group: 'Oyo State',
      fieldType: 'Local' as const,
      continent: 'Africa',
      country: 'Nigeria',
      state: 'Oyo',
      city: '',
    })),

    ...[
      'Shao Field',
      'Damara Field',
      'Kubure Field',
      'Gbonboru Field',
      'Bonigoro Field',
      'Kobiaro Field',
      'Gbinirun Field',
      'Gbogobiyan Field',
      'Ibudo-Ife Field',
      'Ibudo-Jesu Field',
    ].map((name) => ({
      id: this.createId(name),
      name,
      group: 'Kwara State',
      fieldType: 'Local' as const,
      continent: 'Africa',
      country: 'Nigeria',
      state: 'Kwara',
      city: '',
    })),

    ...['Javie Field', 'Okun-Moba Field'].map((name) => ({
      id: this.createId(name),
      name,
      group: 'Lagos State',
      fieldType: 'Local' as const,
      continent: 'Africa',
      country: 'Nigeria',
      state: 'Lagos',
      city: '',
    })),

    ...['Ogbia Field', 'Oloibiri Field', 'Akepai Field'].map((name) => ({
      id: this.createId(name),
      name,
      group: 'Bayelsa State',
      fieldType: 'Local' as const,
      continent: 'Africa',
      country: 'Nigeria',
      state: 'Bayelsa',
      city: '',
    })),

    {
      id: 'garba-chede-field',
      name: 'Garba Chede Field',
      group: 'Taraba State',
      fieldType: 'Local',
      continent: 'Africa',
      country: 'Nigeria',
      state: 'Taraba',
      city: '',
    },

    {
      id: 'uyo-field',
      name: 'Uyo Field',
      group: 'Uyo State',
      fieldType: 'Local',
      continent: 'Africa',
      country: 'Nigeria',
      state: 'Uyo',
      city: 'Uyo',
    },

    // MIV Global Missions
    ...[
      ['Tanzania', 'Africa'],
      ['Republic of Benin', 'Africa'],
      ['Togo', 'Africa'],
      ['Ghana', 'Africa'],
      ['Côte d’Ivoire', 'Africa'],
      ['Senegal', 'Africa'],
      ['Liberia', 'Africa'],
      ['The Gambia', 'Africa'],
      ['South Africa', 'Africa'],
      ['Morocco', 'Africa'],
      ['Cameroon', 'Africa'],
      ['Brazil', 'South America'],
    ].map(([country, continent]) => ({
      id: this.createId(country),
      name: `MIV ${country} Missions`,
      group: 'MIV Global Missions',
      fieldType: 'International' as const,
      continent,
      country,
      state: '',
      city: '',
    })),

    // MIV Continental Missions
    ...[
      ['North America', 'North America'],
      ['United Kingdom and Europe', 'Europe'],
      ['Middle East', 'Asia'],
      ['Asia', 'Asia'],
      ['Australia', 'Oceania'],
    ].map(([name, continent]) => ({
      id: this.createId(name),
      name: `MIV ${name} Missions`,
      group: 'MIV Continental Missions',
      fieldType: 'International' as const,
      continent,
      country: name,
      state: '',
      city: '',
    })),
  ];

  private createId(value: string): string {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private missionFields: MissionField[] = this.missionRecords.map((record, index) => ({
    ...record,
    location: record.group,
    category: record.fieldType === 'Local' ? 'Nigeria Mission' : 'International Mission',
    image: `/images/home-img${(index % 4) + 1}.jpeg`,
    description: `Support the work of MIV Mission in ${record.name}.`,
    about: {
      title: record.name,
      content: 'Details about this mission field will be provided by MIV Mission.',
      vision: 'To support and advance the work of the mission.',
      objectives: [],
    },
    recentUpdates: [],
  }));

  getMissionFields(): MissionField[] {
    return this.missionFields;
  }

  getMissionField(id: string): MissionField | undefined {
    return this.missionFields.find((field) => field.id === id);
  }
}
