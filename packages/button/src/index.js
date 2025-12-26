const template = `<style>
  button ::slotted(*) { 
      display: inline;
  }
  button {
      all: unset;
      cursor: pointer;
      display: inline-block;
      background-color: coral;
      padding-top: 12px;
      padding-bottom: 12px;
      padding-left: 16px;
      padding-right: 16px;
      border-radius: 8px;
      color: var(--button-text-color, black);
  }
</style>
<button type="button">
  <slot>Button</slot>
</button>`;

class Button extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  connectedCallback() {
    this.shadowRoot.innerHTML = template;
    const btn = this.shadowRoot.querySelector("button");
    btn.addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("button-click", {
          bubbles: true,
          composed: true,
        })
      );
    });
  }
}
customElements.define("button-component", Button);
