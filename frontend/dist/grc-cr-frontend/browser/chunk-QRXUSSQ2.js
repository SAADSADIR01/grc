import {
  KeycloakService
} from "./chunk-ZW3FD4EU.js";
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
  NgForOf
} from "./chunk-WFG5M7Y3.js";
import {
  Component,
  __async,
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
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZB3N4GC.js";

// src/app/features/admin/rdv-list/rdv-list-admin.component.ts
function RdvListAdminComponent_option_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r1 = ctx.$implicit;
    \u0275\u0275property("value", u_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3("", u_r1.nom, " ", u_r1.prenom, " (", u_r1.username, ")");
  }
}
var RdvListAdminComponent = class _RdvListAdminComponent {
  api;
  keycloak;
  rdvList = [];
  users = [];
  loading = false;
  showReassignModal = false;
  selectedRdvId = null;
  selectedUserId = null;
  columns = [
    { key: "dateEntretient", label: "Date", type: "date" },
    { key: "tiers.nom", label: "Tiers" },
    { key: "user.username", label: "Charg\xE9" },
    { key: "agence.nom", label: "Agence" },
    { key: "lieu", label: "Lieu" },
    { key: "statut", label: "Statut", type: "badge" }
  ];
  actions = [
    { label: "R\xE9affecter", icon: "\u{1F504}", class: "btn-warning" }
  ];
  constructor(api, keycloak) {
    this.api = api;
    this.keycloak = keycloak;
  }
  ngOnInit() {
    return __async(this, null, function* () {
      const token = yield this.keycloak.getToken();
      const payload = JSON.parse(atob(token.split(".")[1]));
      console.log("REALM ACCESS:", payload.realm_access);
      console.log("ROLES:", payload.realm_access?.roles);
      this.loadData();
    });
  }
  loadData() {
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
    this.api.get("admin/users").subscribe((u) => this.users = u);
  }
  onAction(e) {
    if (e.action === "R\xE9affecter") {
      this.selectedRdvId = e.row.id;
      this.showReassignModal = true;
    }
  }
  reassign() {
    if (!this.selectedRdvId || !this.selectedUserId)
      return;
    this.api.put("admin/rdv/reassign", { idRdv: this.selectedRdvId, idUser: this.selectedUserId }).subscribe(() => {
      this.showReassignModal = false;
      this.loadData();
    });
  }
  get tableData() {
    return this.rdvList;
  }
  static \u0275fac = function RdvListAdminComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RdvListAdminComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(KeycloakService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RdvListAdminComponent, selectors: [["app-rdv-list-admin"]], decls: 20, vars: 8, consts: [[1, "page"], [1, "page-header"], [1, "btn", "btn-secondary", 3, "click"], ["emptyMessage", "Aucun rendez-vous trouv\xE9", 3, "actionClick", "columns", "data", "actions", "loading"], ["title", "R\xE9affecter le RDV", 3, "closeModal", "show"], [1, "form-group"], [1, "form-control", 3, "ngModelChange", "ngModel"], [3, "ngValue"], [3, "value", 4, "ngFor", "ngForOf"], [1, "modal-actions"], [1, "btn", "btn-danger", 3, "click"], [1, "btn", "btn-primary", 3, "click"], [3, "value"]], template: function RdvListAdminComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Tous les Rendez-vous");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 2);
      \u0275\u0275listener("click", function RdvListAdminComponent_Template_button_click_4_listener() {
        return ctx.loadData();
      });
      \u0275\u0275text(5, "\u{1F504} Actualiser");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "app-table", 3);
      \u0275\u0275listener("actionClick", function RdvListAdminComponent_Template_app_table_actionClick_6_listener($event) {
        return ctx.onAction($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "app-modal", 4);
      \u0275\u0275listener("closeModal", function RdvListAdminComponent_Template_app_modal_closeModal_7_listener() {
        return ctx.showReassignModal = false;
      });
      \u0275\u0275elementStart(8, "div", 5)(9, "label");
      \u0275\u0275text(10, "Choisir un collaborateur");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "select", 6);
      \u0275\u0275twoWayListener("ngModelChange", function RdvListAdminComponent_Template_select_ngModelChange_11_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedUserId, $event) || (ctx.selectedUserId = $event);
        return $event;
      });
      \u0275\u0275elementStart(12, "option", 7);
      \u0275\u0275text(13, "-- S\xE9lectionner --");
      \u0275\u0275elementEnd();
      \u0275\u0275template(14, RdvListAdminComponent_option_14_Template, 2, 4, "option", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 9)(16, "button", 10);
      \u0275\u0275listener("click", function RdvListAdminComponent_Template_button_click_16_listener() {
        return ctx.showReassignModal = false;
      });
      \u0275\u0275text(17, "Annuler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "button", 11);
      \u0275\u0275listener("click", function RdvListAdminComponent_Template_button_click_18_listener() {
        return ctx.reassign();
      });
      \u0275\u0275text(19, "Confirmer");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.tableData)("actions", ctx.actions)("loading", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("show", ctx.showReassignModal);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedUserId);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.users);
    }
  }, dependencies: [NgForOf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, SelectControlValueAccessor, NgControlStatus, NgModel, TableComponent, ModalComponent], styles: ['@charset "UTF-8";\n\n\n/*# sourceMappingURL=rdv-list-admin.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RdvListAdminComponent, [{
    type: Component,
    args: [{ selector: "app-rdv-list-admin", standalone: true, imports: [NgForOf, FormsModule, TableComponent, ModalComponent], template: '<div class="page">\n  <div class="page-header">\n    <h2>Tous les Rendez-vous</h2>\n    <button class="btn btn-secondary" (click)="loadData()">\u{1F504} Actualiser</button>\n  </div>\n\n  <app-table\n    [columns]="columns"\n    [data]="tableData"\n    [actions]="actions"\n    [loading]="loading"\n    emptyMessage="Aucun rendez-vous trouv\xE9"\n    (actionClick)="onAction($event)">\n  </app-table>\n\n  <app-modal title="R\xE9affecter le RDV" [show]="showReassignModal" (closeModal)="showReassignModal = false">\n    <div class="form-group">\n      <label>Choisir un collaborateur</label>\n      <select [(ngModel)]="selectedUserId" class="form-control">\n        <option [ngValue]="null">-- S\xE9lectionner --</option>\n        <option *ngFor="let u of users" [value]="u.id">{{ u.nom }} {{ u.prenom }} ({{ u.username }})</option>\n      </select>\n    </div>\n    <div class="modal-actions">\n      <button class="btn btn-danger" (click)="showReassignModal = false">Annuler</button>\n      <button class="btn btn-primary" (click)="reassign()">Confirmer</button>\n    </div>\n  </app-modal>\n</div>\n', styles: ['@charset "UTF-8";\n\n/* src/app/features/admin/rdv-list/rdv-list-admin.component.scss */\n/*# sourceMappingURL=rdv-list-admin.component.css.map */\n'] }]
  }], () => [{ type: ApiService }, { type: KeycloakService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RdvListAdminComponent, { className: "RdvListAdminComponent", filePath: "src/app/features/admin/rdv-list/rdv-list-admin.component.ts", lineNumber: 18 });
})();
export {
  RdvListAdminComponent
};
//# sourceMappingURL=chunk-QRXUSSQ2.js.map
