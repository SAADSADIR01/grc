import {
  TableComponent
} from "./chunk-YGBDML65.js";
import {
  ApiService
} from "./chunk-TFSJFYPT.js";
import "./chunk-WFG5M7Y3.js";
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

// src/app/features/admin/cr-list/cr-list-admin.component.ts
var CrListAdminComponent = class _CrListAdminComponent {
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
  static \u0275fac = function CrListAdminComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CrListAdminComponent)(\u0275\u0275directiveInject(ApiService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CrListAdminComponent, selectors: [["app-cr-list-admin"]], decls: 5, vars: 3, consts: [[1, "page"], [1, "page-header"], ["emptyMessage", "Aucun compte-rendu trouv\xE9", 3, "columns", "data", "loading"]], template: function CrListAdminComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Tous les Comptes-rendus");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(4, "app-table", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("columns", ctx.columns)("data", ctx.tableData)("loading", ctx.loading);
    }
  }, dependencies: [TableComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CrListAdminComponent, [{
    type: Component,
    args: [{ selector: "app-cr-list-admin", standalone: true, imports: [TableComponent], template: '<div class="page">\n  <div class="page-header">\n    <h2>Tous les Comptes-rendus</h2>\n  </div>\n  <app-table\n    [columns]="columns"\n    [data]="tableData"\n    [loading]="loading"\n    emptyMessage="Aucun compte-rendu trouv\xE9">\n  </app-table>\n</div>\n' }]
  }], () => [{ type: ApiService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CrListAdminComponent, { className: "CrListAdminComponent", filePath: "src/app/features/admin/cr-list/cr-list-admin.component.ts", lineNumber: 12 });
})();
export {
  CrListAdminComponent
};
//# sourceMappingURL=chunk-ZLCEN6KF.js.map
