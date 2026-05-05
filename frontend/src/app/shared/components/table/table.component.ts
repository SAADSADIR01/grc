import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor, NgIf, NgClass, NgSwitch, NgSwitchCase, NgSwitchDefault, DatePipe } from '@angular/common';

export interface TableColumn {
  key: string;
  label: string;
  type?: 'text' | 'badge' | 'date' | 'actions';
}

export interface TableAction {
  label: string;
  icon: string;
  class?: string;
  condition?: (row: Record<string, unknown>) => boolean;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, NgSwitch, NgSwitchCase, NgSwitchDefault, DatePipe],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: Record<string, unknown>[] = [];
  @Input() actions: TableAction[] = [];
  @Input() loading = false;
  @Input() emptyMessage = 'Aucune donnée disponible';
  @Output() actionClick = new EventEmitter<{ action: string; row: Record<string, unknown> }>();

  getCellValue(row: Record<string, unknown>, key: string): unknown {
    return key.split('.').reduce<unknown>((obj, k) =>
      obj && typeof obj === 'object' ? (obj as Record<string, unknown>)[k] : undefined, row);
  }

  onAction(label: string, row: Record<string, unknown>): void {
    this.actionClick.emit({ action: label, row });
  }

  isVisible(action: TableAction, row: Record<string, unknown>): boolean {
    return action.condition ? action.condition(row) : true;
  }

  isActionVisible(action: TableAction, row: Record<string, unknown>): boolean {
    return this.isVisible(action, row);
  }

  badgeClass(value: unknown): string {
    const v = String(value ?? '').toLowerCase();
    if (v === 'valide')   return 'badge-success';
    if (v === 'expire')   return 'badge-warning';
    if (v === 'annule')   return 'badge-danger';
    if (v === 'en_cours') return 'badge-info';
    return 'badge-default';
  }

  getBadgeClass(value: unknown): string {
    return this.badgeClass(value);
  }
}
