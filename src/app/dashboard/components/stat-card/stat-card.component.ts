import { Component, Input } from '@angular/core';
import { StatCard } from '../../../core/models/dashboard.models';

@Component({
  selector: 'app-stat-card',
  templateUrl: './stat-card.component.html',
  styleUrls: ['./stat-card.component.scss']
})
export class StatCardComponent {
  @Input() stat!: StatCard;
}
