import {
  ModalComponent
} from "./chunk-HWXFOPZS.js";
import {
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-L3N7EAQ6.js";
import {
  TableComponent
} from "./chunk-YGBDML65.js";
import {
  ApiService
} from "./chunk-TFSJFYPT.js";
import {
  CommonModule,
  NgForOf
} from "./chunk-WFG5M7Y3.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZB3N4GC.js";

// src/app/features/directeur/rdv-collaborateurs/rdv-collaborateurs.component.ts
function RdvCollaborateursComponent_option_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = ctx.$implicit;
    \u0275\u0275property("value", a_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r1.nom);
  }
}
function RdvCollaborateursComponent_option_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r2 = ctx.$implicit;
    \u0275\u0275property("value", u_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", u_r2.nom, " ", u_r2.prenom);
  }
}
function RdvCollaborateursComponent_option_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r3 = ctx.$implicit;
    \u0275\u0275property("value", u_r3.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", u_r3.nom, " ", u_r3.prenom);
  }
}
var RdvCollaborateursComponent = class _RdvCollaborateursComponent {
  api;
  rdvList = [];
  users = [];
  agences = [];
  loading = false;
  showModal = false;
  selectedRdvId = null;
  selectedAgenceId = null;
  selectedUserId = null;
  targetUserId = null;
  columns = [
    { key: "dateEntretient", label: "Date", type: "date" },
    { key: "tiers.nom", label: "Tiers" },
    { key: "user.username", label: "Charg\xE9" },
    { key: "agence.nom", label: "Agence" },
    { key: "statut", label: "Statut", type: "badge" }
  ];
  actions = [{ label: "R\xE9affecter", icon: "\u{1F504}", class: "btn-warning" }];
  constructor(api) {
    this.api = api;
  }
  ngOnInit() {
    this.api.get("admin/users").subscribe((u) => this.users = u);
    this.api.get("admin/agences").subscribe((a) => this.agences = a);
    this.loadAll();
  }
  loadAll() {
    this.loading = true;
    this.api.get("admin/rdv").subscribe({
      next: (d) => {
        this.rdvList = d;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  onAgenceChange(id) {
    if (!id) {
      this.loadAll();
      return;
    }
    this.loading = true;
    this.api.get(`directeur/rdv/agence/${id}`).subscribe({
      next: (d) => {
        this.rdvList = d;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  onUserChange(id) {
    if (!id) {
      this.loadAll();
      return;
    }
    this.loading = true;
    this.api.get(`directeur/rdv/user/${id}`).subscribe({
      next: (d) => {
        this.rdvList = d;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  onAction(e) {
    this.selectedRdvId = e.row.id;
    this.showModal = true;
  }
  reassign() {
    if (!this.selectedRdvId || !this.targetUserId)
      return;
    this.api.put("directeur/rdv/reassign", { idRdv: this.selectedRdvId, idUser: this.targetUserId }).subscribe(() => {
      this.showModal = false;
      this.loadAll();
    });
  }
  get tableData() {
    return this.rdvList;
  }
  static \u0275fac = function RdvCollaborateursComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RdvCollaborateursComponent)(\u0275\u0275directiveInject(ApiService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RdvCollaborateursComponent, selectors: [["app-rdv-collaborateurs"]], decls: 27, vars: 14, consts: [[1, "page"], [1, "page-header"], [1, "filters"], [1, "form-control", 3, "ngModelChange", "ngModel"], [3, "ngValue"], [3, "value", 4, "ngFor", "ngForOf"], [3, "actionClick", "columns", "data", "actions", "loading"], ["title", "R\xE9affecter le RDV", 3, "closeModal", "show"], [1, "form-group"], [1, "modal-actions"], [1, "btn", "btn-danger", 3, "click"], [1, "btn", "btn-primary", 3, "click"], [3, "value"]], template: function RdvCollaborateursComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "RDV Collaborateurs");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "div", 2)(5, "select", 3);
      \u0275\u0275twoWayListener("ngModelChange", function RdvCollaborateursComponent_Template_select_ngModelChange_5_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedAgenceId, $event) || (ctx.selectedAgenceId = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function RdvCollaborateursComponent_Template_select_ngModelChange_5_listener($event) {
        return ctx.onAgenceChange($event);
      });
      \u0275\u0275elementStart(6, "option", 4);
      \u0275\u0275text(7, "Toutes les agences");
      \u0275\u0275elementEnd();
      \u0275\u0275template(8, RdvCollaborateursComponent_option_8_Template, 2, 2, "option", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "select", 3);
      \u0275\u0275twoWayListener("ngModelChange", function RdvCollaborateursComponent_Template_select_ngModelChange_9_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedUserId, $event) || (ctx.selectedUserId = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function RdvCollaborateursComponent_Template_select_ngModelChange_9_listener($event) {
        return ctx.onUserChange($event);
      });
      \u0275\u0275elementStart(10, "option", 4);
      \u0275\u0275text(11, "Tous les charg\xE9s");
      \u0275\u0275elementEnd();
      \u0275\u0275template(12, RdvCollaborateursComponent_option_12_Template, 2, 3, "option", 5);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "app-table", 6);
      \u0275\u0275listener("actionClick", function RdvCollaborateursComponent_Template_app_table_actionClick_13_listener($event) {
        return ctx.onAction($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "app-modal", 7);
      \u0275\u0275listener("closeModal", function RdvCollaborateursComponent_Template_app_modal_closeModal_14_listener() {
        return ctx.showModal = false;
      });
      \u0275\u0275elementStart(15, "div", 8)(16, "label");
      \u0275\u0275text(17, "Choisir un collaborateur");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "select", 3);
      \u0275\u0275twoWayListener("ngModelChange", function RdvCollaborateursComponent_Template_select_ngModelChange_18_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.targetUserId, $event) || (ctx.targetUserId = $event);
        return $event;
      });
      \u0275\u0275elementStart(19, "option", 4);
      \u0275\u0275text(20, "-- S\xE9lectionner --");
      \u0275\u0275elementEnd();
      \u0275\u0275template(21, RdvCollaborateursComponent_option_21_Template, 2, 3, "option", 5);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 9)(23, "button", 10);
      \u0275\u0275listener("click", function RdvCollaborateursComponent_Template_button_click_23_listener() {
        return ctx.showModal = false;
      });
      \u0275\u0275text(24, "Annuler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "button", 11);
      \u0275\u0275listener("click", function RdvCollaborateursComponent_Template_button_click_25_listener() {
        return ctx.reassign();
      });
      \u0275\u0275text(26, "Confirmer");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedAgenceId);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.agences);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedUserId);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.users);
      \u0275\u0275advance();
      \u0275\u0275property("columns", ctx.columns)("data", ctx.tableData)("actions", ctx.actions)("loading", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("show", ctx.showModal);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.targetUserId);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.users);
    }
  }, dependencies: [NgForOf, CommonModule, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, SelectControlValueAccessor, NgControlStatus, NgModel, TableComponent, ModalComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RdvCollaborateursComponent, [{
    type: Component,
    args: [{
      selector: "app-rdv-collaborateurs",
      standalone: true,
      imports: [NgForOf, CommonModule, FormsModule, TableComponent, ModalComponent],
      template: `
    <div class="page">
      <div class="page-header">
        <h2>RDV Collaborateurs</h2>
        <div class="filters">
          <select [(ngModel)]="selectedAgenceId" (ngModelChange)="onAgenceChange($event)" class="form-control">
            <option [ngValue]="null">Toutes les agences</option>
            <option *ngFor="let a of agences" [value]="a.id">{{ a.nom }}</option>
          </select>
          <select [(ngModel)]="selectedUserId" (ngModelChange)="onUserChange($event)" class="form-control">
            <option [ngValue]="null">Tous les charg\xE9s</option>
            <option *ngFor="let u of users" [value]="u.id">{{ u.nom }} {{ u.prenom }}</option>
          </select>
        </div>
      </div>
      <app-table [columns]="columns" [data]="tableData" [actions]="actions"
                 [loading]="loading" (actionClick)="onAction($event)">
      </app-table>
      <app-modal title="R\xE9affecter le RDV" [show]="showModal" (closeModal)="showModal = false">
        <div class="form-group">
          <label>Choisir un collaborateur</label>
          <select [(ngModel)]="targetUserId" class="form-control">
            <option [ngValue]="null">-- S\xE9lectionner --</option>
            <option *ngFor="let u of users" [value]="u.id">{{ u.nom }} {{ u.prenom }}</option>
          </select>
        </div>
        <div class="modal-actions">
          <button class="btn btn-danger" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="reassign()">Confirmer</button>
        </div>
      </app-modal>
    </div>
  `
    }]
  }], () => [{ type: ApiService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RdvCollaborateursComponent, { className: "RdvCollaborateursComponent", filePath: "src/app/features/directeur/rdv-collaborateurs/rdv-collaborateurs.component.ts", lineNumber: 48 });
})();
export {
  RdvCollaborateursComponent
};
//# sourceMappingURL=chunk-2GRQWHHI.js.map
