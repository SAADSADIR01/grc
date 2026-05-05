import {
  SidebarComponent
} from "./chunk-C5EMNMIT.js";
import "./chunk-HANQ2LMG.js";
import {
  RouterOutlet
} from "./chunk-OXFR7NZZ.js";
import "./chunk-ZW3FD4EU.js";
import "./chunk-WFG5M7Y3.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart
} from "./chunk-EZB3N4GC.js";

// src/app/features/charge/charge.component.ts
var ChargeComponent = class _ChargeComponent {
  static \u0275fac = function ChargeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ChargeComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChargeComponent, selectors: [["app-charge"]], decls: 4, vars: 0, consts: [[1, "app-shell"], [1, "main-content"]], template: function ChargeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-sidebar");
      \u0275\u0275elementStart(2, "main", 1);
      \u0275\u0275element(3, "router-outlet");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [RouterOutlet, SidebarComponent], styles: ["\n.app-shell[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  background: var(--bg, #1a1a2e);\n}\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=charge.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChargeComponent, [{
    type: Component,
    args: [{ selector: "app-charge", standalone: true, imports: [RouterOutlet, SidebarComponent], template: `
    <div class="app-shell">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `, styles: ["/* angular:styles/component:css;e3ef075284bc2ea64320d0fbd814a46cd0fca9ff7a446dce2947bf778966110d;C:/Users/SAAD/Desktop/GRC_CR/frontend/src/app/features/charge/charge.component.ts */\n.app-shell {\n  display: flex;\n  min-height: 100vh;\n  background: var(--bg, #1a1a2e);\n}\n.main-content {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=charge.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChargeComponent, { className: "ChargeComponent", filePath: "src/app/features/charge/charge.component.ts", lineNumber: 22 });
})();

// src/app/features/charge/charge.routes.ts
var CHARGE_ROUTES = [
  {
    path: "",
    component: ChargeComponent,
    children: [
      { path: "", redirectTo: "rdv", pathMatch: "full" },
      {
        path: "rdv",
        loadComponent: () => import("./chunk-W4IULXZ5.js").then((m) => m.RdvListComponent)
      },
      {
        path: "rdv/new",
        loadComponent: () => import("./chunk-4HFKHNAT.js").then((m) => m.RdvFormComponent)
      },
      {
        path: "rdv/:id/edit",
        loadComponent: () => import("./chunk-4HFKHNAT.js").then((m) => m.RdvFormComponent)
      },
      {
        path: "cr/new/:rdvId",
        loadComponent: () => import("./chunk-PGKBVS7L.js").then((m) => m.CrFormComponent)
      },
      {
        path: "cr/:idRdv",
        loadComponent: () => import("./chunk-PGKBVS7L.js").then((m) => m.CrFormComponent)
      },
      {
        path: "tiers",
        loadComponent: () => import("./chunk-Q46AEIJO.js").then((m) => m.TiersSearchComponent)
      }
    ]
  }
];
export {
  CHARGE_ROUTES
};
//# sourceMappingURL=chunk-NSXEDVAW.js.map
