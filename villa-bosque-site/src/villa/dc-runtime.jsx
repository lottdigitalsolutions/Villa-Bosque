// Mini-runtime que reproduz o comportamento do protótipo (Claude Design) em React puro.
// - DCLogic: a classe base usada pela lógica da página (state síncrono, igual ao protótipo).
// - createPage(): monta o componente React que liga a lógica ao template JSX.
import React from "react";

export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
    this.__host = null;
  }
  setState(update, cb) {
    this.__host && this.__host.__setLogicState(update, cb);
  }
  forceUpdate() {
    this.__host && this.__host.forceUpdate();
  }
  componentDidMount() {}
  componentDidUpdate(_prevProps) {}
  componentWillUnmount() {}
  /** Valores que o template usa (mesclados sobre as props). */
  renderVals() {
    return {};
  }
}

// Texto dinâmico: renderizado num <span class="sc-interp">, como no protótipo.
export function __t(v) {
  if (v === undefined || v === null || typeof v === "boolean") return null;
  if (React.isValidElement(v) || Array.isArray(v)) return <>{v}</>;
  return <span className="sc-interp">{String(v)}</span>;
}

// style="a:b;c:d" -> objeto de estilo do React (com cache).
const cssCache = new Map();
export function __css(s) {
  if (s == null || typeof s !== "string") return s;
  let o = cssCache.get(s);
  if (o) return o;
  o = {};
  for (const decl of s.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    o[prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = decl.slice(i + 1).trim();
  }
  if (cssCache.size > 5000) cssCache.clear();
  cssCache.set(s, o);
  return o;
}

export function createPage(Logic, template, defaultProps = {}) {
  return class Page extends React.Component {
    constructor(props) {
      super(props);
      this.state = { __v: 0 };
      this.logic = new Logic(this.userProps());
      this.logic.__host = this;
    }
    userProps() {
      return { ...defaultProps, ...this.props };
    }
    __setLogicState(update, cb) {
      const prev = this.logic.state;
      const patch = typeof update === "function" ? update(prev) : update;
      this.logic.state = { ...prev, ...patch };
      this.setState((s) => ({ __v: s.__v + 1 }), cb);
    }
    componentDidMount() {
      this.logic.componentDidMount();
    }
    componentDidUpdate(prevProps) {
      this.logic.props = this.userProps();
      this.logic.componentDidUpdate(prevProps);
    }
    componentWillUnmount() {
      this.logic.componentWillUnmount();
    }
    render() {
      const props = this.userProps();
      this.logic.props = props;
      const vals = { ...props, ...(this.logic.renderVals() || {}) };
      return <div className="sc-host">{template(vals)}</div>;
    }
  };
}
