import {
  AuthService
} from "./chunk-HANQ2LMG.js";
import {
  ActivatedRoute,
  Router
} from "./chunk-OXFR7NZZ.js";
import "./chunk-ZW3FD4EU.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-L3N7EAQ6.js";
import {
  ApiService
} from "./chunk-TFSJFYPT.js";
import {
  NgForOf,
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
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZB3N4GC.js";

// src/app/features/charge/rdv-form/rdv-form.component.ts
function RdvFormComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMsg);
  }
}
function RdvFormComponent_ul_13_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 26);
    \u0275\u0275listener("click", function RdvFormComponent_ul_13_li_1_Template_li_click_0_listener() {
      const t_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectTiers(t_r3));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", t_r3.reference, " \u2014 ", t_r3.nom, " ");
  }
}
function RdvFormComponent_ul_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 24);
    \u0275\u0275template(1, RdvFormComponent_ul_13_li_1_Template, 2, 2, "li", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.tiersSuggestions);
  }
}
function RdvFormComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u2713 ", ctx_r0.selectedTiers.nom);
  }
}
function RdvFormComponent_option_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const a_r4 = ctx.$implicit;
    \u0275\u0275property("value", a_r4.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(a_r4.nom);
  }
}
function RdvFormComponent_div_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Duree calculee: ", ctx_r0.calculatedDuree, " minutes");
  }
}
function RdvFormComponent_label_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 29)(1, "input", 30);
    \u0275\u0275listener("change", function RdvFormComponent_label_45_Template_input_change_1_listener($event) {
      const o_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleObjet(o_r6.id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("value", o_r6.id)("checked", ctx_r0.isObjetSelected(o_r6.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", o_r6.libelle, " ");
  }
}
var RdvFormComponent = class _RdvFormComponent {
  api;
  authService;
  route;
  router;
  isEdit = false;
  rdvId = null;
  saving = false;
  errorMsg = "";
  tiersQuery = "";
  tiersSuggestions = [];
  selectedTiers = null;
  agences = [];
  objets = [];
  selectedObjetIds = [];
  calculatedDuree = 0;
  today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  form = {
    dateEntretient: "",
    heureDebut: "",
    heureFin: "",
    lieu: "",
    commentaire: "",
    tiersId: null,
    userId: null,
    agenceId: null,
    objetIds: []
  };
  constructor(api, authService, route, router) {
    this.api = api;
    this.authService = authService;
    this.route = route;
    this.router = router;
  }
  ngOnInit() {
    this.form.userId = this.authService.getUserId();
    this.api.get("admin/agences").subscribe((d) => this.agences = d);
    this.api.get("charge/objets").subscribe((d) => this.objets = d);
    const tiersId = this.route.snapshot.queryParamMap.get("tiersId");
    if (tiersId)
      this.form.tiersId = +tiersId;
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.isEdit = true;
      this.rdvId = +id;
      this.api.get(`charge/rdv/user/${this.form.userId}`).subscribe((rdvList) => {
        const rdv = rdvList.find((r) => r.id === this.rdvId);
        if (rdv)
          this.patchForm(rdv);
      });
    }
  }
  patchForm(rdv) {
    this.form.dateEntretient = rdv.dateEntretient ?? "";
    this.form.heureDebut = rdv.heureDebut ?? "";
    this.form.heureFin = rdv.heureFin ?? "";
    this.form.lieu = rdv.lieu ?? "";
    this.form.commentaire = rdv.commentaire ?? "";
    this.form.agenceId = rdv.agence?.id ?? null;
    if (rdv.tiers) {
      this.selectedTiers = rdv.tiers;
      this.tiersQuery = rdv.tiers.nom;
      this.form.tiersId = rdv.tiers.id;
    }
    this.selectedObjetIds = rdv.objets?.map((o) => o.id) ?? [];
  }
  searchTiers() {
    if (this.tiersQuery.length < 2) {
      this.tiersSuggestions = [];
      return;
    }
    this.api.get("charge/tiers/search", { q: this.tiersQuery }).subscribe((d) => this.tiersSuggestions = d);
  }
  selectTiers(t) {
    this.selectedTiers = t;
    this.tiersQuery = t.nom;
    this.form.tiersId = t.id;
    this.tiersSuggestions = [];
  }
  isObjetSelected(id) {
    return this.selectedObjetIds.includes(id);
  }
  toggleObjet(id, event) {
    const checked = event.target.checked;
    if (checked)
      this.selectedObjetIds.push(id);
    else
      this.selectedObjetIds = this.selectedObjetIds.filter((i) => i !== id);
  }
  onSubmit() {
    this.errorMsg = "";
    if (this.form.lieu.length > 80) {
      this.errorMsg = "Le lieu ne doit pas depasser 80 caracteres.";
      return;
    }
    if (!this.form.heureDebut || !this.form.heureFin || this.form.heureFin <= this.form.heureDebut) {
      this.errorMsg = "L'heure de fin doit etre superieure a l'heure de debut.";
      return;
    }
    this.calculatedDuree = Math.floor((new Date(this.form.heureFin).getTime() - new Date(this.form.heureDebut).getTime()) / 6e4);
    this.saving = true;
    this.form.objetIds = this.selectedObjetIds;
    const req$ = this.isEdit ? this.api.put(`charge/rdv/${this.rdvId}`, this.form) : this.api.post("charge/rdv", this.form);
    req$.subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(["/charge/rdv"]);
      },
      error: (err) => {
        this.saving = false;
        this.errorMsg = err?.error?.error ?? "Une erreur est survenue";
      }
    });
  }
  static \u0275fac = function RdvFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RdvFormComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RdvFormComponent, selectors: [["app-rdv-form"]], decls: 55, vars: 18, consts: [[1, "page"], [1, "page-header"], [1, "btn", "btn-secondary", 3, "click"], ["class", "error-msg", 4, "ngIf"], [1, "form-card", 3, "ngSubmit"], [1, "form-row"], [1, "form-group"], ["type", "text", "name", "tiersQuery", "placeholder", "Rechercher un tiers\u2026", 1, "form-control", 3, "ngModelChange", "input", "ngModel"], ["class", "dropdown", 4, "ngIf"], ["class", "selected-tag", 4, "ngIf"], ["name", "agenceId", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [3, "ngValue"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "date", "name", "date", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel", "min"], ["type", "text", "name", "lieu", "maxlength", "80", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "datetime-local", "name", "debut", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "datetime-local", "name", "fin", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "checkbox-list"], ["class", "checkbox-item", 4, "ngFor", "ngForOf"], ["name", "commentaire", "rows", "3", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-actions"], ["type", "button", 1, "btn", "btn-secondary", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "error-msg"], [1, "dropdown"], [3, "click", 4, "ngFor", "ngForOf"], [3, "click"], [1, "selected-tag"], [3, "value"], [1, "checkbox-item"], ["type", "checkbox", 3, "change", "value", "checked"]], template: function RdvFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 2);
      \u0275\u0275listener("click", function RdvFormComponent_Template_button_click_4_listener() {
        return ctx.router.navigate(["/charge/rdv"]);
      });
      \u0275\u0275text(5, "\u2190 Retour");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, RdvFormComponent_div_6_Template, 2, 1, "div", 3);
      \u0275\u0275elementStart(7, "form", 4);
      \u0275\u0275listener("ngSubmit", function RdvFormComponent_Template_form_ngSubmit_7_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(8, "div", 5)(9, "div", 6)(10, "label");
      \u0275\u0275text(11, "Tiers *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function RdvFormComponent_Template_input_ngModelChange_12_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.tiersQuery, $event) || (ctx.tiersQuery = $event);
        return $event;
      });
      \u0275\u0275listener("input", function RdvFormComponent_Template_input_input_12_listener() {
        return ctx.searchTiers();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(13, RdvFormComponent_ul_13_Template, 2, 1, "ul", 8)(14, RdvFormComponent_div_14_Template, 2, 1, "div", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "div", 6)(16, "label");
      \u0275\u0275text(17, "Agence *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "select", 10);
      \u0275\u0275twoWayListener("ngModelChange", function RdvFormComponent_Template_select_ngModelChange_18_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.agenceId, $event) || (ctx.form.agenceId = $event);
        return $event;
      });
      \u0275\u0275elementStart(19, "option", 11);
      \u0275\u0275text(20, "-- S\xE9lectionner --");
      \u0275\u0275elementEnd();
      \u0275\u0275template(21, RdvFormComponent_option_21_Template, 2, 2, "option", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(22, "div", 5)(23, "div", 6)(24, "label");
      \u0275\u0275text(25, "Date d'entretien *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "input", 13);
      \u0275\u0275twoWayListener("ngModelChange", function RdvFormComponent_Template_input_ngModelChange_26_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.dateEntretient, $event) || (ctx.form.dateEntretient = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "div", 6)(28, "label");
      \u0275\u0275text(29, "Lieu *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function RdvFormComponent_Template_input_ngModelChange_30_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.lieu, $event) || (ctx.form.lieu = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "div", 5)(32, "div", 6)(33, "label");
      \u0275\u0275text(34, "Heure d\xE9but *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function RdvFormComponent_Template_input_ngModelChange_35_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.heureDebut, $event) || (ctx.form.heureDebut = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 6)(37, "label");
      \u0275\u0275text(38, "Heure fin *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "input", 16);
      \u0275\u0275twoWayListener("ngModelChange", function RdvFormComponent_Template_input_ngModelChange_39_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.heureFin, $event) || (ctx.form.heureFin = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(40, RdvFormComponent_div_40_Template, 2, 1, "div", 9);
      \u0275\u0275elementStart(41, "div", 6)(42, "label");
      \u0275\u0275text(43, "Objets d'entretien");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 17);
      \u0275\u0275template(45, RdvFormComponent_label_45_Template, 3, 3, "label", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "div", 6)(47, "label");
      \u0275\u0275text(48, "Commentaire");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "textarea", 19);
      \u0275\u0275twoWayListener("ngModelChange", function RdvFormComponent_Template_textarea_ngModelChange_49_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.form.commentaire, $event) || (ctx.form.commentaire = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(50, "div", 20)(51, "button", 21);
      \u0275\u0275listener("click", function RdvFormComponent_Template_button_click_51_listener() {
        return ctx.router.navigate(["/charge/rdv"]);
      });
      \u0275\u0275text(52, "Abandonner");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "button", 22);
      \u0275\u0275text(54);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.isEdit ? "Modifier le RDV" : "Nouveau RDV");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.errorMsg);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.tiersQuery);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.tiersSuggestions.length > 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.selectedTiers);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.agenceId);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.agences);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.dateEntretient);
      \u0275\u0275property("min", ctx.today);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.lieu);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.heureDebut);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.heureFin);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.calculatedDuree > 0);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.objets);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.form.commentaire);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.saving);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.saving ? "Enregistrement\u2026" : ctx.isEdit ? "Modifier" : "Cr\xE9er le RDV", " ");
    }
  }, dependencies: [NgForOf, NgIf, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RdvFormComponent, [{
    type: Component,
    args: [{
      selector: "app-rdv-form",
      standalone: true,
      imports: [NgForOf, NgIf, FormsModule],
      template: `
    <div class="page">
      <div class="page-header">
        <h2>{{ isEdit ? 'Modifier le RDV' : 'Nouveau RDV' }}</h2>
        <button class="btn btn-secondary" (click)="router.navigate(['/charge/rdv'])">\u2190 Retour</button>
      </div>

      <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>

      <form class="form-card" (ngSubmit)="onSubmit()">
        <div class="form-row">
          <div class="form-group">
            <label>Tiers *</label>
            <input type="text" [(ngModel)]="tiersQuery" name="tiersQuery"
                   class="form-control" placeholder="Rechercher un tiers\u2026" (input)="searchTiers()" />
            <ul class="dropdown" *ngIf="tiersSuggestions.length > 0">
              <li *ngFor="let t of tiersSuggestions" (click)="selectTiers(t)">
                {{ t.reference }} \u2014 {{ t.nom }}
              </li>
            </ul>
            <div class="selected-tag" *ngIf="selectedTiers">\u2713 {{ selectedTiers.nom }}</div>
          </div>
          <div class="form-group">
            <label>Agence *</label>
            <select [(ngModel)]="form.agenceId" name="agenceId" class="form-control" required>
              <option [ngValue]="null">-- S\xE9lectionner --</option>
              <option *ngFor="let a of agences" [value]="a.id">{{ a.nom }}</option>
            </select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Date d'entretien *</label>
          <input type="date" [(ngModel)]="form.dateEntretient" name="date" class="form-control" [min]="today" required />
          </div>
          <div class="form-group">
            <label>Lieu *</label>
          <input type="text" [(ngModel)]="form.lieu" name="lieu" class="form-control" maxlength="80" required />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Heure d\xE9but *</label>
            <input type="datetime-local" [(ngModel)]="form.heureDebut" name="debut" class="form-control" required />
          </div>
          <div class="form-group">
            <label>Heure fin *</label>
            <input type="datetime-local" [(ngModel)]="form.heureFin" name="fin" class="form-control" required />
          </div>
        </div>
        <div class="selected-tag" *ngIf="calculatedDuree > 0">Duree calculee: {{ calculatedDuree }} minutes</div>

        <div class="form-group">
          <label>Objets d'entretien</label>
          <div class="checkbox-list">
            <label *ngFor="let o of objets" class="checkbox-item">
              <input type="checkbox" [value]="o.id"
                     [checked]="isObjetSelected(o.id)"
                     (change)="toggleObjet(o.id, $event)" />
              {{ o.libelle }}
            </label>
          </div>
        </div>

        <div class="form-group">
          <label>Commentaire</label>
          <textarea [(ngModel)]="form.commentaire" name="commentaire"
                    class="form-control" rows="3"></textarea>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-secondary"
                  (click)="router.navigate(['/charge/rdv'])">Abandonner</button>
          <button type="submit" class="btn btn-primary" [disabled]="saving">
            {{ saving ? 'Enregistrement\u2026' : (isEdit ? 'Modifier' : 'Cr\xE9er le RDV') }}
          </button>
        </div>
      </form>
    </div>
  `
    }]
  }], () => [{ type: ApiService }, { type: AuthService }, { type: ActivatedRoute }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RdvFormComponent, { className: "RdvFormComponent", filePath: "src/app/features/charge/rdv-form/rdv-form.component.ts", lineNumber: 98 });
})();
export {
  RdvFormComponent
};
//# sourceMappingURL=chunk-4HFKHNAT.js.map
