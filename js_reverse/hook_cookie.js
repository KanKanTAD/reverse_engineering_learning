const origDesc = Object.getOwnPropertyDescriptor(Document.prototype, "cookie");
Object.defineProperty(document, "cookie", {
  get() {
    return origDesc.get.call(this);
  },
  set(value) {
    console.log("[COOKIE-WRITE]", value);
    console.log(new Error("cookie stack").stack);
    return origDesc.set.call(this, value); // 放行；拦截则不调用
  },
});