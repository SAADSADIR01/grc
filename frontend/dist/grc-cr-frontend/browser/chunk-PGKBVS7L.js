import {
  ActivatedRoute,
  Router
} from "./chunk-OXFR7NZZ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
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
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZB3N4GC.js";

// src/app/features/charge/cr-form/cr-form.component.ts
function CrFormComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.errorMsg);
  }
}
function CrFormComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 22);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.successMsg);
  }
}
function CrFormComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24)(2, "div", 25)(3, "span", 26);
    \u0275\u0275text(4, "Tiers :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 25)(8, "span", 26);
    \u0275\u0275text(9, "Date :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 25)(13, "span", 26);
    \u0275\u0275text(14, "Lieu :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 25)(18, "span", 26);
    \u0275\u0275text(19, "Charg\xE9 :");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "span");
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.rdv.tiers == null ? null : ctx_r0.rdv.tiers.nom);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.rdv.dateEntretient);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.rdv.lieu);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", ctx_r0.rdv.user == null ? null : ctx_r0.rdv.user.nom, " ", ctx_r0.rdv.user == null ? null : ctx_r0.rdv.user.prenom);
  }
}
function CrFormComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "span", 28);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function CrFormComponent_div_17_Template_input_ngModelChange_3_listener($event) {
      const p_r3 = \u0275\u0275restoreView(_r2).$implicit;
      \u0275\u0275twoWayBindingSet(p_r3.libelle, $event) || (p_r3.libelle = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 30);
    \u0275\u0275listener("click", function CrFormComponent_div_17_Template_button_click_4_listener() {
      const i_r4 = \u0275\u0275restoreView(_r2).index;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.removePoint(i_r4));
    });
    \u0275\u0275text(5, "\u2715");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r3 = ctx.$implicit;
    const i_r4 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r4 + 1);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", p_r3.libelle);
    \u0275\u0275property("name", "poj_" + i_r4);
  }
}
function CrFormComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31);
    \u0275\u0275text(1, "Aucun point ajout\xE9");
    \u0275\u0275elementEnd();
  }
}
function CrFormComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "label");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function CrFormComponent_div_22_Template_input_ngModelChange_3_listener($event) {
      const opp_r6 = \u0275\u0275restoreView(_r5).$implicit;
      \u0275\u0275twoWayBindingSet(opp_r6.valeur, $event) || (opp_r6.valeur = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const opp_r6 = ctx.$implicit;
    const i_r7 = ctx.index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(opp_r6.label);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", opp_r6.valeur);
    \u0275\u0275property("name", "opp_" + i_r7);
  }
}
var CrFormComponent = class _CrFormComponent {
  api;
  route;
  router;
  isEdit = false;
  crId = null;
  rdvId = null;
  rdv = null;
  saving = false;
  errorMsg = "";
  successMsg = "";
  points = [];
  dateProchaineRdv = "";
  resultats = "";
  opportunites = [
    { label: "Cr\xE9dit immobilier", valeur: "" },
    { label: "Cr\xE9dit consommation", valeur: "" },
    { label: "\xC9pargne / Assurance vie", valeur: "" },
    { label: "Assurance IARD", valeur: "" },
    { label: "Pr\xE9voyance", valeur: "" },
    { label: "Retraite", valeur: "" },
    { label: "Bourse / Titres", valeur: "" },
    { label: "Mon\xE9tique", valeur: "" },
    { label: "Package bancaire", valeur: "" },
    { label: "Services digitaux", valeur: "" },
    { label: "Financement professionnel", valeur: "" },
    { label: "Gestion de patrimoine", valeur: "" },
    { label: "Autre", valeur: "" }
  ];
  constructor(api, route, router) {
    this.api = api;
    this.route = route;
    this.router = router;
  }
  ngOnInit() {
    const rdvIdParam = this.route.snapshot.paramMap.get("rdvId");
    const idParam = this.route.snapshot.paramMap.get("idRdv");
    if (rdvIdParam) {
      this.rdvId = +rdvIdParam;
      this.loadRdv(this.rdvId);
    }
    if (idParam && !rdvIdParam) {
      this.rdvId = +idParam;
      this.loadRdv(this.rdvId);
      this.api.get(`charge/cr/rdv/${this.rdvId}`).subscribe({
        next: (cr) => {
          this.isEdit = true;
          this.crId = cr.id ?? null;
          this.points = cr.pointsOrdreDuJour ?? [];
          this.dateProchaineRdv = cr.dateProchaineRdv ?? "";
          const contenu = cr.contenu ? JSON.parse(cr.contenu) : {};
          this.opportunites.forEach((o) => {
            o.valeur = contenu[o.label] ?? "";
          });
          this.resultats = contenu["resultats"] ?? "";
        },
        error: () => {
          this.isEdit = false;
        }
      });
    }
  }
  loadRdv(id) {
    this.api.get(`charge/rdv/${id}`).subscribe((r) => this.rdv = r);
  }
  loadCr(id) {
    this.api.get(`charge/cr/${id}`).subscribe((cr) => {
      this.rdvId = cr.rdvId;
      if (cr.rdvId)
        this.loadRdv(cr.rdvId);
      this.points = cr.pointsOrdreDuJour ?? [];
      this.dateProchaineRdv = cr.dateProchaineRdv ?? "";
      const contenu = cr.contenu ? JSON.parse(cr.contenu) : {};
      this.opportunites.forEach((o) => {
        o.valeur = contenu[o.label] ?? "";
      });
      this.resultats = contenu["resultats"] ?? "";
    });
  }
  addPoint() {
    this.points.push({ libelle: "", ordre: this.points.length + 1 });
  }
  removePoint(i) {
    this.points.splice(i, 1);
    this.points.forEach((p, idx) => p.ordre = idx + 1);
  }
  save(valider) {
    if (valider && !window.confirm("Confirmer la validation du compte-rendu ?"))
      return;
    this.saving = true;
    this.errorMsg = "";
    this.successMsg = "";
    const contenu = { resultats: this.resultats };
    this.opportunites.forEach((o) => {
      if (o.valeur)
        contenu[o.label] = o.valeur;
    });
    const payload = {
      rdvId: this.rdvId,
      contenu: JSON.stringify(contenu),
      statut: valider ? "VALIDE" : "EN_COURS",
      dateProchaineRdv: this.dateProchaineRdv || void 0,
      pointsOrdreDuJour: this.points.filter((p) => p.libelle.trim())
    };
    const req$ = this.isEdit ? this.api.put(`charge/cr/${this.crId}`, payload) : this.api.post("charge/cr", payload);
    req$.subscribe({
      next: (cr) => {
        this.saving = false;
        if (valider) {
          this.successMsg = cr.createNextRdv ? "\u2705 CR valid\xE9. Un prochain RDV a \xE9t\xE9 planifi\xE9." : "\u2705 CR valid\xE9 avec succ\xE8s.";
          if (cr.createNextRdv) {
            setTimeout(() => this.router.navigate(["/charge/rdv/new"], { queryParams: { dateProchaineRdv: this.dateProchaineRdv, tiersId: this.rdv?.tiers?.id } }), 1500);
          }
        } else {
          this.successMsg = "Brouillon sauvegard\xE9.";
          if (!this.isEdit) {
            this.isEdit = true;
            this.crId = cr.id ?? null;
          }
        }
      },
      error: (err) => {
        this.saving = false;
        this.errorMsg = err?.error?.error ?? "Une erreur est survenue";
      }
    });
  }
  static \u0275fac = function CrFormComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CrFormComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CrFormComponent, selectors: [["app-cr-form"]], decls: 42, vars: 11, consts: [[1, "page"], [1, "page-header"], [1, "btn", "btn-secondary", 3, "click"], ["class", "error-msg", 4, "ngIf"], ["class", "success-msg", 4, "ngIf"], ["class", "cr-card", 4, "ngIf"], [3, "ngSubmit"], [1, "section"], [1, "section-header"], ["type", "button", 1, "btn", "btn-sm", "btn-success", 3, "click"], [1, "poj-list"], ["class", "poj-item", 4, "ngFor", "ngForOf"], ["class", "empty-poj", 4, "ngIf"], ["class", "form-group", 4, "ngFor", "ngForOf"], [1, "form-group"], ["name", "resultats", "rows", "5", "placeholder", "Saisir les r\xE9sultats et actions d\xE9cid\xE9es\u2026", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "dateProchain", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-actions"], ["type", "button", 1, "btn", "btn-secondary", 3, "click"], ["type", "button", 1, "btn", "btn-secondary", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-success", 3, "click", "disabled"], [1, "error-msg"], [1, "success-msg"], [1, "cr-card"], [1, "cr-header"], [1, "info-row"], [1, "label"], [1, "poj-item"], [1, "poj-num"], ["type", "text", "placeholder", "Libell\xE9 du point", 1, "form-control", 3, "ngModelChange", "ngModel", "name"], ["type", "button", 1, "btn", "btn-sm", "btn-danger", 3, "click"], [1, "empty-poj"], ["type", "text", 1, "form-control", 3, "ngModelChange", "ngModel", "name"]], template: function CrFormComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 2);
      \u0275\u0275listener("click", function CrFormComponent_Template_button_click_4_listener() {
        return ctx.router.navigate(["/charge/rdv"]);
      });
      \u0275\u0275text(5, "\u2190 Retour");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, CrFormComponent_div_6_Template, 2, 1, "div", 3)(7, CrFormComponent_div_7_Template, 2, 1, "div", 4)(8, CrFormComponent_div_8_Template, 22, 5, "div", 5);
      \u0275\u0275elementStart(9, "form", 6);
      \u0275\u0275listener("ngSubmit", function CrFormComponent_Template_form_ngSubmit_9_listener() {
        return ctx.save(false);
      });
      \u0275\u0275elementStart(10, "div", 7)(11, "div", 8)(12, "h3");
      \u0275\u0275text(13, "Points d'ordre du jour");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 9);
      \u0275\u0275listener("click", function CrFormComponent_Template_button_click_14_listener() {
        return ctx.addPoint();
      });
      \u0275\u0275text(15, "+ Ajouter");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 10);
      \u0275\u0275template(17, CrFormComponent_div_17_Template, 6, 3, "div", 11)(18, CrFormComponent_div_18_Template, 2, 0, "div", 12);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "div", 7)(20, "h3");
      \u0275\u0275text(21, "Opportunit\xE9s d\xE9tect\xE9es");
      \u0275\u0275elementEnd();
      \u0275\u0275template(22, CrFormComponent_div_22_Template, 4, 3, "div", 13);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "div", 7)(24, "h3");
      \u0275\u0275text(25, "R\xE9sultats de l'entretien");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "div", 14)(27, "label");
      \u0275\u0275text(28, "Synth\xE8se / R\xE9sultats");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "textarea", 15);
      \u0275\u0275twoWayListener("ngModelChange", function CrFormComponent_Template_textarea_ngModelChange_29_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.resultats, $event) || (ctx.resultats = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "div", 7)(31, "div", 14)(32, "label");
      \u0275\u0275text(33, "Date du prochain RDV");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "input", 16);
      \u0275\u0275twoWayListener("ngModelChange", function CrFormComponent_Template_input_ngModelChange_34_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dateProchaineRdv, $event) || (ctx.dateProchaineRdv = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(35, "div", 17)(36, "button", 18);
      \u0275\u0275listener("click", function CrFormComponent_Template_button_click_36_listener() {
        return ctx.router.navigate(["/charge/rdv"]);
      });
      \u0275\u0275text(37, "Abandonner");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "button", 19);
      \u0275\u0275listener("click", function CrFormComponent_Template_button_click_38_listener() {
        return ctx.save(false);
      });
      \u0275\u0275text(39, " \u{1F4BE} Sauvegarder (brouillon) ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "button", 20);
      \u0275\u0275listener("click", function CrFormComponent_Template_button_click_40_listener() {
        return ctx.save(true);
      });
      \u0275\u0275text(41, " \u2705 Valider le CR ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.isEdit ? "\xC9diter le CR" : "Nouveau Compte-Rendu");
      \u0275\u0275advance(3);
      \u0275\u0275property("ngIf", ctx.errorMsg);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.successMsg);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.rdv);
      \u0275\u0275advance(9);
      \u0275\u0275property("ngForOf", ctx.points);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.points.length === 0);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.opportunites);
      \u0275\u0275advance(7);
      \u0275\u0275twoWayProperty("ngModel", ctx.resultats);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.dateProchaineRdv);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.saving);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.saving);
    }
  }, dependencies: [NgForOf, NgIf, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], styles: ["\n.cr-card[_ngcontent-%COMP%] {\n  background: var(--card, #16213e);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  padding: 16px;\n  margin-bottom: 24px;\n}\n.cr-header[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.info-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n.label[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.5);\n  min-width: 70px;\n}\n.section[_ngcontent-%COMP%] {\n  background: var(--card, #16213e);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  padding: 20px;\n  margin-bottom: 20px;\n}\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 16px;\n}\nh3[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 1rem;\n}\n.poj-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.poj-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.poj-num[_ngcontent-%COMP%] {\n  min-width: 24px;\n  color: var(--accent, #e94560);\n  font-weight: 600;\n}\n.empty-poj[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.3);\n  font-size: 0.9rem;\n  padding: 8px 0;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n}\n.error-msg[_ngcontent-%COMP%] {\n  background: rgba(233, 69, 96, 0.15);\n  border: 1px solid rgba(233, 69, 96, 0.4);\n  color: #e94560;\n  padding: 10px 14px;\n  border-radius: 6px;\n  margin-bottom: 16px;\n}\n.success-msg[_ngcontent-%COMP%] {\n  background: rgba(39, 174, 96, 0.15);\n  border: 1px solid rgba(39, 174, 96, 0.4);\n  color: #2ecc71;\n  padding: 10px 14px;\n  border-radius: 6px;\n  margin-bottom: 16px;\n}\n.btn-sm[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  font-size: 0.8rem;\n}\n/*# sourceMappingURL=cr-form.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CrFormComponent, [{
    type: Component,
    args: [{ selector: "app-cr-form", standalone: true, imports: [NgForOf, NgIf, FormsModule], template: `
    <div class="page">
      <div class="page-header">
        <h2>{{ isEdit ? '\xC9diter le CR' : 'Nouveau Compte-Rendu' }}</h2>
        <button class="btn btn-secondary" (click)="router.navigate(['/charge/rdv'])">\u2190 Retour</button>
      </div>

      <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>
      <div class="success-msg" *ngIf="successMsg">{{ successMsg }}</div>

      <div class="cr-card" *ngIf="rdv">
        <div class="cr-header">
          <div class="info-row">
            <span class="label">Tiers :</span>
            <span>{{ rdv.tiers?.nom }}</span>
          </div>
          <div class="info-row">
            <span class="label">Date :</span>
            <span>{{ rdv.dateEntretient }}</span>
          </div>
          <div class="info-row">
            <span class="label">Lieu :</span>
            <span>{{ rdv.lieu }}</span>
          </div>
          <div class="info-row">
            <span class="label">Charg\xE9 :</span>
            <span>{{ rdv.user?.nom }} {{ rdv.user?.prenom }}</span>
          </div>
        </div>
      </div>

      <form (ngSubmit)="save(false)">
        <!-- Points d'ordre du jour -->
        <div class="section">
          <div class="section-header">
            <h3>Points d'ordre du jour</h3>
            <button type="button" class="btn btn-sm btn-success" (click)="addPoint()">+ Ajouter</button>
          </div>
          <div class="poj-list">
            <div class="poj-item" *ngFor="let p of points; let i = index">
              <span class="poj-num">{{ i + 1 }}</span>
              <input type="text" [(ngModel)]="p.libelle" [name]="'poj_' + i"
                     class="form-control" placeholder="Libell\xE9 du point" />
              <button type="button" class="btn btn-sm btn-danger" (click)="removePoint(i)">\u2715</button>
            </div>
            <div class="empty-poj" *ngIf="points.length === 0">Aucun point ajout\xE9</div>
          </div>
        </div>

        <!-- Opportunit\xE9s (13 lignes) -->
        <div class="section">
          <h3>Opportunit\xE9s d\xE9tect\xE9es</h3>
          <div class="form-group" *ngFor="let opp of opportunites; let i = index">
            <label>{{ opp.label }}</label>
            <input type="text" [(ngModel)]="opp.valeur" [name]="'opp_' + i" class="form-control" />
          </div>
        </div>

        <!-- R\xE9sultats -->
        <div class="section">
          <h3>R\xE9sultats de l'entretien</h3>
          <div class="form-group">
            <label>Synth\xE8se / R\xE9sultats</label>
            <textarea [(ngModel)]="resultats" name="resultats" class="form-control" rows="5"
                      placeholder="Saisir les r\xE9sultats et actions d\xE9cid\xE9es\u2026"></textarea>
          </div>
        </div>

        <!-- Date prochain RDV -->
        <div class="section">
          <div class="form-group">
            <label>Date du prochain RDV</label>
            <input type="date" [(ngModel)]="dateProchaineRdv" name="dateProchain" class="form-control" />
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-secondary" (click)="router.navigate(['/charge/rdv'])">Abandonner</button>
          <button type="button" class="btn btn-secondary" (click)="save(false)" [disabled]="saving">
            \u{1F4BE} Sauvegarder (brouillon)
          </button>
          <button type="button" class="btn btn-success" (click)="save(true)" [disabled]="saving">
            \u2705 Valider le CR
          </button>
        </div>
      </form>
    </div>
  `, styles: ["/* angular:styles/component:css;a4d503eb7dfe9ffdb2957421750bfd4fc9c665fffe04fc672028a31946a34aab;C:/Users/SAAD/Desktop/GRC_CR/frontend/src/app/features/charge/cr-form/cr-form.component.ts */\n.cr-card {\n  background: var(--card, #16213e);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  padding: 16px;\n  margin-bottom: 24px;\n}\n.cr-header {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.info-row {\n  display: flex;\n  gap: 8px;\n}\n.label {\n  color: rgba(255, 255, 255, 0.5);\n  min-width: 70px;\n}\n.section {\n  background: var(--card, #16213e);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  border-radius: 8px;\n  padding: 20px;\n  margin-bottom: 20px;\n}\n.section-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 16px;\n}\nh3 {\n  margin: 0 0 16px;\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 1rem;\n}\n.poj-list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.poj-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.poj-num {\n  min-width: 24px;\n  color: var(--accent, #e94560);\n  font-weight: 600;\n}\n.empty-poj {\n  color: rgba(255, 255, 255, 0.3);\n  font-size: 0.9rem;\n  padding: 8px 0;\n}\n.form-actions {\n  display: flex;\n  gap: 12px;\n  justify-content: flex-end;\n}\n.error-msg {\n  background: rgba(233, 69, 96, 0.15);\n  border: 1px solid rgba(233, 69, 96, 0.4);\n  color: #e94560;\n  padding: 10px 14px;\n  border-radius: 6px;\n  margin-bottom: 16px;\n}\n.success-msg {\n  background: rgba(39, 174, 96, 0.15);\n  border: 1px solid rgba(39, 174, 96, 0.4);\n  color: #2ecc71;\n  padding: 10px 14px;\n  border-radius: 6px;\n  margin-bottom: 16px;\n}\n.btn-sm {\n  padding: 4px 10px;\n  font-size: 0.8rem;\n}\n/*# sourceMappingURL=cr-form.component.css.map */\n"] }]
  }], () => [{ type: ApiService }, { type: ActivatedRoute }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CrFormComponent, { className: "CrFormComponent", filePath: "src/app/features/charge/cr-form/cr-form.component.ts", lineNumber: 119 });
})();
export {
  CrFormComponent
};
//# sourceMappingURL=chunk-PGKBVS7L.js.map
