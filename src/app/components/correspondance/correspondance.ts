import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CorrespondanceService } from 'src/app/services/correspondance-service';
import { SharedModule } from 'src/app/theme/shared/shared.module';

@Component({
  selector: 'app-correspondance',
  imports: [CommonModule, SharedModule],
  templateUrl: './correspondance.html',
  styleUrl: './correspondance.scss'
})
export class Correspondance implements OnInit {
  correspondances: any;
  constructor(private correspondanceService: CorrespondanceService) {}

    ngOnInit(): void {
        this.getCorresspondances();
    }


    private getCorresspondances(){
          this.correspondanceService.getCorrespondances().subscribe({
            next: (data) => this.correspondances = data,
            error: (err) => console.error('Erreur lors du chargement des transactions', err)
          });
    }

    

    tables = [
    {
      src: 'assets/images/user/avatar-1.jpg',
      title: 'Isabella Christensen',
      text: 'Requested account activation',
      time: '11 MAY 12:56',
      color: 'text-c-green'
    },
    {
      src: 'assets/images/user/avatar-2.jpg',
      title: 'Ida Jorgensen',
      text: 'Pending document verification',
      time: '11 MAY 10:35',
      color: 'text-c-red'
    },
    {
      src: 'assets/images/user/avatar-3.jpg',
      title: 'Mathilda Andersen',
      text: 'Completed profile setup',
      time: '9 MAY 17:38',
      color: 'text-c-green'
    },
    {
      src: 'assets/images/user/avatar-1.jpg',
      title: 'Karla Soreness',
      text: 'Requires additional information',
      time: '19 MAY 12:56',
      color: 'text-c-red'
    },
    {
      src: 'assets/images/user/avatar-2.jpg',
      title: 'Albert Andersen',
      text: 'Approved and verified account',
      time: '21 July 12:56',
      color: 'text-c-green'
    }
  ];

}
