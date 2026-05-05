import {
  Router
} from "./chunk-OXFR7NZZ.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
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
  ɵɵelement,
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
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-EZB3N4GC.js";

// src/app/features/charge/tiers-search/tiers-search.component.ts
function TiersSearchComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, "Aucun tiers trouv\xE9.");
    \u0275\u0275elementEnd();
  }
}
function TiersSearchComponent_div_10_tr_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "button", 12);
    \u0275\u0275listener("click", function TiersSearchComponent_div_10_tr_12_Template_button_click_8_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.selectAndCreate(t_r2));
    });
    \u0275\u0275text(9, "Creer RDV");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2.reference);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2.nom);
  }
}
function TiersSearchComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "table", 10)(2, "thead")(3, "tr")(4, "th");
    \u0275\u0275text(5, "ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Reference");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Nom");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "th");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "tbody");
    \u0275\u0275template(12, TiersSearchComponent_div_10_tr_12_Template, 10, 3, "tr", 11);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275property("ngForOf", ctx_r2.results);
  }
}
var TiersSearchComponent = class _TiersSearchComponent {
  api;
  router;
  nomOuRaisonSociale = "";
  idTiers = "";
  results = [];
  searched = false;
  constructor(api, router) {
    this.api = api;
    this.router = router;
  }
  search() {
    const query = this.idTiers.trim() || this.nomOuRaisonSociale.trim();
    if (query.length < 2)
      return;
    this.api.get("charge/tiers/search", { q: query }).subscribe((d) => {
      this.results = d;
      this.searched = true;
    });
  }
  selectAndCreate(tiers) {
    this.router.navigate(["/charge/rdv/new"], { queryParams: { tiersId: tiers.id } });
  }
  static \u0275fac = function TiersSearchComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TiersSearchComponent)(\u0275\u0275directiveInject(ApiService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TiersSearchComponent, selectors: [["app-tiers-search"]], decls: 11, vars: 5, consts: [[1, "page"], [1, "page-header"], [1, "search-bar"], ["type", "text", "placeholder", "Nom / raison sociale", 1, "form-control", 3, "ngModelChange", "keyup.enter", "ngModel"], ["type", "text", "placeholder", "ID tiers", 1, "form-control", 3, "ngModelChange", "keyup.enter", "ngModel"], [1, "btn", "btn-primary", 3, "click", "disabled"], ["class", "empty", 4, "ngIf"], ["class", "table-wrap", 4, "ngIf"], [1, "empty"], [1, "table-wrap"], [1, "tiers-table"], [4, "ngFor", "ngForOf"], [1, "btn", "btn-sm", "btn-primary", 3, "click"]], template: function TiersSearchComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Recherche Tiers");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "div", 2)(5, "input", 3);
      \u0275\u0275twoWayListener("ngModelChange", function TiersSearchComponent_Template_input_ngModelChange_5_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.nomOuRaisonSociale, $event) || (ctx.nomOuRaisonSociale = $event);
        return $event;
      });
      \u0275\u0275listener("keyup.enter", function TiersSearchComponent_Template_input_keyup_enter_5_listener() {
        return ctx.search();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "input", 4);
      \u0275\u0275twoWayListener("ngModelChange", function TiersSearchComponent_Template_input_ngModelChange_6_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.idTiers, $event) || (ctx.idTiers = $event);
        return $event;
      });
      \u0275\u0275listener("keyup.enter", function TiersSearchComponent_Template_input_keyup_enter_6_listener() {
        return ctx.search();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 5);
      \u0275\u0275listener("click", function TiersSearchComponent_Template_button_click_7_listener() {
        return ctx.search();
      });
      \u0275\u0275text(8, " \u{1F50D} Rechercher ");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(9, TiersSearchComponent_div_9_Template, 2, 0, "div", 6)(10, TiersSearchComponent_div_10_Template, 13, 1, "div", 7);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.nomOuRaisonSociale);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.idTiers);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", (ctx.nomOuRaisonSociale + ctx.idTiers).trim().length < 2);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", ctx.searched && ctx.results.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.results.length > 0);
    }
  }, dependencies: [NgForOf, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n.search-bar[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 220px auto;\n  gap: 12px;\n  margin-bottom: 24px;\n}\n.tiers-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n.tiers-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], \n.tiers-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  padding: 10px;\n  text-align: left;\n}\n.btn-sm[_ngcontent-%COMP%] {\n  padding: 4px 10px;\n  font-size: 0.8rem;\n}\n.empty[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.4);\n  text-align: center;\n  padding: 32px;\n}\n/*# sourceMappingURL=tiers-search.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TiersSearchComponent, [{
    type: Component,
    args: [{ selector: "app-tiers-search", standalone: true, imports: [NgForOf, NgIf, FormsModule], template: `
    <div class="page">
      <div class="page-header"><h2>Recherche Tiers</h2></div>

      <div class="search-bar">
        <input type="text" [(ngModel)]="nomOuRaisonSociale" class="form-control"
               placeholder="Nom / raison sociale" (keyup.enter)="search()" />
        <input type="text" [(ngModel)]="idTiers" class="form-control"
               placeholder="ID tiers" (keyup.enter)="search()" />
        <button class="btn btn-primary" (click)="search()" [disabled]="(nomOuRaisonSociale + idTiers).trim().length < 2">
          \u{1F50D} Rechercher
        </button>
      </div>

      <div class="empty" *ngIf="searched && results.length === 0">Aucun tiers trouv\xE9.</div>

      <div class="table-wrap" *ngIf="results.length > 0">
        <table class="tiers-table">
          <thead><tr><th>ID</th><th>Reference</th><th>Nom</th><th></th></tr></thead>
          <tbody>
            <tr *ngFor="let t of results">
              <td>{{ t.id }}</td>
              <td>{{ t.reference }}</td>
              <td>{{ t.nom }}</td>
              <td><button class="btn btn-sm btn-primary" (click)="selectAndCreate(t)">Creer RDV</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:css;f6ba5e673a0df281686321536b17c72fb70e3496dfd46370d954fd55f1d5312a;C:/Users/SAAD/Desktop/GRC_CR/frontend/src/app/features/charge/tiers-search/tiers-search.component.ts */\n.search-bar {\n  display: grid;\n  grid-template-columns: 1fr 220px auto;\n  gap: 12px;\n  margin-bottom: 24px;\n}\n.tiers-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.tiers-table th,\n.tiers-table td {\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  padding: 10px;\n  text-align: left;\n}\n.btn-sm {\n  padding: 4px 10px;\n  font-size: 0.8rem;\n}\n.empty {\n  color: rgba(255, 255, 255, 0.4);\n  text-align: center;\n  padding: 32px;\n}\n/*# sourceMappingURL=tiers-search.component.css.map */\n"] }]
  }], () => [{ type: ApiService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TiersSearchComponent, { className: "TiersSearchComponent", filePath: "src/app/features/charge/tiers-search/tiers-search.component.ts", lineNumber: 51 });
})();
export {
  TiersSearchComponent
};
//# sourceMappingURL=chunk-Q46AEIJO.js.map
