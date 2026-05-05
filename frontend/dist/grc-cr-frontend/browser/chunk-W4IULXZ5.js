import {
  AuthService
} from "./chunk-HANQ2LMG.js";
import {
  Router
} from "./chunk-OXFR7NZZ.js";
import "./chunk-ZW3FD4EU.js";
import {
  ModalComponent
} from "./chunk-HWXFOPZS.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-L3N7EAQ6.js";
import {
  TableComponent
} from "./chunk-YGBDML65.js";
import {
  ApiService
} from "./chunk-TFSJFYPT.js";
import {
  CommonModule,
  NgIf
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
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZB3N4GC.js";

// src/app/features/charge/rdv-list/rdv-list.component.ts
function RdvListComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.filterError);
  }
}
var RdvListComponent = class _RdvListComponent {
  api;
  authService;
  router;
  rdvList = [];
  loading = false;
  dateDebut = "";
  dateFin = "";
  showCancelModal = false;
  selectedRdvId = null;
  motifAnnulation = "";
  filterError = "";
  columns = [
    { key: "dateEntretient", label: "Date", type: "date" },
    { key: "tiers.nom", label: "Tiers" },
    { key: "lieu", label: "Lieu" },
    { key: "duree", label: "Dur\xE9e (min)" },
    { key: "statut", label: "Statut", type: "badge" },
    { key: "hasCr", label: "CR" }
  ];
  actions = [
    { label: "Consulter", icon: "\u{1F441}\uFE0F", class: "btn-info" },
    {
      label: "Modifier",
      icon: "\u270F\uFE0F",
      class: "btn-primary",
      condition: (r) => r.statut !== "ANNULE"
    },
    {
      label: "Annuler",
      icon: "\u{1F6AB}",
      class: "btn-danger",
      condition: (r) => r.statut === "VALIDE"
    },
    {
      label: "Cr\xE9er CR",
      icon: "\u{1F4DD}",
      class: "btn-success",
      condition: (r) => !r.hasCr
    },
    {
      label: "\xC9diter CR",
      icon: "\u{1F4CB}",
      class: "btn-warning",
      condition: (r) => !!r.hasCr
    }
  ];
  constructor(api, authService, router) {
    this.api = api;
    this.authService = authService;
    this.router = router;
  }
  ngOnInit() {
    const today = /* @__PURE__ */ new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    this.dateDebut = firstDay.toISOString().slice(0, 10);
    this.dateFin = lastDay.toISOString().slice(0, 10);
    this.loadRdv();
  }
  loadRdv() {
    if (!this.dateDebut || !this.dateFin) {
      this.filterError = "Les dates de debut et de fin sont obligatoires.";
      this.rdvList = [];
      return;
    }
    this.filterError = "";
    const userId = this.authService.getUserId();
    if (!userId)
      return;
    this.loading = true;
    this.api.get(`charge/rdv/user/${userId}`).subscribe({
      next: (d) => {
        this.rdvList = d.filter((r) => r.dateEntretient >= this.dateDebut && r.dateEntretient <= this.dateFin);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  onAction(e) {
    const rdv = e.row;
    switch (e.action) {
      case "Modifier":
        this.router.navigate(["/charge/rdv", rdv.id, "edit"]);
        break;
      case "Annuler":
        this.selectedRdvId = rdv.id;
        this.motifAnnulation = "";
        this.showCancelModal = true;
        break;
      case "Cr\xE9er CR":
        this.router.navigate(["/charge/cr/new", rdv.id]);
        break;
      case "\xC9diter CR":
        this.router.navigate(["/charge/cr", rdv.id]);
        break;
    }
  }
  confirmCancel() {
    if (!this.selectedRdvId || !this.motifAnnulation.trim())
      return;
    this.api.put(`charge/rdv/${this.selectedRdvId}/annuler`, { motif: this.motifAnnulation }).subscribe(() => {
      this.showCancelModal = false;
      this.loadRdv();
    });
  }
  get tableData() {
    return this.rdvList;
  }
  static \u0275fac = function RdvListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RdvListComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RdvListComponent, selectors: [["app-rdv-list"]], decls: 29, vars: 10, consts: [[1, "page"], [1, "page-header"], [1, "btn", "btn-primary", 3, "click"], [1, "filters"], [1, "form-group"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "btn", "btn-secondary", 3, "click"], ["class", "error-msg", 4, "ngIf"], [3, "actionClick", "columns", "data", "actions", "loading"], ["title", "Annuler le RDV", 3, "closeModal", "show"], ["rows", "3", "placeholder", "Saisissez le motif d'annulation", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "modal-actions"], [1, "btn", "btn-danger", 3, "click", "disabled"], [1, "error-msg"]], template: function RdvListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Mes Rendez-vous");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 2);
      \u0275\u0275listener("click", function RdvListComponent_Template_button_click_4_listener() {
        return ctx.router.navigate(["/charge/rdv/new"]);
      });
      \u0275\u0275text(5, "+ Nouveau RDV");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 3)(7, "div", 4)(8, "label");
      \u0275\u0275text(9, "Date d\xE9but");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function RdvListComponent_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dateDebut, $event) || (ctx.dateDebut = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 4)(12, "label");
      \u0275\u0275text(13, "Date fin");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function RdvListComponent_Template_input_ngModelChange_14_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dateFin, $event) || (ctx.dateFin = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "button", 6);
      \u0275\u0275listener("click", function RdvListComponent_Template_button_click_15_listener() {
        return ctx.loadRdv();
      });
      \u0275\u0275text(16, "Filtrer");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(17, RdvListComponent_div_17_Template, 2, 1, "div", 7);
      \u0275\u0275elementStart(18, "app-table", 8);
      \u0275\u0275listener("actionClick", function RdvListComponent_Template_app_table_actionClick_18_listener($event) {
        return ctx.onAction($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "app-modal", 9);
      \u0275\u0275listener("closeModal", function RdvListComponent_Template_app_modal_closeModal_19_listener() {
        return ctx.showCancelModal = false;
      });
      \u0275\u0275elementStart(20, "div", 4)(21, "label");
      \u0275\u0275text(22, "Motif d'annulation *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "textarea", 10);
      \u0275\u0275twoWayListener("ngModelChange", function RdvListComponent_Template_textarea_ngModelChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.motifAnnulation, $event) || (ctx.motifAnnulation = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 11)(25, "button", 6);
      \u0275\u0275listener("click", function RdvListComponent_Template_button_click_25_listener() {
        return ctx.showCancelModal = false;
      });
      \u0275\u0275text(26, "Retour");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "button", 12);
      \u0275\u0275listener("click", function RdvListComponent_Template_button_click_27_listener() {
        return ctx.confirmCancel();
      });
      \u0275\u0275text(28, " Confirmer l'annulation ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(10);
      \u0275\u0275twoWayProperty("ngModel", ctx.dateDebut);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.dateFin);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.filterError);
      \u0275\u0275advance();
      \u0275\u0275property("columns", ctx.columns)("data", ctx.tableData)("actions", ctx.actions)("loading", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("show", ctx.showCancelModal);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.motifAnnulation);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", !ctx.motifAnnulation.trim());
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, TableComponent, ModalComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RdvListComponent, [{
    type: Component,
    args: [{
      selector: "app-rdv-list",
      standalone: true,
      imports: [CommonModule, FormsModule, TableComponent, ModalComponent],
      template: `
    <div class="page">
      <div class="page-header">
        <h2>Mes Rendez-vous</h2>
        <button class="btn btn-primary" (click)="router.navigate(['/charge/rdv/new'])">+ Nouveau RDV</button>
      </div>

      <div class="filters">
        <div class="form-group">
          <label>Date d\xE9but</label>
          <input type="date" [(ngModel)]="dateDebut" class="form-control" />
        </div>
        <div class="form-group">
          <label>Date fin</label>
          <input type="date" [(ngModel)]="dateFin" class="form-control" />
        </div>
        <button class="btn btn-secondary" (click)="loadRdv()">Filtrer</button>
      </div>
      <div class="error-msg" *ngIf="filterError">{{ filterError }}</div>

      <app-table [columns]="columns" [data]="tableData" [actions]="actions"
                 [loading]="loading" (actionClick)="onAction($event)">
      </app-table>

      <app-modal title="Annuler le RDV" [show]="showCancelModal" (closeModal)="showCancelModal = false">
        <div class="form-group">
          <label>Motif d'annulation *</label>
          <textarea [(ngModel)]="motifAnnulation" class="form-control" rows="3"
                    placeholder="Saisissez le motif d'annulation"></textarea>
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary" (click)="showCancelModal = false">Retour</button>
          <button class="btn btn-danger" (click)="confirmCancel()" [disabled]="!motifAnnulation.trim()">
            Confirmer l'annulation
          </button>
        </div>
      </app-modal>
    </div>
  `
    }]
  }], () => [{ type: ApiService }, { type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RdvListComponent, { className: "RdvListComponent", filePath: "src/app/features/charge/rdv-list/rdv-list.component.ts", lineNumber: 55 });
})();
export {
  RdvListComponent
};
//# sourceMappingURL=chunk-W4IULXZ5.js.map
