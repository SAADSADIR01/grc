import {
  ModalComponent
} from "./chunk-HWXFOPZS.js";
import {
  DefaultValueAccessor,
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
  __spreadProps,
  __spreadValues,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZB3N4GC.js";

// src/app/features/admin/users/user-list-admin.component.ts
function UserListAdminComponent_option_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", a_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r1.nom);
  }
}
function UserListAdminComponent_label_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 15)(1, "input", 16);
    \u0275\u0275listener("change", function UserListAdminComponent_label_42_Template_input_change_1_listener($event) {
      const role_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.toggleRole(role_r3, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const role_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r3.form.roles.includes(role_r3));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", role_r3, " ");
  }
}
var UserListAdminComponent = class _UserListAdminComponent {
  api;
  users = [];
  agences = [];
  loading = false;
  showModal = false;
  selectedUserId = null;
  roleOptions = ["ADMIN", "DIRECTEUR_AGENCE", "CHARGE_AFFAIRE"];
  form = this.emptyForm();
  columns = [
    { key: "id", label: "ID" },
    { key: "nom", label: "Nom" },
    { key: "prenom", label: "Prenom" },
    { key: "email", label: "Email" },
    { key: "agence.nom", label: "Agence" },
    { key: "rolesDisplay", label: "Roles" }
  ];
  actions = [
    { label: "Modifier", icon: "\u270F\uFE0F", class: "btn-primary" },
    { label: "Desactiver", icon: "\u{1F6AB}", class: "btn-danger" }
  ];
  constructor(api) {
    this.api = api;
  }
  ngOnInit() {
    this.api.get("admin/agences").subscribe((d) => this.agences = d);
    this.loadUsers();
  }
  loadUsers() {
    this.loading = true;
    this.api.get("admin/users").subscribe({
      next: (d) => {
        this.users = d;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  openCreate() {
    this.selectedUserId = null;
    this.form = this.emptyForm();
    this.showModal = true;
  }
  onAction(event) {
    const row = event.row;
    if (event.action === "Modifier") {
      this.selectedUserId = row.id;
      this.form = {
        username: row.username,
        password: "",
        nom: row.nom,
        prenom: row.prenom,
        email: row.email,
        agenceId: row.agence?.id ?? null,
        roles: [...row.roles ?? []]
      };
      this.showModal = true;
      return;
    }
    if (event.action === "Desactiver") {
      this.api.delete(`admin/users/${row.id}`).subscribe(() => this.loadUsers());
    }
  }
  toggleRole(role, event) {
    const checked = event.target.checked;
    if (checked)
      this.form.roles = [.../* @__PURE__ */ new Set([...this.form.roles, role])];
    else
      this.form.roles = this.form.roles.filter((r) => r !== role);
  }
  saveUser() {
    const req$ = this.selectedUserId ? this.api.put(`admin/users/${this.selectedUserId}`, this.form) : this.api.post("admin/users", this.form);
    req$.subscribe(() => {
      this.showModal = false;
      this.loadUsers();
    });
  }
  get tableData() {
    return this.users.map((u) => __spreadProps(__spreadValues({}, u), { rolesDisplay: (u.roles ?? []).join(", ") }));
  }
  emptyForm() {
    return { username: "", password: "", nom: "", prenom: "", email: "", agenceId: null, roles: [] };
  }
  static \u0275fac = function UserListAdminComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserListAdminComponent)(\u0275\u0275directiveInject(ApiService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserListAdminComponent, selectors: [["app-user-list-admin"]], decls: 48, vars: 14, consts: [[1, "page"], [1, "page-header"], [1, "btn", "btn-primary", 3, "click"], [3, "actionClick", "columns", "data", "actions", "loading"], ["title", "Utilisateur", 3, "closeModal", "show"], [1, "form-row"], [1, "form-group"], [1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "password", 1, "form-control", 3, "ngModelChange", "ngModel"], [3, "ngValue"], [3, "ngValue", 4, "ngFor", "ngForOf"], [1, "checkbox-list"], ["class", "checkbox-item", 4, "ngFor", "ngForOf"], [1, "modal-actions"], [1, "btn", "btn-secondary", 3, "click"], [1, "checkbox-item"], ["type", "checkbox", 3, "change", "checked"]], template: function UserListAdminComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Utilisateurs");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 2);
      \u0275\u0275listener("click", function UserListAdminComponent_Template_button_click_4_listener() {
        return ctx.openCreate();
      });
      \u0275\u0275text(5, "Creer utilisateur");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "app-table", 3);
      \u0275\u0275listener("actionClick", function UserListAdminComponent_Template_app_table_actionClick_6_listener($event) {
        return ctx.onAction($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "app-modal", 4);
      \u0275\u0275listener("closeModal", function UserListAdminComponent_Template_app_modal_closeModal_7_listener() {
        return ctx.showModal = false;
      });
      \u0275\u0275elementStart(8, "div", 5)(9, "div", 6)(10, "label");
      \u0275\u0275text(11, "Nom");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function UserListAdminComponent_Template_input_ngModelChange_12_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.nom, $event) || (ctx.form.nom = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 6)(14, "label");
      \u0275\u0275text(15, "Prenom");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function UserListAdminComponent_Template_input_ngModelChange_16_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.prenom, $event) || (ctx.form.prenom = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "div", 5)(18, "div", 6)(19, "label");
      \u0275\u0275text(20, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function UserListAdminComponent_Template_input_ngModelChange_21_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.email, $event) || (ctx.form.email = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 6)(23, "label");
      \u0275\u0275text(24, "Username");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function UserListAdminComponent_Template_input_ngModelChange_25_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.username, $event) || (ctx.form.username = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(26, "div", 5)(27, "div", 6)(28, "label");
      \u0275\u0275text(29, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function UserListAdminComponent_Template_input_ngModelChange_30_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.password, $event) || (ctx.form.password = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 6)(32, "label");
      \u0275\u0275text(33, "Agence");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "select", 7);
      \u0275\u0275twoWayListener("ngModelChange", function UserListAdminComponent_Template_select_ngModelChange_34_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.agenceId, $event) || (ctx.form.agenceId = $event);
        return $event;
      });
      \u0275\u0275elementStart(35, "option", 9);
      \u0275\u0275text(36, "-- Selectionner --");
      \u0275\u0275elementEnd();
      \u0275\u0275template(37, UserListAdminComponent_option_37_Template, 2, 2, "option", 10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(38, "div", 6)(39, "label");
      \u0275\u0275text(40, "Roles");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "div", 11);
      \u0275\u0275template(42, UserListAdminComponent_label_42_Template, 3, 2, "label", 12);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "div", 13)(44, "button", 14);
      \u0275\u0275listener("click", function UserListAdminComponent_Template_button_click_44_listener() {
        return ctx.showModal = false;
      });
      \u0275\u0275text(45, "Annuler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "button", 2);
      \u0275\u0275listener("click", function UserListAdminComponent_Template_button_click_46_listener() {
        return ctx.saveUser();
      });
      \u0275\u0275text(47, "Sauvegarder");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.tableData)("actions", ctx.actions)("loading", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("show", ctx.showModal);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.nom);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.prenom);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.email);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.username);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.password);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.agenceId);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.agences);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.roleOptions);
    }
  }, dependencies: [CommonModule, NgForOf, FormsModule, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, TableComponent, ModalComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserListAdminComponent, [{
    type: Component,
    args: [{
      selector: "app-user-list-admin",
      standalone: true,
      imports: [CommonModule, FormsModule, TableComponent, ModalComponent],
      template: `
    <div class="page">
      <div class="page-header">
        <h2>Utilisateurs</h2>
        <button class="btn btn-primary" (click)="openCreate()">Creer utilisateur</button>
      </div>

      <app-table [columns]="columns" [data]="tableData" [actions]="actions" [loading]="loading"
                 (actionClick)="onAction($event)"></app-table>

      <app-modal [show]="showModal" title="Utilisateur" (closeModal)="showModal = false">
        <div class="form-row">
          <div class="form-group"><label>Nom</label><input class="form-control" [(ngModel)]="form.nom" /></div>
          <div class="form-group"><label>Prenom</label><input class="form-control" [(ngModel)]="form.prenom" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Email</label><input class="form-control" [(ngModel)]="form.email" /></div>
          <div class="form-group"><label>Username</label><input class="form-control" [(ngModel)]="form.username" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Password</label><input type="password" class="form-control" [(ngModel)]="form.password" /></div>
          <div class="form-group">
            <label>Agence</label>
            <select class="form-control" [(ngModel)]="form.agenceId">
              <option [ngValue]="null">-- Selectionner --</option>
              <option *ngFor="let a of agences" [ngValue]="a.id">{{ a.nom }}</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Roles</label>
          <div class="checkbox-list">
            <label class="checkbox-item" *ngFor="let role of roleOptions">
              <input type="checkbox" [checked]="form.roles.includes(role)" (change)="toggleRole(role, $event)" />
              {{ role }}
            </label>
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-secondary" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveUser()">Sauvegarder</button>
        </div>
      </app-modal>
    </div>
  `
    }]
  }], () => [{ type: ApiService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserListAdminComponent, { className: "UserListAdminComponent", filePath: "src/app/features/admin/users/user-list-admin.component.ts", lineNumber: 69 });
})();
export {
  UserListAdminComponent
};
//# sourceMappingURL=chunk-77LWBLRE.js.map
