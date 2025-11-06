import { calculate, clear, display } from "./logic.js";

const e = (tag, attrs = {}, ...nodes) => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
        if (typeof v === "function") {
            el.addEventListener(k, v);
        }
        else el.setAttribute(k, v);
    });

    el.append(...nodes);
    return el;
}

const root = document.querySelector("#kikokotoo");
let displayScreen;
root.setAttribute("style", "max-width:280px;");

root.append(
    displayScreen = e("div", {}, "0"),
    e("div", {},
        e("div", { class: "digits" },
            ...["C", "(", ")"].map(op => e("button", { click: showInDisplay }, op)),
            ...Array.from(Array(10), (_, i) => e("button", { click: showInDisplay }, i < 9 ? i + 1 : 0)),
            ...[".", "%"].map(op => e("button", { click: showInDisplay }, op))
        ),
        e("div", {},
            ...["+", "-", "*", "/", "="].map(op => e("button", { click: showInDisplay }, op))),
    ),
);

function showInDisplay(evt) {
    const digit = evt.target.innerText;
    if (digit === "=")
        displayScreen.firstChild.replaceWith(calculate())
    else if (digit === "C") 
        displayScreen.firstChild.replaceWith(clear());
    else
        displayScreen.firstChild.replaceWith(display(evt.target.innerText))
}