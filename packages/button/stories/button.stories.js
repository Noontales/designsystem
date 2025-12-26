console.log(">>> BUTTON STORY FILE EXECUTED <<<");
import "@noontales/button";

export default {
  title: "Components/Button",
};

export const Default = {
  render: () => {
    const el = document.createElement("button-component");
    el.textContent = "Hello";
    return el;
  },
};
