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

// src/app/features/directeur/directeur-layout.component.ts
var DirecteurLayoutComponent = class _DirecteurLayoutComponent {
  static \u0275fac = function DirecteurLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DirecteurLayoutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DirecteurLayoutComponent, selectors: [["app-directeur-layout"]], decls: 4, vars: 0, consts: [[1, "app-shell"], [1, "main-content"]], template: function DirecteurLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-sidebar");
      \u0275\u0275elementStart(2, "main", 1);
      \u0275\u0275element(3, "router-outlet");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [RouterOutlet, SidebarComponent], styles: ["\n.app-shell[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  background: var(--bg, #1a1a2e);\n}\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=directeur-layout.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DirecteurLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-directeur-layout", standalone: true, imports: [RouterOutlet, SidebarComponent], template: `
    <div class="app-shell">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `, styles: ["/* angular:styles/component:css;e3ef075284bc2ea64320d0fbd814a46cd0fca9ff7a446dce2947bf778966110d;C:/Users/SAAD/Desktop/GRC_CR/frontend/src/app/features/directeur/directeur-layout.component.ts */\n.app-shell {\n  display: flex;\n  min-height: 100vh;\n  background: var(--bg, #1a1a2e);\n}\n.main-content {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=directeur-layout.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DirecteurLayoutComponent, { className: "DirecteurLayoutComponent", filePath: "src/app/features/directeur/directeur-layout.component.ts", lineNumber: 22 });
})();

// src/app/features/directeur/directeur.routes.ts
var DIRECTEUR_ROUTES = [
  {
    path: "",
    component: DirecteurLayoutComponent,
    children: [
      { path: "", redirectTo: "rdv-collaborateurs", pathMatch: "full" },
      {
        path: "rdv-collaborateurs",
        loadComponent: () => import("./chunk-2GRQWHHI.js").then((m) => m.RdvCollaborateursComponent)
      },
      {
        path: "cr-rattaches",
        loadComponent: () => import("./chunk-FUCMKBQO.js").then((m) => m.CrRattachesComponent)
      }
    ]
  }
];
export {
  DIRECTEUR_ROUTES
};
//# sourceMappingURL=chunk-DQPWFYRP.js.map
