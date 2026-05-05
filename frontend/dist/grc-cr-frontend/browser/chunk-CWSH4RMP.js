import {
  ApiService
} from "./chunk-TFSJFYPT.js";
import {
  NgForOf
} from "./chunk-WFG5M7Y3.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-EZB3N4GC.js";

// src/app/features/admin/parametres/parametres.component.ts
var _c0 = () => [];
function ParametresComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "span", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 10);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 11);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "span", 12);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", u_r1.nom, " ", u_r1.prenom);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("@", u_r1.username);
    \u0275\u0275advance();
    \u0275\u0275classProp("badge-success", u_r1.enabled)("badge-danger", !u_r1.enabled);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", u_r1.enabled ? "Actif" : "Inactif", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r1.agence == null ? null : u_r1.agence.nom);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((u_r1.roles || \u0275\u0275pureFunction0(10, _c0)).join(", "));
  }
}
function ParametresComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "span", 14);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r2.code);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r2.nom);
  }
}
var ParametresComponent = class _ParametresComponent {
  api;
  users = [];
  agences = [];
  constructor(api) {
    this.api = api;
  }
  ngOnInit() {
    this.api.get("admin/users").subscribe((d) => this.users = d);
    this.api.get("admin/agences").subscribe((d) => this.agences = d);
  }
  static \u0275fac = function ParametresComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ParametresComponent)(\u0275\u0275directiveInject(ApiService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParametresComponent, selectors: [["app-parametres"]], decls: 14, vars: 4, consts: [[1, "page"], [1, "page-header"], [1, "section"], [1, "user-list"], ["class", "user-item", 4, "ngFor", "ngForOf"], [1, "agence-list"], ["class", "agence-item", 4, "ngFor", "ngForOf"], [1, "user-item"], [1, "user-name"], [1, "user-login"], [1, "badge"], [1, "user-agence"], [1, "badge", "badge-info"], [1, "agence-item"], [1, "agence-code"], [1, "agence-nom"]], template: function ParametresComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Param\xE8tres");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "div", 2)(5, "h3");
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 3);
      \u0275\u0275template(8, ParametresComponent_div_8_Template, 11, 11, "div", 4);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 2)(10, "h3");
      \u0275\u0275text(11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 5);
      \u0275\u0275template(13, ParametresComponent_div_13_Template, 5, 2, "div", 6);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("Utilisateurs (", ctx.users.length, ")");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.users);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Agences (", ctx.agences.length, ")");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.agences);
    }
  }, dependencies: [NgForOf], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParametresComponent, [{
    type: Component,
    args: [{ selector: "app-parametres", standalone: true, imports: [NgForOf], template: `<div class="page">
  <div class="page-header"><h2>Param\xE8tres</h2></div>

  <div class="section">
    <h3>Utilisateurs ({{ users.length }})</h3>
    <div class="user-list">
      <div class="user-item" *ngFor="let u of users">
        <span class="user-name">{{ u.nom }} {{ u.prenom }}</span>
        <span class="user-login">@{{ u.username }}</span>
        <span class="badge" [class.badge-success]="u.enabled" [class.badge-danger]="!u.enabled">
          {{ u.enabled ? 'Actif' : 'Inactif' }}
        </span>
        <span class="user-agence">{{ u.agence?.nom }}</span>
        <span class="badge badge-info">{{ (u.roles || []).join(', ') }}</span>
      </div>
    </div>
  </div>

  <div class="section">
    <h3>Agences ({{ agences.length }})</h3>
    <div class="agence-list">
      <div class="agence-item" *ngFor="let a of agences">
        <span class="agence-code">{{ a.code }}</span>
        <span class="agence-nom">{{ a.nom }}</span>
      </div>
    </div>
  </div>
</div>
` }]
  }], () => [{ type: ApiService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParametresComponent, { className: "ParametresComponent", filePath: "src/app/features/admin/parametres/parametres.component.ts", lineNumber: 12 });
})();
export {
  ParametresComponent
};
//# sourceMappingURL=chunk-CWSH4RMP.js.map
