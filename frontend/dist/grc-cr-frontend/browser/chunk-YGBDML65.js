import {
  DatePipe,
  NgClass,
  NgForOf,
  NgIf,
  NgSwitch,
  NgSwitchCase,
  NgSwitchDefault
} from "./chunk-WFG5M7Y3.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-EZB3N4GC.js";

// src/app/shared/components/table/table.component.ts
function TableComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275element(1, "div", 5);
    \u0275\u0275elementEnd();
  }
}
function TableComponent_th_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(col_r1.label);
  }
}
function TableComponent_th_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1, "Actions");
    \u0275\u0275elementEnd();
  }
}
function TableComponent_tr_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 6);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("colspan", ctx_r1.columns.length + (ctx_r1.actions.length ? 1 : 0));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.emptyMessage, " ");
  }
}
function TableComponent_tr_9_td_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r3 = \u0275\u0275nextContext().$implicit;
    const row_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.getBadgeClass(ctx_r1.getCellValue(row_r4, col_r3.key)));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.getCellValue(row_r4, col_r3.key), " ");
  }
}
function TableComponent_tr_9_td_1_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r3 = \u0275\u0275nextContext().$implicit;
    const row_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, ctx_r1.getCellValue(row_r4, col_r3.key), "dd/MM/yyyy"), " ");
  }
}
function TableComponent_tr_9_td_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r3 = \u0275\u0275nextContext().$implicit;
    const row_r4 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.getCellValue(row_r4, col_r3.key));
  }
}
function TableComponent_tr_9_td_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275elementContainerStart(1, 8);
    \u0275\u0275template(2, TableComponent_tr_9_td_1_span_2_Template, 2, 2, "span", 9)(3, TableComponent_tr_9_td_1_span_3_Template, 3, 4, "span", 10)(4, TableComponent_tr_9_td_1_span_4_Template, 2, 1, "span", 11);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitch", col_r3.type);
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "badge");
    \u0275\u0275advance();
    \u0275\u0275property("ngSwitchCase", "date");
  }
}
function TableComponent_tr_9_td_2_ng_container_1_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 15);
    \u0275\u0275listener("click", function TableComponent_tr_9_td_2_ng_container_1_button_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const action_r6 = \u0275\u0275nextContext().$implicit;
      const row_r4 = \u0275\u0275nextContext(2).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onAction(action_r6.label, row_r4));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const action_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("ngClass", action_r6.class || "btn-primary")("title", action_r6.label);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", action_r6.icon, " ");
  }
}
function TableComponent_tr_9_td_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, TableComponent_tr_9_td_2_ng_container_1_button_1_Template, 2, 3, "button", 14);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const action_r6 = ctx.$implicit;
    const row_r4 = \u0275\u0275nextContext(2).$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.isActionVisible(action_r6, row_r4));
  }
}
function TableComponent_tr_9_td_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 13);
    \u0275\u0275template(1, TableComponent_tr_9_td_2_ng_container_1_Template, 2, 1, "ng-container", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.actions);
  }
}
function TableComponent_tr_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275template(1, TableComponent_tr_9_td_1_Template, 5, 3, "td", 2)(2, TableComponent_tr_9_td_2_Template, 2, 1, "td", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.columns);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.actions.length > 0);
  }
}
var TableComponent = class _TableComponent {
  columns = [];
  data = [];
  actions = [];
  loading = false;
  emptyMessage = "Aucune donn\xE9e disponible";
  actionClick = new EventEmitter();
  getCellValue(row, key) {
    return key.split(".").reduce((obj, k) => obj && typeof obj === "object" ? obj[k] : void 0, row);
  }
  onAction(label, row) {
    this.actionClick.emit({ action: label, row });
  }
  isVisible(action, row) {
    return action.condition ? action.condition(row) : true;
  }
  isActionVisible(action, row) {
    return this.isVisible(action, row);
  }
  badgeClass(value) {
    const v = String(value ?? "").toLowerCase();
    if (v === "valide")
      return "badge-success";
    if (v === "expire")
      return "badge-warning";
    if (v === "annule")
      return "badge-danger";
    if (v === "en_cours")
      return "badge-info";
    return "badge-default";
  }
  getBadgeClass(value) {
    return this.badgeClass(value);
  }
  static \u0275fac = function TableComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TableComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TableComponent, selectors: [["app-table"]], inputs: { columns: "columns", data: "data", actions: "actions", loading: "loading", emptyMessage: "emptyMessage" }, outputs: { actionClick: "actionClick" }, decls: 10, vars: 5, consts: [[1, "table-wrapper"], ["class", "loading-overlay", 4, "ngIf"], [4, "ngFor", "ngForOf"], [4, "ngIf"], [1, "loading-overlay"], [1, "spinner"], [1, "empty-cell"], ["class", "actions-cell", 4, "ngIf"], [3, "ngSwitch"], ["class", "badge", 3, "ngClass", 4, "ngSwitchCase"], [4, "ngSwitchCase"], [4, "ngSwitchDefault"], [1, "badge", 3, "ngClass"], [1, "actions-cell"], ["class", "action-btn", 3, "ngClass", "title", "click", 4, "ngIf"], [1, "action-btn", 3, "click", "ngClass", "title"]], template: function TableComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275template(1, TableComponent_div_1_Template, 2, 0, "div", 1);
      \u0275\u0275elementStart(2, "table")(3, "thead")(4, "tr");
      \u0275\u0275template(5, TableComponent_th_5_Template, 2, 1, "th", 2)(6, TableComponent_th_6_Template, 2, 0, "th", 3);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "tbody");
      \u0275\u0275template(8, TableComponent_tr_8_Template, 3, 2, "tr", 3)(9, TableComponent_tr_9_Template, 3, 2, "tr", 2);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.loading);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.columns);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.actions.length > 0);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.loading && ctx.data.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.data);
    }
  }, dependencies: [NgForOf, NgIf, NgClass, NgSwitch, NgSwitchCase, NgSwitchDefault, DatePipe], styles: ["\n.table-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  overflow-x: auto;\n  border-radius: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: rgba(22, 33, 62, 0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 10;\n}\n.spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: 3px solid rgba(255, 255, 255, 0.2);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\ntable[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.9rem;\n}\nth[_ngcontent-%COMP%] {\n  background: var(--primary);\n  color: rgba(255, 255, 255, 0.7);\n  font-weight: 600;\n  text-transform: uppercase;\n  font-size: 0.75rem;\n  letter-spacing: 0.05em;\n  padding: 12px 16px;\n  text-align: left;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\ntd[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  color: var(--text);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.05);\n  background: var(--card);\n}\ntr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.03);\n}\n.empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  color: rgba(255, 255, 255, 0.4);\n  padding: 32px;\n}\n.badge[_ngcontent-%COMP%] {\n  padding: 3px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.badge.badge-success[_ngcontent-%COMP%] {\n  background: rgba(39, 174, 96, 0.2);\n  color: #2ecc71;\n}\n.badge.badge-warning[_ngcontent-%COMP%] {\n  background: rgba(243, 156, 18, 0.2);\n  color: #f39c12;\n}\n.badge.badge-danger[_ngcontent-%COMP%] {\n  background: rgba(231, 76, 60, 0.2);\n  color: #e74c3c;\n}\n.badge.badge-info[_ngcontent-%COMP%] {\n  background: rgba(52, 152, 219, 0.2);\n  color: #3498db;\n}\n.badge.badge-default[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  color: var(--text);\n}\n.actions-cell[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.action-btn[_ngcontent-%COMP%] {\n  padding: 5px 10px;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 0.8rem;\n  transition: opacity 0.2s;\n}\n.action-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.8;\n}\n.action-btn.btn-primary[_ngcontent-%COMP%] {\n  background: var(--accent);\n  color: #fff;\n}\n.action-btn.btn-success[_ngcontent-%COMP%] {\n  background: #27ae60;\n  color: #fff;\n}\n.action-btn.btn-warning[_ngcontent-%COMP%] {\n  background: #f39c12;\n  color: #fff;\n}\n.action-btn.btn-danger[_ngcontent-%COMP%] {\n  background: #e74c3c;\n  color: #fff;\n}\n.action-btn.btn-info[_ngcontent-%COMP%] {\n  background: #3498db;\n  color: #fff;\n}\n/*# sourceMappingURL=table.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TableComponent, [{
    type: Component,
    args: [{ selector: "app-table", standalone: true, imports: [NgForOf, NgIf, NgClass, NgSwitch, NgSwitchCase, NgSwitchDefault, DatePipe], template: `<div class="table-wrapper">
  <div class="loading-overlay" *ngIf="loading">
    <div class="spinner"></div>
  </div>

  <table>
    <thead>
      <tr>
        <th *ngFor="let col of columns">{{ col.label }}</th>
        <th *ngIf="actions.length > 0">Actions</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngIf="!loading && data.length === 0">
        <td [attr.colspan]="columns.length + (actions.length ? 1 : 0)" class="empty-cell">
          {{ emptyMessage }}
        </td>
      </tr>
      <tr *ngFor="let row of data">
        <td *ngFor="let col of columns">
          <ng-container [ngSwitch]="col.type">
            <span *ngSwitchCase="'badge'"
                  class="badge" [ngClass]="getBadgeClass(getCellValue(row, col.key))">
              {{ getCellValue(row, col.key) }}
            </span>
            <span *ngSwitchCase="'date'">
              {{ $any(getCellValue(row, col.key)) | date:'dd/MM/yyyy' }}
            </span>
            <span *ngSwitchDefault>{{ getCellValue(row, col.key) }}</span>
          </ng-container>
        </td>
        <td *ngIf="actions.length > 0" class="actions-cell">
          <ng-container *ngFor="let action of actions">
            <button *ngIf="isActionVisible(action, row)"
                    class="action-btn"
                    [ngClass]="action.class || 'btn-primary'"
                    (click)="onAction(action.label, row)"
                    [title]="action.label">
              {{ action.icon }}
            </button>
          </ng-container>
        </td>
      </tr>
    </tbody>
  </table>
</div>
`, styles: ["/* src/app/shared/components/table/table.component.scss */\n.table-wrapper {\n  position: relative;\n  overflow-x: auto;\n  border-radius: 8px;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}\n.loading-overlay {\n  position: absolute;\n  inset: 0;\n  background: rgba(22, 33, 62, 0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 10;\n}\n.spinner {\n  width: 36px;\n  height: 36px;\n  border: 3px solid rgba(255, 255, 255, 0.2);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\ntable {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.9rem;\n}\nth {\n  background: var(--primary);\n  color: rgba(255, 255, 255, 0.7);\n  font-weight: 600;\n  text-transform: uppercase;\n  font-size: 0.75rem;\n  letter-spacing: 0.05em;\n  padding: 12px 16px;\n  text-align: left;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\ntd {\n  padding: 12px 16px;\n  color: var(--text);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.05);\n  background: var(--card);\n}\ntr:hover td {\n  background: rgba(255, 255, 255, 0.03);\n}\n.empty-cell {\n  text-align: center;\n  color: rgba(255, 255, 255, 0.4);\n  padding: 32px;\n}\n.badge {\n  padding: 3px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n.badge.badge-success {\n  background: rgba(39, 174, 96, 0.2);\n  color: #2ecc71;\n}\n.badge.badge-warning {\n  background: rgba(243, 156, 18, 0.2);\n  color: #f39c12;\n}\n.badge.badge-danger {\n  background: rgba(231, 76, 60, 0.2);\n  color: #e74c3c;\n}\n.badge.badge-info {\n  background: rgba(52, 152, 219, 0.2);\n  color: #3498db;\n}\n.badge.badge-default {\n  background: rgba(255, 255, 255, 0.1);\n  color: var(--text);\n}\n.actions-cell {\n  display: flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.action-btn {\n  padding: 5px 10px;\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n  font-size: 0.8rem;\n  transition: opacity 0.2s;\n}\n.action-btn:hover {\n  opacity: 0.8;\n}\n.action-btn.btn-primary {\n  background: var(--accent);\n  color: #fff;\n}\n.action-btn.btn-success {\n  background: #27ae60;\n  color: #fff;\n}\n.action-btn.btn-warning {\n  background: #f39c12;\n  color: #fff;\n}\n.action-btn.btn-danger {\n  background: #e74c3c;\n  color: #fff;\n}\n.action-btn.btn-info {\n  background: #3498db;\n  color: #fff;\n}\n/*# sourceMappingURL=table.component.css.map */\n"] }]
  }], null, { columns: [{
    type: Input
  }], data: [{
    type: Input
  }], actions: [{
    type: Input
  }], loading: [{
    type: Input
  }], emptyMessage: [{
    type: Input
  }], actionClick: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TableComponent, { className: "TableComponent", filePath: "src/app/shared/components/table/table.component.ts", lineNumber: 24 });
})();

export {
  TableComponent
};
//# sourceMappingURL=chunk-YGBDML65.js.map
