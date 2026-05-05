import {
  AuthService
} from "./chunk-HANQ2LMG.js";
import {
  Router
} from "./chunk-OXFR7NZZ.js";
import "./chunk-ZW3FD4EU.js";
import "./chunk-WFG5M7Y3.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-EZB3N4GC.js";

// src/app/features/dashboard/dashboard.component.ts
var DashboardComponent = class _DashboardComponent {
  auth;
  router;
  constructor(auth, router) {
    this.auth = auth;
    this.router = router;
  }
  ngOnInit() {
    const roles = this.auth.getRoles();
    if (roles.includes("ADMIN")) {
      this.router.navigate(["/admin"]);
    } else if (roles.includes("DIRECTEUR_AGENCE")) {
      this.router.navigate(["/directeur"]);
    } else if (roles.includes("CHARGE_AFFAIRE")) {
      this.router.navigate(["/charge"]);
    } else {
      console.warn("Role non reconnu, redirection impossible.", roles);
    }
  }
  static \u0275fac = function DashboardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DashboardComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], decls: 2, vars: 0, consts: [[2, "padding", "2rem", "text-align", "center", "color", "white"]], template: function DashboardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0);
      \u0275\u0275text(1, "Redirection en cours...");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DashboardComponent, [{
    type: Component,
    args: [{
      selector: "app-dashboard",
      standalone: true,
      template: `<div style="padding: 2rem; text-align: center; color: white;">Redirection en cours...</div>`
    }]
  }], () => [{ type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent", filePath: "src/app/features/dashboard/dashboard.component.ts", lineNumber: 10 });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-6OINWOCE.js.map
