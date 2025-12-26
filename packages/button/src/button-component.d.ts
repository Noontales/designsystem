export class ButtonComponent extends HTMLElement {}

declare global {
  interface HTMLElementTagNameMap {
    "button-component": ButtonComponent;
  }

  namespace JSX {
    interface IntrinsicElements {
      "button-component": { children?: any };
    }
  }
}
