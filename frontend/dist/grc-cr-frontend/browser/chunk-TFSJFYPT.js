import {
  HttpClient,
  HttpParams,
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-EZB3N4GC.js";

// src/environments/environment.ts
var environment = {
  production: false,
  apiUrl: "http://localhost:8081/api"
};

// src/app/core/services/api.service.ts
var ApiService = class _ApiService {
  http;
  base = environment.apiUrl;
  constructor(http) {
    this.http = http;
  }
  get(path, params) {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([k, v]) => httpParams = httpParams.set(k, v));
    }
    return this.http.get(`${this.base}/${path}`, { params: httpParams });
  }
  post(path, body) {
    return this.http.post(`${this.base}/${path}`, body);
  }
  put(path, body) {
    return this.http.put(`${this.base}/${path}`, body);
  }
  delete(path) {
    return this.http.delete(`${this.base}/${path}`);
  }
  static \u0275fac = function ApiService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ApiService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ApiService, factory: _ApiService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  ApiService
};
//# sourceMappingURL=chunk-TFSJFYPT.js.map
