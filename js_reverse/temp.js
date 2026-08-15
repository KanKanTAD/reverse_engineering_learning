let _val = window.f;
Object.defineProperty(window, "f", {
  get() { return _val; },
  set(v) {
    console.log("myVar 被赋值:", v);
    _val = v;
  },
});

//////////////////////////////////////////////////


