import {
  FormsModule
} from "./chunk-L3N7EAQ6.js";
import {
  TableComponent
} from "./chunk-YGBDML65.js";
import {
  ApiService
} from "./chunk-TFSJFYPT.js";
import {
  CommonModule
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
  ɵɵproperty,
  ɵɵtext
} from "./chunk-EZB3N4GC.js";

// src/app/features/directeur/cr-rattaches/cr-rattaches.component.ts
var CrRattachesComponent = class _CrRattachesComponent {
  api;
  crList = [];
  loading = false;
  columns = [
    { key: "rendezVous.dateEntretient", label: "Date RDV", type: "date" },
    { key: "rendezVous.tiers.nom", label: "Tiers" },
    { key: "rendezVous.user.username", label: "Charg\xE9" },
    { key: "statut", label: "Statut CR", type: "badge" },
    { key: "dateCreation", label: "Cr\xE9\xE9 le", type: "date" }
  ];
  constructor(api) {
    this.api = api;
  }
  ngOnInit() {
    this.loading = true;
    this.api.get("admin/cr").subscribe({
      next: (d) => {
        this.crList = d;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  get tableData() {
    return this.crList;
  }
  static \u0275fac = function CrRattachesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CrRattachesComponent)(\u0275\u0275directiveInject(ApiService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CrRattachesComponent, selectors: [["app-cr-rattaches"]], decls: 5, vars: 3, consts: [[1, "page"], [1, "page-header"], ["emptyMessage", "Aucun compte-rendu trouv\xE9", 3, "columns", "data", "loading"]], template: function CrRattachesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "CR rattach\xE9s \xE0 l'agence");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(4, "app-table", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.tableData)("loading", ctx.loading);
    }
  }, dependencies: [CommonModule, FormsModule, TableComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CrRattachesComponent, [{
    type: Component,
    args: [{
      selector: "app-cr-rattaches",
      standalone: true,
      imports: [CommonModule, FormsModule, TableComponent],
      template: `
    <div class="page">
      <div class="page-header">
        <h2>CR rattach\xE9s \xE0 l'agence</h2>
      </div>
      <app-table [columns]="columns" [data]="tableData" [loading]="loading"
                 emptyMessage="Aucun compte-rendu trouv\xE9">
      </app-table>
    </div>
  `
    }]
  }], () => [{ type: ApiService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CrRattachesComponent, { className: "CrRattachesComponent", filePath: "src/app/features/directeur/cr-rattaches/cr-rattaches.component.ts", lineNumber: 23 });
})();
export {
  CrRattachesComponent
};
//# sourceMappingURL=chunk-FUCMKBQO.js.map
