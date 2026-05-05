import {
  NgClass,
  NgIf
} from "./chunk-WFG5M7Y3.js";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-EZB3N4GC.js";

// src/app/shared/components/modal/modal.component.ts
var _c0 = ["*"];
function ModalComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275listener("click", function ModalComponent_div_0_Template_div_click_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onOverlayClick($event));
    });
    \u0275\u0275elementStart(1, "div", 2)(2, "div", 3)(3, "h3", 4);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 5);
    \u0275\u0275listener("click", function ModalComponent_div_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.close());
    });
    \u0275\u0275text(6, "\u2715");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 6);
    \u0275\u0275projection(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", "modal-" + ctx_r1.size);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.title);
  }
}
var ModalComponent = class _ModalComponent {
  title = "";
  show = false;
  size = "md";
  closeModal = new EventEmitter();
  close() {
    this.closeModal.emit();
  }
  onOverlayClick(event) {
    if (event.target === event.currentTarget)
      this.close();
  }
  static \u0275fac = function ModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalComponent, selectors: [["app-modal"]], inputs: { title: "title", show: "show", size: "size" }, outputs: { closeModal: "closeModal" }, ngContentSelectors: _c0, decls: 1, vars: 1, consts: [["class", "modal-overlay", 3, "click", 4, "ngIf"], [1, "modal-overlay", 3, "click"], [1, "modal-container", 3, "ngClass"], [1, "modal-header"], [1, "modal-title"], [1, "close-btn", 3, "click"], [1, "modal-body"]], template: function ModalComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275projectionDef();
      \u0275\u0275template(0, ModalComponent_div_0_Template, 9, 2, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.show);
    }
  }, dependencies: [NgIf, NgClass], styles: ["\n.modal-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  animation: _ngcontent-%COMP%_fadeIn 0.2s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-container[_ngcontent-%COMP%] {\n  background: var(--card);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 10px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);\n  animation: _ngcontent-%COMP%_slideUp 0.25s ease;\n}\n.modal-container.modal-sm[_ngcontent-%COMP%] {\n  width: 400px;\n}\n.modal-container.modal-md[_ngcontent-%COMP%] {\n  width: 600px;\n}\n.modal-container.modal-lg[_ngcontent-%COMP%] {\n  width: 900px;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.modal-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.1rem;\n  color: var(--text);\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 1rem;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 4px;\n}\n.close-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: var(--text);\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n/*# sourceMappingURL=modal.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalComponent, [{
    type: Component,
    args: [{ selector: "app-modal", standalone: true, imports: [NgIf, NgClass], template: `<div class="modal-overlay" *ngIf="show" (click)="onOverlayClick($event)">
  <div class="modal-container" [ngClass]="'modal-' + size">
    <div class="modal-header">
      <h3 class="modal-title">{{ title }}</h3>
      <button class="close-btn" (click)="close()">\u2715</button>
    </div>
    <div class="modal-body">
      <ng-content></ng-content>
    </div>
  </div>
</div>
`, styles: ["/* src/app/shared/components/modal/modal.component.scss */\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n  animation: fadeIn 0.2s ease;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.modal-container {\n  background: var(--card);\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 10px;\n  max-height: 90vh;\n  overflow-y: auto;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);\n  animation: slideUp 0.25s ease;\n}\n.modal-container.modal-sm {\n  width: 400px;\n}\n.modal-container.modal-md {\n  width: 600px;\n}\n.modal-container.modal-lg {\n  width: 900px;\n}\n@keyframes slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n}\n.modal-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.08);\n}\n.modal-title {\n  margin: 0;\n  font-size: 1.1rem;\n  color: var(--text);\n}\n.close-btn {\n  background: none;\n  border: none;\n  color: rgba(255, 255, 255, 0.6);\n  font-size: 1rem;\n  cursor: pointer;\n  padding: 4px 8px;\n  border-radius: 4px;\n}\n.close-btn:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: var(--text);\n}\n.modal-body {\n  padding: 20px;\n}\n/*# sourceMappingURL=modal.component.css.map */\n"] }]
  }], null, { title: [{
    type: Input
  }], show: [{
    type: Input
  }], size: [{
    type: Input
  }], closeModal: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalComponent, { className: "ModalComponent", filePath: "src/app/shared/components/modal/modal.component.ts", lineNumber: 11 });
})();

export {
  ModalComponent
};
//# sourceMappingURL=chunk-HWXFOPZS.js.map
