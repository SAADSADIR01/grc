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

// src/app/features/admin/admin-layout.component.ts
var AdminLayoutComponent = class _AdminLayoutComponent {
  static \u0275fac = function AdminLayoutComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminLayoutComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminLayoutComponent, selectors: [["app-admin-layout"]], decls: 4, vars: 0, consts: [[1, "app-shell"], [1, "main-content"]], template: function AdminLayoutComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-sidebar");
      \u0275\u0275elementStart(2, "main", 1);
      \u0275\u0275element(3, "router-outlet");
      \u0275\u0275elementEnd()();
    }
  }, dependencies: [RouterOutlet, SidebarComponent], styles: ["\n.app-shell[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  background: var(--bg, #1a1a2e);\n}\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=admin-layout.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminLayoutComponent, [{
    type: Component,
    args: [{ selector: "app-admin-layout", standalone: true, imports: [RouterOutlet, SidebarComponent], template: `
    <div class="app-shell">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `, styles: ["/* angular:styles/component:css;e3ef075284bc2ea64320d0fbd814a46cd0fca9ff7a446dce2947bf778966110d;C:/Users/SAAD/Desktop/GRC_CR/frontend/src/app/features/admin/admin-layout.component.ts */\n.app-shell {\n  display: flex;\n  min-height: 100vh;\n  background: var(--bg, #1a1a2e);\n}\n.main-content {\n  flex: 1;\n  padding: 24px;\n  overflow-y: auto;\n}\n/*# sourceMappingURL=admin-layout.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminLayoutComponent, { className: "AdminLayoutComponent", filePath: "src/app/features/admin/admin-layout.component.ts", lineNumber: 22 });
})();

// src/app/features/admin/admin.routes.ts
var ADMIN_ROUTES = [
  {
    path: "",
    component: AdminLayoutComponent,
    children: [
      { path: "", redirectTo: "rdv", pathMatch: "full" },
      {
        path: "rdv",
        loadComponent: () => import("./chunk-QRXUSSQ2.js").then((m) => m.RdvListAdminComponent)
      },
      {
        path: "cr",
        loadComponent: () => import("./chunk-ZLCEN6KF.js").then((m) => m.CrListAdminComponent)
      },
      {
        path: "users",
        loadComponent: () => import("./chunk-77LWBLRE.js").then((m) => m.UserListAdminComponent)
      },
      {
        path: "pilotage",
        loadComponent: () => import("./chunk-QTXPREYR.js").then((m) => m.PilotageComponent)
      },
      {
        path: "parametres",
        loadComponent: () => import("./chunk-CWSH4RMP.js").then((m) => m.ParametresComponent)
      }
    ]
  }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-OTB25EIY.js.map
