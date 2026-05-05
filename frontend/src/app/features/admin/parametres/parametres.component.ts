import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { User, Agence } from '../../../models/user.model';

@Component({
  selector: 'app-parametres',
  standalone: true,
  imports: [NgFor],
  templateUrl: './parametres.component.html'
})
export class ParametresComponent implements OnInit {
  users: User[] = [];
  agences: Agence[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.get<User[]>('admin/users').subscribe(d => this.users = d);
    this.api.get<Agence[]>('admin/agences').subscribe(d => this.agences = d);
  }
}
