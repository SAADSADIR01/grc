import {
  AuthService
} from "./chunk-HANQ2LMG.js";
import {
  Router
} from "./chunk-OXFR7NZZ.js";
import {
  NgForOf,
  NgIf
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-EZB3N4GC.js";

// src/app/shared/components/sidebar/sidebar.component.ts
function SidebarComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "span", 12);
    \u0275\u0275text(2, "GRC");
    \u0275\u0275elementStart(3, "span", 13);
    \u0275\u0275text(4, "CR");
    \u0275\u0275elementEnd()()();
  }
}
function SidebarComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14)(1, "span", 15);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.roles.join(" / ") || ctx_r0.role);
  }
}
function SidebarComponent_li_7_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(item_r3.label);
  }
}
function SidebarComponent_li_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 16);
    \u0275\u0275listener("click", function SidebarComponent_li_7_Template_li_click_0_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.navigate(item_r3.route));
    });
    \u0275\u0275elementStart(1, "span", 9);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, SidebarComponent_li_7_span_3_Template, 2, 1, "span", 10);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r0.isActive(item_r3.route));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.icon);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.collapsed);
  }
}
function SidebarComponent_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 17);
    \u0275\u0275text(1, "D\xE9connexion");
    \u0275\u0275elementEnd();
  }
}
var SidebarComponent = class _SidebarComponent {
  authService;
  router;
  collapsed = false;
  role = null;
  roles = [];
  menuItems = [];
  menus = {
    ADMIN: [
      { label: "Rendez-vous", icon: "\u{1F4C5}", route: "/admin/rdv" },
      { label: "Comptes-rendus", icon: "\u{1F4CB}", route: "/admin/cr" },
      { label: "Utilisateurs", icon: "\u{1F464}", route: "/admin/users" },
      { label: "Pilotage", icon: "\u{1F4CA}", route: "/admin/pilotage" },
      { label: "Param\xE8tres", icon: "\u2699\uFE0F", route: "/admin/parametres" }
    ],
    DIRECTEUR_AGENCE: [
      { label: "RDV collaborateurs", icon: "\u{1F465}", route: "/directeur/rdv-collaborateurs" },
      { label: "CR rattach\xE9s", icon: "\u{1F4CB}", route: "/directeur/cr-rattaches" }
    ],
    CHARGE_AFFAIRE: [
      { label: "Mes RDV", icon: "\u{1F4C5}", route: "/charge/rdv" },
      { label: "Recherche tiers", icon: "\u{1F50D}", route: "/charge/tiers" }
    ]
  };
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  ngOnInit() {
    this.roles = this.authService.getRoles();
    this.role = this.authService.getRole();
    const uniqueItems = /* @__PURE__ */ new Map();
    this.roles.forEach((roleName) => {
      (this.menus[roleName] ?? []).forEach((item) => uniqueItems.set(item.route, item));
    });
    this.menuItems = Array.from(uniqueItems.values());
  }
  toggle() {
    this.collapsed = !this.collapsed;
  }
  logout() {
    this.authService.logout();
  }
  isActive(route) {
    return this.router.url.startsWith(route);
  }
  navigate(route) {
    this.router.navigate([route]);
  }
  static \u0275fac = function SidebarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SidebarComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidebarComponent, selectors: [["app-sidebar"]], decls: 13, vars: 7, consts: [[1, "sidebar"], [1, "sidebar-header"], ["class", "logo", 4, "ngIf"], [1, "toggle-btn", 3, "click"], ["class", "sidebar-role", 4, "ngIf"], [1, "menu"], ["class", "menu-item", 3, "active", "click", 4, "ngFor", "ngForOf"], [1, "sidebar-footer"], [1, "menu-item", "logout", 3, "click"], [1, "icon"], ["class", "label", 4, "ngIf"], [1, "logo"], [1, "logo-text"], [1, "accent"], [1, "sidebar-role"], [1, "role-badge"], [1, "menu-item", 3, "click"], [1, "label"]], template: function SidebarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "nav", 0)(1, "div", 1);
      \u0275\u0275template(2, SidebarComponent_div_2_Template, 5, 0, "div", 2);
      \u0275\u0275elementStart(3, "button", 3);
      \u0275\u0275listener("click", function SidebarComponent_Template_button_click_3_listener() {
        return ctx.toggle();
      });
      \u0275\u0275text(4);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, SidebarComponent_div_5_Template, 3, 1, "div", 4);
      \u0275\u0275elementStart(6, "ul", 5);
      \u0275\u0275template(7, SidebarComponent_li_7_Template, 4, 4, "li", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 7)(9, "div", 8);
      \u0275\u0275listener("click", function SidebarComponent_Template_div_click_9_listener() {
        return ctx.logout();
      });
      \u0275\u0275elementStart(10, "span", 9);
      \u0275\u0275text(11, "\u{1F6AA}");
      \u0275\u0275elementEnd();
      \u0275\u0275template(12, SidebarComponent_span_12_Template, 2, 0, "span", 10);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("collapsed", ctx.collapsed);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.collapsed ? "\u25B6" : "\u25C0", " ");
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.collapsed);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.menuItems);
      \u0275\u0275advance(5);
      \u0275\u0275property("ngIf", !ctx.collapsed);
    }
  }, dependencies: [NgForOf, NgIf], styles: ["\n.sidebar[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 220px;\n  min-height: 100vh;\n  background: var(--primary);\n  border-right: 1px solid rgba(255, 255, 255, 0.08);\n  transition: width 0.25s ease;\n  overflow: hidden;\n}\n.sidebar.collapsed[_ngcontent-%COMP%] {\n  width: 60px;\n}\n.sidebar-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 12px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.logo-text[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: var(--text);\n}\n.logo-text[_ngcontent-%COMP%]   .accent[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n.toggle-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  color: var(--text);\n  border-radius: 4px;\n  cursor: pointer;\n  padding: 4px 8px;\n}\n.toggle-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n.sidebar-role[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n}\n.role-badge[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  background: var(--accent);\n  color: #fff;\n  padding: 2px 8px;\n  border-radius: 12px;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.menu[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 8px 0;\n  margin: 0;\n  flex: 1;\n}\n.menu-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  cursor: pointer;\n  border-radius: 6px;\n  margin: 2px 8px;\n  color: rgba(255, 255, 255, 0.7);\n  transition: all 0.2s;\n}\n.menu-item[_ngcontent-%COMP%]:hover, \n.menu-item.active[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.1);\n  color: var(--text);\n}\n.menu-item.active[_ngcontent-%COMP%] {\n  border-left: 3px solid var(--accent);\n}\n.icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  min-width: 20px;\n}\n.label[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  white-space: nowrap;\n}\n.sidebar-footer[_ngcontent-%COMP%] {\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  padding: 8px 0;\n}\n.sidebar-footer[_ngcontent-%COMP%]   .logout[_ngcontent-%COMP%] {\n  color: var(--accent);\n}\n/*# sourceMappingURL=sidebar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarComponent, [{
    type: Component,
    args: [{ selector: "app-sidebar", standalone: true, imports: [NgForOf, NgIf], template: `<nav class="sidebar" [class.collapsed]="collapsed">
  <div class="sidebar-header">
    <div class="logo" *ngIf="!collapsed">
      <span class="logo-text">GRC<span class="accent">CR</span></span>
    </div>
    <button class="toggle-btn" (click)="toggle()">
      {{ collapsed ? '\u25B6' : '\u25C0' }}
    </button>
  </div>

  <div class="sidebar-role" *ngIf="!collapsed">
    <span class="role-badge">{{ roles.join(' / ') || role }}</span>
  </div>

  <ul class="menu">
    <li *ngFor="let item of menuItems"
        class="menu-item"
        [class.active]="isActive(item.route)"
        (click)="navigate(item.route)">
      <span class="icon">{{ item.icon }}</span>
      <span class="label" *ngIf="!collapsed">{{ item.label }}</span>
    </li>
  </ul>

  <div class="sidebar-footer">
    <div class="menu-item logout" (click)="logout()">
      <span class="icon">\u{1F6AA}</span>
      <span class="label" *ngIf="!collapsed">D\xE9connexion</span>
    </div>
  </div>
</nav>
`, styles: ["/* src/app/shared/components/sidebar/sidebar.component.scss */\n.sidebar {\n  display: flex;\n  flex-direction: column;\n  width: 220px;\n  min-height: 100vh;\n  background: var(--primary);\n  border-right: 1px solid rgba(255, 255, 255, 0.08);\n  transition: width 0.25s ease;\n  overflow: hidden;\n}\n.sidebar.collapsed {\n  width: 60px;\n}\n.sidebar-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 12px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.logo-text {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: var(--text);\n}\n.logo-text .accent {\n  color: var(--accent);\n}\n.toggle-btn {\n  background: none;\n  border: 1px solid rgba(255, 255, 255, 0.2);\n  color: var(--text);\n  border-radius: 4px;\n  cursor: pointer;\n  padding: 4px 8px;\n}\n.toggle-btn:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n.sidebar-role {\n  padding: 8px 16px;\n}\n.role-badge {\n  font-size: 0.7rem;\n  background: var(--accent);\n  color: #fff;\n  padding: 2px 8px;\n  border-radius: 12px;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.menu {\n  list-style: none;\n  padding: 8px 0;\n  margin: 0;\n  flex: 1;\n}\n.menu-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  cursor: pointer;\n  border-radius: 6px;\n  margin: 2px 8px;\n  color: rgba(255, 255, 255, 0.7);\n  transition: all 0.2s;\n}\n.menu-item:hover,\n.menu-item.active {\n  background: rgba(255, 255, 255, 0.1);\n  color: var(--text);\n}\n.menu-item.active {\n  border-left: 3px solid var(--accent);\n}\n.icon {\n  font-size: 1.1rem;\n  min-width: 20px;\n}\n.label {\n  font-size: 0.9rem;\n  white-space: nowrap;\n}\n.sidebar-footer {\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  padding: 8px 0;\n}\n.sidebar-footer .logout {\n  color: var(--accent);\n}\n/*# sourceMappingURL=sidebar.component.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidebarComponent, { className: "SidebarComponent", filePath: "src/app/shared/components/sidebar/sidebar.component.ts", lineNumber: 15 });
})();

export {
  SidebarComponent
};
//# sourceMappingURL=chunk-C5EMNMIT.js.map
