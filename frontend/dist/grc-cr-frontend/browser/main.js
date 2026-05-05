import {
  AuthService
} from "./chunk-HANQ2LMG.js";
import {
  Router,
  RouterOutlet,
  bootstrapApplication,
  provideRouter,
  withComponentInputBinding
} from "./chunk-OXFR7NZZ.js";
import {
  KeycloakBearerInterceptor,
  KeycloakService
} from "./chunk-ZW3FD4EU.js";
import "./chunk-WFG5M7Y3.js";
import {
  APP_INITIALIZER,
  Component,
  HTTP_INTERCEPTORS,
  __async,
  inject,
  provideHttpClient,
  setClassMetadata,
  withInterceptorsFromDi,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-EZB3N4GC.js";

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{
      selector: "app-root",
      standalone: true,
      imports: [RouterOutlet],
      template: "<router-outlet></router-outlet>"
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 10 });
})();

// src/app/core/guards/auth.guard.ts
var authGuard = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn()) {
    return false;
  }
  const requiredRole = route.data["role"];
  const roles = auth.getRoles();
  if (requiredRole && !roles.includes(requiredRole)) {
    if (roles.includes("ADMIN"))
      router.navigate(["/admin/pilotage"]);
    else if (roles.includes("DIRECTEUR_AGENCE"))
      router.navigate(["/directeur/rdv-collaborateurs"]);
    else if (roles.includes("CHARGE_AFFAIRE"))
      router.navigate(["/charge/rdv"]);
    else
      return false;
    return false;
  }
  return true;
};

// src/app/app.routes.ts
var routes = [
  { path: "", redirectTo: "dashboard", pathMatch: "full" },
  {
    path: "admin",
    canActivate: [authGuard],
    data: { role: "ADMIN" },
    loadChildren: () => import("./chunk-OTB25EIY.js").then((m) => m.ADMIN_ROUTES)
  },
  {
    path: "directeur",
    canActivate: [authGuard],
    data: { role: "DIRECTEUR_AGENCE" },
    loadChildren: () => import("./chunk-DQPWFYRP.js").then((m) => m.DIRECTEUR_ROUTES)
  },
  {
    path: "charge",
    canActivate: [authGuard],
    data: { role: "CHARGE_AFFAIRE" },
    loadChildren: () => import("./chunk-NSXEDVAW.js").then((m) => m.CHARGE_ROUTES)
  },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-6OINWOCE.js").then((m) => m.DashboardComponent)
  },
  { path: "**", redirectTo: "dashboard" }
];

// src/app/core/auth/keycloak.init.ts
function initializeKeycloak(keycloak) {
  return () => __async(null, null, function* () {
    yield keycloak.init({
      config: {
        url: "http://localhost:8080",
        realm: "grc-cr",
        clientId: "grc-cr-frontend"
      },
      initOptions: {
        onLoad: "login-required",
        checkLoginIframe: false
      }
    });
    if (keycloak.isLoggedIn()) {
      const token = yield keycloak.getToken();
      try {
        yield fetch("http://localhost:8081/api/auth/sync", {
          method: "POST",
          headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
          }
        });
      } catch (e) {
        console.error("Erreur sync user:", e);
      }
    }
  });
}

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: KeycloakBearerInterceptor,
      multi: true
    },
    {
      provide: APP_INITIALIZER,
      useFactory: initializeKeycloak,
      multi: true,
      deps: [KeycloakService]
    },
    KeycloakService
  ]
};

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
