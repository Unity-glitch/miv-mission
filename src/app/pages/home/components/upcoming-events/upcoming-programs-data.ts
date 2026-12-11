import { Injectable } from '@angular/core';

export interface UpcomingProgram {
  id: string;
  slug: string;
  category: string;
  title: string;
  description: string;
  date: string;
  location: string;
  icon: 'globe' | 'prayer' | 'mission';
  fullDescription: string;
}

@Injectable({
  providedIn: 'root',
})
export class UpcomingProgramsDataService {
  private programs: UpcomingProgram[] = [
    {
      id: '1',
      slug: 'community-gospel-outreach',
      category: 'EVANGELISM',
      title: 'Community Gospel Outreach',
      description:
        'Taking the message of Christ beyond church walls and sharing His love with communities.',
      date: 'Saturday, 16 January 2027',
      location: 'Ibadan, Oyo State, Nigeria',
      icon: 'globe',
      fullDescription:
        'Community Gospel Outreach is a special evangelism program focused on reaching individuals and families with the message of Jesus Christ. Through community visitation, open-air evangelism, prayer and personal engagement, we aim to share the love of God with people who need to hear the Gospel.\n\nThe program will bring together missionaries, volunteers and members of the community to spread the message of hope, faith and salvation. Participants will have the opportunity to engage in evangelism, encourage new believers and make a positive impact in the community.',
    },
    {
      id: '2',
      slug: 'united-in-prayer',
      category: 'PRAYER & WORSHIP',
      title: 'United in Prayer',
      description: 'A time of prayer, worship and spiritual encouragement as we seek God together.',
      date: 'Friday, 12 February 2027',
      location: 'MIV Mission Centre, Ibadan, Nigeria',
      icon: 'prayer',
      fullDescription:
        'United in Prayer is a gathering dedicated to seeking the face of God through heartfelt prayer, worship and the study of His Word. It provides an opportunity for believers to come together in unity, strengthen their faith and intercede for families, communities, missionaries and nations.\n\nThrough worship sessions, corporate prayers and spiritual encouragement, participants will be challenged to grow deeper in their relationship with God and remain committed to the work of His Kingdom.',
    },
    {
      id: '3',
      slug: 'missions-community-impact',
      category: 'MISSIONS',
      title: 'Missions & Community Impact',
      description:
        'Coming together to support mission work and make a lasting difference in communities.',
      date: 'Saturday, 20 March 2027',
      location: 'Oyo State, Nigeria',
      icon: 'mission',
      fullDescription:
        'Missions & Community Impact is a program designed to encourage practical involvement in mission work and community development. It focuses on supporting missionaries, strengthening mission activities and responding to the needs of communities through meaningful acts of service.\n\nThe program will bring together individuals who share a passion for reaching people, supporting mission fields and advancing the Gospel. Through collective contributions, outreach activities and community engagement, we hope to create lasting positive change.',
    },
  ];

  getPrograms(): UpcomingProgram[] {
    return this.programs;
  }

  getProgramBySlug(slug: string): UpcomingProgram | undefined {
    return this.programs.find((program) => program.slug === slug);
  }
}
