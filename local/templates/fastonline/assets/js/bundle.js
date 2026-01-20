/*! For license information please see bundle.js.LICENSE.txt */
!(function () {
  var e = {
      669: function (e, t, i) {
        e.exports = i(609);
      },
      448: function (e, t, i) {
        "use strict";
        var n = i(867),
          s = i(26),
          r = i(372),
          o = i(327),
          a = i(97),
          l = i(109),
          c = i(985),
          u = i(874),
          d = i(648),
          h = i(644),
          p = i(205);
        e.exports = function (e) {
          return new Promise(function (t, i) {
            var f,
              m = e.data,
              g = e.headers,
              v = e.responseType;
            function b() {
              (e.cancelToken && e.cancelToken.unsubscribe(f),
                e.signal && e.signal.removeEventListener("abort", f));
            }
            n.isFormData(m) &&
              n.isStandardBrowserEnv() &&
              delete g["Content-Type"];
            var y = new XMLHttpRequest();
            if (e.auth) {
              var w = e.auth.username || "",
                x = e.auth.password
                  ? unescape(encodeURIComponent(e.auth.password))
                  : "";
              g.Authorization = "Basic " + btoa(w + ":" + x);
            }
            var S = a(e.baseURL, e.url);
            function _() {
              if (y) {
                var n =
                    "getAllResponseHeaders" in y
                      ? l(y.getAllResponseHeaders())
                      : null,
                  r = {
                    data:
                      v && "text" !== v && "json" !== v
                        ? y.response
                        : y.responseText,
                    status: y.status,
                    statusText: y.statusText,
                    headers: n,
                    config: e,
                    request: y,
                  };
                (s(
                  function (e) {
                    (t(e), b());
                  },
                  function (e) {
                    (i(e), b());
                  },
                  r,
                ),
                  (y = null));
              }
            }
            if (
              (y.open(
                e.method.toUpperCase(),
                o(S, e.params, e.paramsSerializer),
                !0,
              ),
              (y.timeout = e.timeout),
              "onloadend" in y
                ? (y.onloadend = _)
                : (y.onreadystatechange = function () {
                    y &&
                      4 === y.readyState &&
                      (0 !== y.status ||
                        (y.responseURL &&
                          0 === y.responseURL.indexOf("file:"))) &&
                      setTimeout(_);
                  }),
              (y.onabort = function () {
                y &&
                  (i(new d("Request aborted", d.ECONNABORTED, e, y)),
                  (y = null));
              }),
              (y.onerror = function () {
                (i(new d("Network Error", d.ERR_NETWORK, e, y, y)), (y = null));
              }),
              (y.ontimeout = function () {
                var t = e.timeout
                    ? "timeout of " + e.timeout + "ms exceeded"
                    : "timeout exceeded",
                  n = e.transitional || u;
                (e.timeoutErrorMessage && (t = e.timeoutErrorMessage),
                  i(
                    new d(
                      t,
                      n.clarifyTimeoutError ? d.ETIMEDOUT : d.ECONNABORTED,
                      e,
                      y,
                    ),
                  ),
                  (y = null));
              }),
              n.isStandardBrowserEnv())
            ) {
              var T =
                (e.withCredentials || c(S)) && e.xsrfCookieName
                  ? r.read(e.xsrfCookieName)
                  : void 0;
              T && (g[e.xsrfHeaderName] = T);
            }
            ("setRequestHeader" in y &&
              n.forEach(g, function (e, t) {
                void 0 === m && "content-type" === t.toLowerCase()
                  ? delete g[t]
                  : y.setRequestHeader(t, e);
              }),
              n.isUndefined(e.withCredentials) ||
                (y.withCredentials = !!e.withCredentials),
              v && "json" !== v && (y.responseType = e.responseType),
              "function" == typeof e.onDownloadProgress &&
                y.addEventListener("progress", e.onDownloadProgress),
              "function" == typeof e.onUploadProgress &&
                y.upload &&
                y.upload.addEventListener("progress", e.onUploadProgress),
              (e.cancelToken || e.signal) &&
                ((f = function (e) {
                  y &&
                    (i(!e || (e && e.type) ? new h() : e),
                    y.abort(),
                    (y = null));
                }),
                e.cancelToken && e.cancelToken.subscribe(f),
                e.signal &&
                  (e.signal.aborted
                    ? f()
                    : e.signal.addEventListener("abort", f))),
              m || (m = null));
            var E = p(S);
            E && -1 === ["http", "https", "file"].indexOf(E)
              ? i(
                  new d(
                    "Unsupported protocol " + E + ":",
                    d.ERR_BAD_REQUEST,
                    e,
                  ),
                )
              : y.send(m);
          });
        };
      },
      609: function (e, t, i) {
        "use strict";
        var n = i(867),
          s = i(849),
          r = i(321),
          o = i(185),
          a = (function e(t) {
            var i = new r(t),
              a = s(r.prototype.request, i);
            return (
              n.extend(a, r.prototype, i),
              n.extend(a, i),
              (a.create = function (i) {
                return e(o(t, i));
              }),
              a
            );
          })(i(546));
        ((a.Axios = r),
          (a.CanceledError = i(644)),
          (a.CancelToken = i(972)),
          (a.isCancel = i(502)),
          (a.VERSION = i(288).version),
          (a.toFormData = i(675)),
          (a.AxiosError = i(648)),
          (a.Cancel = a.CanceledError),
          (a.all = function (e) {
            return Promise.all(e);
          }),
          (a.spread = i(713)),
          (a.isAxiosError = i(268)),
          (e.exports = a),
          (e.exports.default = a));
      },
      972: function (e, t, i) {
        "use strict";
        var n = i(644);
        function s(e) {
          if ("function" != typeof e)
            throw new TypeError("executor must be a function.");
          var t;
          this.promise = new Promise(function (e) {
            t = e;
          });
          var i = this;
          (this.promise.then(function (e) {
            if (i._listeners) {
              var t,
                n = i._listeners.length;
              for (t = 0; t < n; t++) i._listeners[t](e);
              i._listeners = null;
            }
          }),
            (this.promise.then = function (e) {
              var t,
                n = new Promise(function (e) {
                  (i.subscribe(e), (t = e));
                }).then(e);
              return (
                (n.cancel = function () {
                  i.unsubscribe(t);
                }),
                n
              );
            }),
            e(function (e) {
              i.reason || ((i.reason = new n(e)), t(i.reason));
            }));
        }
        ((s.prototype.throwIfRequested = function () {
          if (this.reason) throw this.reason;
        }),
          (s.prototype.subscribe = function (e) {
            this.reason
              ? e(this.reason)
              : this._listeners
                ? this._listeners.push(e)
                : (this._listeners = [e]);
          }),
          (s.prototype.unsubscribe = function (e) {
            if (this._listeners) {
              var t = this._listeners.indexOf(e);
              -1 !== t && this._listeners.splice(t, 1);
            }
          }),
          (s.source = function () {
            var e;
            return {
              token: new s(function (t) {
                e = t;
              }),
              cancel: e,
            };
          }),
          (e.exports = s));
      },
      644: function (e, t, i) {
        "use strict";
        var n = i(648);
        function s(e) {
          (n.call(this, null == e ? "canceled" : e, n.ERR_CANCELED),
            (this.name = "CanceledError"));
        }
        (i(867).inherits(s, n, { __CANCEL__: !0 }), (e.exports = s));
      },
      502: function (e) {
        "use strict";
        e.exports = function (e) {
          return !(!e || !e.__CANCEL__);
        };
      },
      321: function (e, t, i) {
        "use strict";
        var n = i(867),
          s = i(327),
          r = i(782),
          o = i(572),
          a = i(185),
          l = i(97),
          c = i(875),
          u = c.validators;
        function d(e) {
          ((this.defaults = e),
            (this.interceptors = { request: new r(), response: new r() }));
        }
        ((d.prototype.request = function (e, t) {
          ("string" == typeof e ? ((t = t || {}).url = e) : (t = e || {}),
            (t = a(this.defaults, t)).method
              ? (t.method = t.method.toLowerCase())
              : this.defaults.method
                ? (t.method = this.defaults.method.toLowerCase())
                : (t.method = "get"));
          var i = t.transitional;
          void 0 !== i &&
            c.assertOptions(
              i,
              {
                silentJSONParsing: u.transitional(u.boolean),
                forcedJSONParsing: u.transitional(u.boolean),
                clarifyTimeoutError: u.transitional(u.boolean),
              },
              !1,
            );
          var n = [],
            s = !0;
          this.interceptors.request.forEach(function (e) {
            ("function" == typeof e.runWhen && !1 === e.runWhen(t)) ||
              ((s = s && e.synchronous), n.unshift(e.fulfilled, e.rejected));
          });
          var r,
            l = [];
          if (
            (this.interceptors.response.forEach(function (e) {
              l.push(e.fulfilled, e.rejected);
            }),
            !s)
          ) {
            var d = [o, void 0];
            for (
              Array.prototype.unshift.apply(d, n),
                d = d.concat(l),
                r = Promise.resolve(t);
              d.length;
            )
              r = r.then(d.shift(), d.shift());
            return r;
          }
          for (var h = t; n.length; ) {
            var p = n.shift(),
              f = n.shift();
            try {
              h = p(h);
            } catch (e) {
              f(e);
              break;
            }
          }
          try {
            r = o(h);
          } catch (e) {
            return Promise.reject(e);
          }
          for (; l.length; ) r = r.then(l.shift(), l.shift());
          return r;
        }),
          (d.prototype.getUri = function (e) {
            e = a(this.defaults, e);
            var t = l(e.baseURL, e.url);
            return s(t, e.params, e.paramsSerializer);
          }),
          n.forEach(["delete", "get", "head", "options"], function (e) {
            d.prototype[e] = function (t, i) {
              return this.request(
                a(i || {}, { method: e, url: t, data: (i || {}).data }),
              );
            };
          }),
          n.forEach(["post", "put", "patch"], function (e) {
            function t(t) {
              return function (i, n, s) {
                return this.request(
                  a(s || {}, {
                    method: e,
                    headers: t ? { "Content-Type": "multipart/form-data" } : {},
                    url: i,
                    data: n,
                  }),
                );
              };
            }
            ((d.prototype[e] = t()), (d.prototype[e + "Form"] = t(!0)));
          }),
          (e.exports = d));
      },
      648: function (e, t, i) {
        "use strict";
        var n = i(867);
        function s(e, t, i, n, s) {
          (Error.call(this),
            (this.message = e),
            (this.name = "AxiosError"),
            t && (this.code = t),
            i && (this.config = i),
            n && (this.request = n),
            s && (this.response = s));
        }
        n.inherits(s, Error, {
          toJSON: function () {
            return {
              message: this.message,
              name: this.name,
              description: this.description,
              number: this.number,
              fileName: this.fileName,
              lineNumber: this.lineNumber,
              columnNumber: this.columnNumber,
              stack: this.stack,
              config: this.config,
              code: this.code,
              status:
                this.response && this.response.status
                  ? this.response.status
                  : null,
            };
          },
        });
        var r = s.prototype,
          o = {};
        ([
          "ERR_BAD_OPTION_VALUE",
          "ERR_BAD_OPTION",
          "ECONNABORTED",
          "ETIMEDOUT",
          "ERR_NETWORK",
          "ERR_FR_TOO_MANY_REDIRECTS",
          "ERR_DEPRECATED",
          "ERR_BAD_RESPONSE",
          "ERR_BAD_REQUEST",
          "ERR_CANCELED",
        ].forEach(function (e) {
          o[e] = { value: e };
        }),
          Object.defineProperties(s, o),
          Object.defineProperty(r, "isAxiosError", { value: !0 }),
          (s.from = function (e, t, i, o, a, l) {
            var c = Object.create(r);
            return (
              n.toFlatObject(e, c, function (e) {
                return e !== Error.prototype;
              }),
              s.call(c, e.message, t, i, o, a),
              (c.name = e.name),
              l && Object.assign(c, l),
              c
            );
          }),
          (e.exports = s));
      },
      782: function (e, t, i) {
        "use strict";
        var n = i(867);
        function s() {
          this.handlers = [];
        }
        ((s.prototype.use = function (e, t, i) {
          return (
            this.handlers.push({
              fulfilled: e,
              rejected: t,
              synchronous: !!i && i.synchronous,
              runWhen: i ? i.runWhen : null,
            }),
            this.handlers.length - 1
          );
        }),
          (s.prototype.eject = function (e) {
            this.handlers[e] && (this.handlers[e] = null);
          }),
          (s.prototype.forEach = function (e) {
            n.forEach(this.handlers, function (t) {
              null !== t && e(t);
            });
          }),
          (e.exports = s));
      },
      97: function (e, t, i) {
        "use strict";
        var n = i(793),
          s = i(303);
        e.exports = function (e, t) {
          return e && !n(t) ? s(e, t) : t;
        };
      },
      572: function (e, t, i) {
        "use strict";
        var n = i(867),
          s = i(527),
          r = i(502),
          o = i(546),
          a = i(644);
        function l(e) {
          if (
            (e.cancelToken && e.cancelToken.throwIfRequested(),
            e.signal && e.signal.aborted)
          )
            throw new a();
        }
        e.exports = function (e) {
          return (
            l(e),
            (e.headers = e.headers || {}),
            (e.data = s.call(e, e.data, e.headers, e.transformRequest)),
            (e.headers = n.merge(
              e.headers.common || {},
              e.headers[e.method] || {},
              e.headers,
            )),
            n.forEach(
              ["delete", "get", "head", "post", "put", "patch", "common"],
              function (t) {
                delete e.headers[t];
              },
            ),
            (e.adapter || o.adapter)(e).then(
              function (t) {
                return (
                  l(e),
                  (t.data = s.call(e, t.data, t.headers, e.transformResponse)),
                  t
                );
              },
              function (t) {
                return (
                  r(t) ||
                    (l(e),
                    t &&
                      t.response &&
                      (t.response.data = s.call(
                        e,
                        t.response.data,
                        t.response.headers,
                        e.transformResponse,
                      ))),
                  Promise.reject(t)
                );
              },
            )
          );
        };
      },
      185: function (e, t, i) {
        "use strict";
        var n = i(867);
        e.exports = function (e, t) {
          t = t || {};
          var i = {};
          function s(e, t) {
            return n.isPlainObject(e) && n.isPlainObject(t)
              ? n.merge(e, t)
              : n.isPlainObject(t)
                ? n.merge({}, t)
                : n.isArray(t)
                  ? t.slice()
                  : t;
          }
          function r(i) {
            return n.isUndefined(t[i])
              ? n.isUndefined(e[i])
                ? void 0
                : s(void 0, e[i])
              : s(e[i], t[i]);
          }
          function o(e) {
            if (!n.isUndefined(t[e])) return s(void 0, t[e]);
          }
          function a(i) {
            return n.isUndefined(t[i])
              ? n.isUndefined(e[i])
                ? void 0
                : s(void 0, e[i])
              : s(void 0, t[i]);
          }
          function l(i) {
            return i in t ? s(e[i], t[i]) : i in e ? s(void 0, e[i]) : void 0;
          }
          var c = {
            url: o,
            method: o,
            data: o,
            baseURL: a,
            transformRequest: a,
            transformResponse: a,
            paramsSerializer: a,
            timeout: a,
            timeoutMessage: a,
            withCredentials: a,
            adapter: a,
            responseType: a,
            xsrfCookieName: a,
            xsrfHeaderName: a,
            onUploadProgress: a,
            onDownloadProgress: a,
            decompress: a,
            maxContentLength: a,
            maxBodyLength: a,
            beforeRedirect: a,
            transport: a,
            httpAgent: a,
            httpsAgent: a,
            cancelToken: a,
            socketPath: a,
            responseEncoding: a,
            validateStatus: l,
          };
          return (
            n.forEach(Object.keys(e).concat(Object.keys(t)), function (e) {
              var t = c[e] || r,
                s = t(e);
              (n.isUndefined(s) && t !== l) || (i[e] = s);
            }),
            i
          );
        };
      },
      26: function (e, t, i) {
        "use strict";
        var n = i(648);
        e.exports = function (e, t, i) {
          var s = i.config.validateStatus;
          i.status && s && !s(i.status)
            ? t(
                new n(
                  "Request failed with status code " + i.status,
                  [n.ERR_BAD_REQUEST, n.ERR_BAD_RESPONSE][
                    Math.floor(i.status / 100) - 4
                  ],
                  i.config,
                  i.request,
                  i,
                ),
              )
            : e(i);
        };
      },
      527: function (e, t, i) {
        "use strict";
        var n = i(867),
          s = i(546);
        e.exports = function (e, t, i) {
          var r = this || s;
          return (
            n.forEach(i, function (i) {
              e = i.call(r, e, t);
            }),
            e
          );
        };
      },
      546: function (e, t, i) {
        "use strict";
        var n = i(867),
          s = i(16),
          r = i(648),
          o = i(874),
          a = i(675),
          l = { "Content-Type": "application/x-www-form-urlencoded" };
        function c(e, t) {
          !n.isUndefined(e) &&
            n.isUndefined(e["Content-Type"]) &&
            (e["Content-Type"] = t);
        }
        var u,
          d = {
            transitional: o,
            adapter:
              (("undefined" != typeof XMLHttpRequest ||
                ("undefined" != typeof process &&
                  "[object process]" ===
                    Object.prototype.toString.call(process))) &&
                (u = i(448)),
              u),
            transformRequest: [
              function (e, t) {
                if (
                  (s(t, "Accept"),
                  s(t, "Content-Type"),
                  n.isFormData(e) ||
                    n.isArrayBuffer(e) ||
                    n.isBuffer(e) ||
                    n.isStream(e) ||
                    n.isFile(e) ||
                    n.isBlob(e))
                )
                  return e;
                if (n.isArrayBufferView(e)) return e.buffer;
                if (n.isURLSearchParams(e))
                  return (
                    c(t, "application/x-www-form-urlencoded;charset=utf-8"),
                    e.toString()
                  );
                var i,
                  r = n.isObject(e),
                  o = t && t["Content-Type"];
                if (
                  (i = n.isFileList(e)) ||
                  (r && "multipart/form-data" === o)
                ) {
                  var l = this.env && this.env.FormData;
                  return a(i ? { "files[]": e } : e, l && new l());
                }
                return r || "application/json" === o
                  ? (c(t, "application/json"),
                    (function (e, t, i) {
                      if (n.isString(e))
                        try {
                          return ((0, JSON.parse)(e), n.trim(e));
                        } catch (e) {
                          if ("SyntaxError" !== e.name) throw e;
                        }
                      return (0, JSON.stringify)(e);
                    })(e))
                  : e;
              },
            ],
            transformResponse: [
              function (e) {
                var t = this.transitional || d.transitional,
                  i = t && t.silentJSONParsing,
                  s = t && t.forcedJSONParsing,
                  o = !i && "json" === this.responseType;
                if (o || (s && n.isString(e) && e.length))
                  try {
                    return JSON.parse(e);
                  } catch (e) {
                    if (o) {
                      if ("SyntaxError" === e.name)
                        throw r.from(
                          e,
                          r.ERR_BAD_RESPONSE,
                          this,
                          null,
                          this.response,
                        );
                      throw e;
                    }
                  }
                return e;
              },
            ],
            timeout: 0,
            xsrfCookieName: "XSRF-TOKEN",
            xsrfHeaderName: "X-XSRF-TOKEN",
            maxContentLength: -1,
            maxBodyLength: -1,
            env: { FormData: i(623) },
            validateStatus: function (e) {
              return e >= 200 && e < 300;
            },
            headers: {
              common: { Accept: "application/json, text/plain, */*" },
            },
          };
        (n.forEach(["delete", "get", "head"], function (e) {
          d.headers[e] = {};
        }),
          n.forEach(["post", "put", "patch"], function (e) {
            d.headers[e] = n.merge(l);
          }),
          (e.exports = d));
      },
      874: function (e) {
        "use strict";
        e.exports = {
          silentJSONParsing: !0,
          forcedJSONParsing: !0,
          clarifyTimeoutError: !1,
        };
      },
      288: function (e) {
        e.exports = { version: "0.27.2" };
      },
      849: function (e) {
        "use strict";
        e.exports = function (e, t) {
          return function () {
            for (var i = new Array(arguments.length), n = 0; n < i.length; n++)
              i[n] = arguments[n];
            return e.apply(t, i);
          };
        };
      },
      327: function (e, t, i) {
        "use strict";
        var n = i(867);
        function s(e) {
          return encodeURIComponent(e)
            .replace(/%3A/gi, ":")
            .replace(/%24/g, "$")
            .replace(/%2C/gi, ",")
            .replace(/%20/g, "+")
            .replace(/%5B/gi, "[")
            .replace(/%5D/gi, "]");
        }
        e.exports = function (e, t, i) {
          if (!t) return e;
          var r;
          if (i) r = i(t);
          else if (n.isURLSearchParams(t)) r = t.toString();
          else {
            var o = [];
            (n.forEach(t, function (e, t) {
              null != e &&
                (n.isArray(e) ? (t += "[]") : (e = [e]),
                n.forEach(e, function (e) {
                  (n.isDate(e)
                    ? (e = e.toISOString())
                    : n.isObject(e) && (e = JSON.stringify(e)),
                    o.push(s(t) + "=" + s(e)));
                }));
            }),
              (r = o.join("&")));
          }
          if (r) {
            var a = e.indexOf("#");
            (-1 !== a && (e = e.slice(0, a)),
              (e += (-1 === e.indexOf("?") ? "?" : "&") + r));
          }
          return e;
        };
      },
      303: function (e) {
        "use strict";
        e.exports = function (e, t) {
          return t ? e.replace(/\/+$/, "") + "/" + t.replace(/^\/+/, "") : e;
        };
      },
      372: function (e, t, i) {
        "use strict";
        var n = i(867);
        e.exports = n.isStandardBrowserEnv()
          ? {
              write: function (e, t, i, s, r, o) {
                var a = [];
                (a.push(e + "=" + encodeURIComponent(t)),
                  n.isNumber(i) &&
                    a.push("expires=" + new Date(i).toGMTString()),
                  n.isString(s) && a.push("path=" + s),
                  n.isString(r) && a.push("domain=" + r),
                  !0 === o && a.push("secure"),
                  (document.cookie = a.join("; ")));
              },
              read: function (e) {
                var t = document.cookie.match(
                  new RegExp("(^|;\\s*)(" + e + ")=([^;]*)"),
                );
                return t ? decodeURIComponent(t[3]) : null;
              },
              remove: function (e) {
                this.write(e, "", Date.now() - 864e5);
              },
            }
          : {
              write: function () {},
              read: function () {
                return null;
              },
              remove: function () {},
            };
      },
      793: function (e) {
        "use strict";
        e.exports = function (e) {
          return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
        };
      },
      268: function (e, t, i) {
        "use strict";
        var n = i(867);
        e.exports = function (e) {
          return n.isObject(e) && !0 === e.isAxiosError;
        };
      },
      985: function (e, t, i) {
        "use strict";
        var n = i(867);
        e.exports = n.isStandardBrowserEnv()
          ? (function () {
              var e,
                t = /(msie|trident)/i.test(navigator.userAgent),
                i = document.createElement("a");
              function s(e) {
                var n = e;
                return (
                  t && (i.setAttribute("href", n), (n = i.href)),
                  i.setAttribute("href", n),
                  {
                    href: i.href,
                    protocol: i.protocol ? i.protocol.replace(/:$/, "") : "",
                    host: i.host,
                    search: i.search ? i.search.replace(/^\?/, "") : "",
                    hash: i.hash ? i.hash.replace(/^#/, "") : "",
                    hostname: i.hostname,
                    port: i.port,
                    pathname:
                      "/" === i.pathname.charAt(0)
                        ? i.pathname
                        : "/" + i.pathname,
                  }
                );
              }
              return (
                (e = s(window.location.href)),
                function (t) {
                  var i = n.isString(t) ? s(t) : t;
                  return i.protocol === e.protocol && i.host === e.host;
                }
              );
            })()
          : function () {
              return !0;
            };
      },
      16: function (e, t, i) {
        "use strict";
        var n = i(867);
        e.exports = function (e, t) {
          n.forEach(e, function (i, n) {
            n !== t &&
              n.toUpperCase() === t.toUpperCase() &&
              ((e[t] = i), delete e[n]);
          });
        };
      },
      623: function (e) {
        e.exports = null;
      },
      109: function (e, t, i) {
        "use strict";
        var n = i(867),
          s = [
            "age",
            "authorization",
            "content-length",
            "content-type",
            "etag",
            "expires",
            "from",
            "host",
            "if-modified-since",
            "if-unmodified-since",
            "last-modified",
            "location",
            "max-forwards",
            "proxy-authorization",
            "referer",
            "retry-after",
            "user-agent",
          ];
        e.exports = function (e) {
          var t,
            i,
            r,
            o = {};
          return e
            ? (n.forEach(e.split("\n"), function (e) {
                if (
                  ((r = e.indexOf(":")),
                  (t = n.trim(e.substr(0, r)).toLowerCase()),
                  (i = n.trim(e.substr(r + 1))),
                  t)
                ) {
                  if (o[t] && s.indexOf(t) >= 0) return;
                  o[t] =
                    "set-cookie" === t
                      ? (o[t] ? o[t] : []).concat([i])
                      : o[t]
                        ? o[t] + ", " + i
                        : i;
                }
              }),
              o)
            : o;
        };
      },
      205: function (e) {
        "use strict";
        e.exports = function (e) {
          var t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
          return (t && t[1]) || "";
        };
      },
      713: function (e) {
        "use strict";
        e.exports = function (e) {
          return function (t) {
            return e.apply(null, t);
          };
        };
      },
      675: function (e, t, i) {
        "use strict";
        var n = i(867);
        e.exports = function (e, t) {
          t = t || new FormData();
          var i = [];
          function s(e) {
            return null === e
              ? ""
              : n.isDate(e)
                ? e.toISOString()
                : n.isArrayBuffer(e) || n.isTypedArray(e)
                  ? "function" == typeof Blob
                    ? new Blob([e])
                    : Buffer.from(e)
                  : e;
          }
          return (
            (function e(r, o) {
              if (n.isPlainObject(r) || n.isArray(r)) {
                if (-1 !== i.indexOf(r))
                  throw Error("Circular reference detected in " + o);
                (i.push(r),
                  n.forEach(r, function (i, r) {
                    if (!n.isUndefined(i)) {
                      var a,
                        l = o ? o + "." + r : r;
                      if (i && !o && "object" == typeof i)
                        if (n.endsWith(r, "{}")) i = JSON.stringify(i);
                        else if (n.endsWith(r, "[]") && (a = n.toArray(i)))
                          return void a.forEach(function (e) {
                            !n.isUndefined(e) && t.append(l, s(e));
                          });
                      e(i, l);
                    }
                  }),
                  i.pop());
              } else t.append(o, s(r));
            })(e),
            t
          );
        };
      },
      875: function (e, t, i) {
        "use strict";
        var n = i(288).version,
          s = i(648),
          r = {};
        ["object", "boolean", "number", "function", "string", "symbol"].forEach(
          function (e, t) {
            r[e] = function (i) {
              return typeof i === e || "a" + (t < 1 ? "n " : " ") + e;
            };
          },
        );
        var o = {};
        ((r.transitional = function (e, t, i) {
          function r(e, t) {
            return (
              "[Axios v" +
              n +
              "] Transitional option '" +
              e +
              "'" +
              t +
              (i ? ". " + i : "")
            );
          }
          return function (i, n, a) {
            if (!1 === e)
              throw new s(
                r(n, " has been removed" + (t ? " in " + t : "")),
                s.ERR_DEPRECATED,
              );
            return (
              t &&
                !o[n] &&
                ((o[n] = !0),
                console.warn(
                  r(
                    n,
                    " has been deprecated since v" +
                      t +
                      " and will be removed in the near future",
                  ),
                )),
              !e || e(i, n, a)
            );
          };
        }),
          (e.exports = {
            assertOptions: function (e, t, i) {
              if ("object" != typeof e)
                throw new s(
                  "options must be an object",
                  s.ERR_BAD_OPTION_VALUE,
                );
              for (var n = Object.keys(e), r = n.length; r-- > 0; ) {
                var o = n[r],
                  a = t[o];
                if (a) {
                  var l = e[o],
                    c = void 0 === l || a(l, o, e);
                  if (!0 !== c)
                    throw new s(
                      "option " + o + " must be " + c,
                      s.ERR_BAD_OPTION_VALUE,
                    );
                } else if (!0 !== i)
                  throw new s("Unknown option " + o, s.ERR_BAD_OPTION);
              }
            },
            validators: r,
          }));
      },
      867: function (e, t, i) {
        "use strict";
        var n,
          s = i(849),
          r = Object.prototype.toString,
          o =
            ((n = Object.create(null)),
            function (e) {
              var t = r.call(e);
              return n[t] || (n[t] = t.slice(8, -1).toLowerCase());
            });
        function a(e) {
          return (
            (e = e.toLowerCase()),
            function (t) {
              return o(t) === e;
            }
          );
        }
        function l(e) {
          return Array.isArray(e);
        }
        function c(e) {
          return void 0 === e;
        }
        var u = a("ArrayBuffer");
        function d(e) {
          return null !== e && "object" == typeof e;
        }
        function h(e) {
          if ("object" !== o(e)) return !1;
          var t = Object.getPrototypeOf(e);
          return null === t || t === Object.prototype;
        }
        var p = a("Date"),
          f = a("File"),
          m = a("Blob"),
          g = a("FileList");
        function v(e) {
          return "[object Function]" === r.call(e);
        }
        var b = a("URLSearchParams");
        function y(e, t) {
          if (null != e)
            if (("object" != typeof e && (e = [e]), l(e)))
              for (var i = 0, n = e.length; i < n; i++)
                t.call(null, e[i], i, e);
            else
              for (var s in e)
                Object.prototype.hasOwnProperty.call(e, s) &&
                  t.call(null, e[s], s, e);
        }
        var w,
          x =
            ((w =
              "undefined" != typeof Uint8Array &&
              Object.getPrototypeOf(Uint8Array)),
            function (e) {
              return w && e instanceof w;
            });
        e.exports = {
          isArray: l,
          isArrayBuffer: u,
          isBuffer: function (e) {
            return (
              null !== e &&
              !c(e) &&
              null !== e.constructor &&
              !c(e.constructor) &&
              "function" == typeof e.constructor.isBuffer &&
              e.constructor.isBuffer(e)
            );
          },
          isFormData: function (e) {
            var t = "[object FormData]";
            return (
              e &&
              (("function" == typeof FormData && e instanceof FormData) ||
                r.call(e) === t ||
                (v(e.toString) && e.toString() === t))
            );
          },
          isArrayBufferView: function (e) {
            return "undefined" != typeof ArrayBuffer && ArrayBuffer.isView
              ? ArrayBuffer.isView(e)
              : e && e.buffer && u(e.buffer);
          },
          isString: function (e) {
            return "string" == typeof e;
          },
          isNumber: function (e) {
            return "number" == typeof e;
          },
          isObject: d,
          isPlainObject: h,
          isUndefined: c,
          isDate: p,
          isFile: f,
          isBlob: m,
          isFunction: v,
          isStream: function (e) {
            return d(e) && v(e.pipe);
          },
          isURLSearchParams: b,
          isStandardBrowserEnv: function () {
            return (
              ("undefined" == typeof navigator ||
                ("ReactNative" !== navigator.product &&
                  "NativeScript" !== navigator.product &&
                  "NS" !== navigator.product)) &&
              "undefined" != typeof window &&
              "undefined" != typeof document
            );
          },
          forEach: y,
          merge: function e() {
            var t = {};
            function i(i, n) {
              h(t[n]) && h(i)
                ? (t[n] = e(t[n], i))
                : h(i)
                  ? (t[n] = e({}, i))
                  : l(i)
                    ? (t[n] = i.slice())
                    : (t[n] = i);
            }
            for (var n = 0, s = arguments.length; n < s; n++)
              y(arguments[n], i);
            return t;
          },
          extend: function (e, t, i) {
            return (
              y(t, function (t, n) {
                e[n] = i && "function" == typeof t ? s(t, i) : t;
              }),
              e
            );
          },
          trim: function (e) {
            return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "");
          },
          stripBOM: function (e) {
            return (65279 === e.charCodeAt(0) && (e = e.slice(1)), e);
          },
          inherits: function (e, t, i, n) {
            ((e.prototype = Object.create(t.prototype, n)),
              (e.prototype.constructor = e),
              i && Object.assign(e.prototype, i));
          },
          toFlatObject: function (e, t, i) {
            var n,
              s,
              r,
              o = {};
            t = t || {};
            do {
              for (s = (n = Object.getOwnPropertyNames(e)).length; s-- > 0; )
                o[(r = n[s])] || ((t[r] = e[r]), (o[r] = !0));
              e = Object.getPrototypeOf(e);
            } while (e && (!i || i(e, t)) && e !== Object.prototype);
            return t;
          },
          kindOf: o,
          kindOfTest: a,
          endsWith: function (e, t, i) {
            ((e = String(e)),
              (void 0 === i || i > e.length) && (i = e.length),
              (i -= t.length));
            var n = e.indexOf(t, i);
            return -1 !== n && n === i;
          },
          toArray: function (e) {
            if (!e) return null;
            var t = e.length;
            if (c(t)) return null;
            for (var i = new Array(t); t-- > 0; ) i[t] = e[t];
            return i;
          },
          isTypedArray: x,
          isFileList: g,
        };
      },
      274: function () {
        document.addEventListener("DOMContentLoaded", function () {
          var e = document.querySelectorAll("[data-fav]"),
            t = document.querySelectorAll("[data-fav-text]");
          (e.forEach(function (e) {
            e.addEventListener("click", function (t) {
              (t.preventDefault(), e.classList.toggle("active"));
            });
          }),
            t.forEach(function (e) {
              e.addEventListener("click", function (t) {
                var i = e.querySelector("[data-fav-text-tmpl]");
                e.classList.contains("active")
                  ? (i.innerText = i.getAttribute("data-fav-text-tmpl"))
                  : (i.innerText = i.getAttribute("data-fav-text-remove"));
              });
            }));
        });
      },
      115: function () {
        document.addEventListener("DOMContentLoaded", function () {
          var e = document.querySelector("[data-top]");
          (document.addEventListener("scroll", function () {
            window.pageYOffset > 500
              ? e.classList.add("active")
              : e.classList.remove("active");
          }),
            e.addEventListener("click", function (e) {
              (e.preventDefault(),
                window.scrollTo({ top: 0, left: 0, behavior: "smooth" }));
            }));
        });
      },
      383: function () {
        function e(t) {
          return (
            (e =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            e(t)
          );
        }
        function t(t, i) {
          for (var n = 0; n < i.length; n++) {
            var s = i[n];
            ((s.enumerable = s.enumerable || !1),
              (s.configurable = !0),
              "value" in s && (s.writable = !0),
              Object.defineProperty(
                t,
                (void 0,
                (r = (function (t, i) {
                  if ("object" !== e(t) || null === t) return t;
                  var n = t[Symbol.toPrimitive];
                  if (void 0 !== n) {
                    var s = n.call(t, "string");
                    if ("object" !== e(s)) return s;
                    throw new TypeError(
                      "@@toPrimitive must return a primitive value.",
                    );
                  }
                  return String(t);
                })(s.key)),
                "symbol" === e(r) ? r : String(r)),
                s,
              ));
          }
          var r;
        }
        document.addEventListener("DOMContentLoaded", function () {
          document.querySelectorAll("[data-collapse]").forEach(function (e) {
            e.querySelectorAll(".collapse__wrapper").forEach(function (e) {
              new i(e);
            });
          });
        });
        var i = (function () {
          function e(t) {
            if (
              ((function (e, t) {
                if (!(e instanceof t))
                  throw new TypeError("Cannot call a class as a function");
              })(this, e),
              t &&
                ((this.el = t),
                (this.trigger = this.el.querySelector(
                  "[data-collapse-trigger]",
                )),
                (this.icon = this.el.querySelector("[data-collapse-icon]")),
                (this.content = this.el.querySelector(
                  "[data-collapse-content]",
                )),
                this.trigger && this.content))
            ) {
              var i = this.el.closest("[data-duration]");
              ((this.duration = i ? i.getAttribute("data-duration") : "700"),
                this.firstInit(),
                this.setListeners());
            }
          }
          var i, n;
          return (
            (i = e),
            (n = [
              {
                key: "setListeners",
                value: function () {
                  var e = this;
                  this.trigger &&
                    (this.trigger.addEventListener("click", function () {
                      e.toggle();
                    }),
                    window.addEventListener("resize", function () {
                      e.firstInit();
                    }));
                },
              },
              {
                key: "firstInit",
                value: function () {
                  this.trigger.classList.contains("active") &&
                    this.addProperties();
                },
              },
              {
                key: "addProperties",
                value: function () {
                  var e = this.content,
                    t = this.icon,
                    i = this.trigger,
                    n = e.scrollHeight;
                  ((e.style.transition = "max-height ".concat(
                    this.duration,
                    "ms ease",
                  )),
                    e.classList.add("collapsing"),
                    e.classList.remove("collapsing"),
                    e.classList.add("collapse-show"),
                    null == t || t.classList.add("active"),
                    i.classList.add("active"),
                    (e.style.maxHeight = "".concat(n, "px")),
                    (e.style.height = "".concat(n, "px")));
                },
              },
              {
                key: "show",
                value: function () {
                  var e = this.content;
                  e.classList.contains("collapsing") ||
                    e.classList.contains("collapse-show") ||
                    this.addProperties();
                },
              },
              {
                key: "hide",
                value: function () {
                  var e = this.content,
                    t = this.icon,
                    i = this.trigger;
                  !e.classList.contains("collapsing") &&
                    e.classList.contains("collapse-show") &&
                    (e.classList.remove("collapse-show"),
                    null == t || t.classList.remove("active"),
                    i.classList.remove("active"),
                    e.classList.add("collapsing"),
                    e.classList.remove("collapsing"),
                    (e.style.maxHeight = ""));
                },
              },
              {
                key: "toggle",
                value: function () {
                  if (this.content) {
                    var e = this.content;
                    (document
                      .querySelectorAll("[data-collapse]")
                      .forEach(function (t) {
                        if (t) {
                          var i = t.querySelectorAll("[data-collapse-content]"),
                            n = t.querySelectorAll("[data-collapse-icon]"),
                            s = t.querySelectorAll("[data-collapse-trigger]");
                          i.forEach(function (i) {
                            i === e ||
                              t.hasAttribute("data-collapse-multiple") ||
                              (i.classList.remove("collapse-show"),
                              (i.style.maxHeight = ""),
                              n.forEach(function (e) {
                                e && e.classList.remove("active");
                              }),
                              s.forEach(function (e) {
                                e && e.classList.remove("active");
                              }));
                          });
                        }
                      }),
                      e.classList.contains("collapse-show")
                        ? this.hide()
                        : this.show());
                  }
                },
              },
            ]) && t(i.prototype, n),
            Object.defineProperty(i, "prototype", { writable: !1 }),
            e
          );
        })();
      },
      349: function () {
        var e = document.querySelector("input");
        if (e) {
          var t = new RegExp(
            "^([A-Za-z0-9_-]+\\.)*[A-Za-z0-9_-]+@[A-Za-z0-9_-]+(\\.[A-Za-z0-9_-]+)*\\.[A-Za-z]{2,6}$",
          );
          e.addEventListener("change", function () {
            t.test(e.value)
              ? console.log("valid")
              : console.log("you are such a dump");
          });
        }
      },
      976: function () {
        document.addEventListener("DOMContentLoaded", function () {
          var e = document.querySelector("[data-toggle-menu]"),
            t = document.querySelector("[data-mobile-menu]");
          e &&
            t &&
            document.addEventListener("click", function (i) {
              e.contains(i.target) && !e.classList.contains("active")
                ? (i.preventDefault(),
                  t.classList.add("active"),
                  e.classList.add("active"),
                  setTimeout(function () {
                    document.body.classList.add("overlay");
                  }, 200))
                : (i.target != e && t.contains(i.target)) ||
                  !e.classList.contains("active") ||
                  (i.preventDefault(),
                  t.classList.remove("active"),
                  e.classList.remove("active"),
                  setTimeout(function () {
                    document.body.classList.remove("overlay");
                  }, 200));
            });
        });
      },
      466: function () {
        document.addEventListener("DOMContentLoaded", function () {
          var e = document.querySelector("[data-search-button-mobile]"),
            t = document.querySelector("[data-search-field-mobile]");
          e &&
            t &&
            document.addEventListener("click", function (i) {
              e.contains(i.target) && !e.classList.contains("active")
                ? (i.preventDefault(),
                  t.classList.add("active"),
                  e.classList.add("active"),
                  setTimeout(function () {
                    document.body.classList.add("overlay");
                  }, 100))
                : (i.target != e && t.contains(i.target)) ||
                  !e.classList.contains("active") ||
                  (i.preventDefault(),
                  t.classList.remove("active"),
                  e.classList.remove("active"),
                  setTimeout(function () {
                    document.body.classList.remove("overlay");
                  }, 100));
            });
        });
      },
      987: function () {
        function e(t) {
          return (
            (e =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            e(t)
          );
        }
        function t(t, i) {
          for (var n = 0; n < i.length; n++) {
            var s = i[n];
            ((s.enumerable = s.enumerable || !1),
              (s.configurable = !0),
              "value" in s && (s.writable = !0),
              Object.defineProperty(
                t,
                (void 0,
                (r = (function (t, i) {
                  if ("object" !== e(t) || null === t) return t;
                  var n = t[Symbol.toPrimitive];
                  if (void 0 !== n) {
                    var s = n.call(t, "string");
                    if ("object" !== e(s)) return s;
                    throw new TypeError(
                      "@@toPrimitive must return a primitive value.",
                    );
                  }
                  return String(t);
                })(s.key)),
                "symbol" === e(r) ? r : String(r)),
                s,
              ));
          }
          var r;
        }
        document.addEventListener("DOMContentLoaded", function () {
          document.querySelectorAll("[data-select]").forEach(function (e) {
            new i(e);
          });
        });
        var i = (function () {
          function e(t) {
            (!(function (e, t) {
              if (!(e instanceof t))
                throw new TypeError("Cannot call a class as a function");
            })(this, e),
              (this.select = t),
              (this.btn = this.select.querySelector("[data-select-btn]")),
              (this.list = this.select.querySelector("[data-select-list]")),
              (this.items = this.list.querySelectorAll("li")),
              (this.input = this.select.querySelector("[data-select-input]")),
              this.listeners());
          }
          var i, n;
          return (
            (i = e),
            (n = [
              {
                key: "listeners",
                value: function () {
                  var e = this;
                  (this.btn.addEventListener("click", function (t) {
                    (t.preventDefault(),
                      e.list.classList.toggle("visible"),
                      e.btn.classList.toggle("active"));
                  }),
                    this.items.forEach(function (t) {
                      t.addEventListener("click", function (i) {
                        (i.preventDefault(),
                          (e.btn.innerText = t.innerText),
                          e.list.classList.remove("visible"));
                      });
                    }),
                    document.addEventListener("click", function (t) {
                      (t.preventDefault(),
                        t.target !== e.btn && e.hideSelectsList());
                    }),
                    document.addEventListener("keydown", function (t) {
                      (t.preventDefault(),
                        ("Tab" !== t.key && "Escape" !== t.key) ||
                          e.hideSelectsList());
                    }));
                },
              },
              {
                key: "hideSelectsList",
                value: function () {
                  (this.list.classList.remove("visible"),
                    this.btn.classList.remove("active"));
                },
              },
            ]) && t(i.prototype, n),
            Object.defineProperty(i, "prototype", { writable: !1 }),
            e
          );
        })();
      },
      132: function () {
        function e(t) {
          return (
            (e =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            e(t)
          );
        }
        function t(t, i) {
          for (var n = 0; n < i.length; n++) {
            var s = i[n];
            ((s.enumerable = s.enumerable || !1),
              (s.configurable = !0),
              "value" in s && (s.writable = !0),
              Object.defineProperty(
                t,
                (void 0,
                (r = (function (t, i) {
                  if ("object" !== e(t) || null === t) return t;
                  var n = t[Symbol.toPrimitive];
                  if (void 0 !== n) {
                    var s = n.call(t, "string");
                    if ("object" !== e(s)) return s;
                    throw new TypeError(
                      "@@toPrimitive must return a primitive value.",
                    );
                  }
                  return String(t);
                })(s.key)),
                "symbol" === e(r) ? r : String(r)),
                s,
              ));
          }
          var r;
        }
        document.addEventListener("DOMContentLoaded", function () {
          document
            .querySelectorAll("[data-show-trigger]")
            .forEach(function (e) {
              new i(e);
            });
        });
        var i = (function () {
          function e(t) {
            (!(function (e, t) {
              if (!(e instanceof t))
                throw new TypeError("Cannot call a class as a function");
            })(this, e),
              (this.link = t),
              (this.parent = t.closest("[data-show-wrap]")),
              (this.block = this.parent.querySelector("[data-show-block]")),
              this.listeners());
          }
          var i, n;
          return (
            (i = e),
            (n = [
              {
                key: "listeners",
                value: function () {
                  var e = this;
                  this.link.addEventListener("click", function (t) {
                    (t.preventDefault(),
                      e.link.classList.contains("open")
                        ? (e.link.classList.remove("open"),
                          (e.link.innerText =
                            e.link.getAttribute("data-show-trigger")),
                          (e.block.style.height = ""),
                          setTimeout(function () {
                            e.parent.style.zIndex = "";
                          }, 1e3))
                        : ((e.block.style.height = "".concat(
                            e.block.scrollHeight,
                            "px",
                          )),
                          (e.parent.style.zIndex = "999"),
                          e.link.classList.add("open"),
                          (e.link.innerText = "Скрыть")));
                  });
                },
              },
            ]) && t(i.prototype, n),
            Object.defineProperty(i, "prototype", { writable: !1 }),
            e
          );
        })();
      },
      676: function () {
        function e(t) {
          return (
            (e =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            e(t)
          );
        }
        function t(t, i) {
          for (var n = 0; n < i.length; n++) {
            var s = i[n];
            ((s.enumerable = s.enumerable || !1),
              (s.configurable = !0),
              "value" in s && (s.writable = !0),
              Object.defineProperty(
                t,
                (void 0,
                (r = (function (t, i) {
                  if ("object" !== e(t) || null === t) return t;
                  var n = t[Symbol.toPrimitive];
                  if (void 0 !== n) {
                    var s = n.call(t, "string");
                    if ("object" !== e(s)) return s;
                    throw new TypeError(
                      "@@toPrimitive must return a primitive value.",
                    );
                  }
                  return String(t);
                })(s.key)),
                "symbol" === e(r) ? r : String(r)),
                s,
              ));
          }
          var r;
        }
        document.addEventListener("DOMContentLoaded", function () {
          document.querySelectorAll("[data-open]").forEach(function (e) {
            new i(e);
          });
        });
        var i = (function () {
          function e(t) {
            (!(function (e, t) {
              if (!(e instanceof t))
                throw new TypeError("Cannot call a class as a function");
            })(this, e),
              (this.btn = t),
              (this.type = this.btn.getAttribute("data-open")),
              (this.block = document.querySelector(
                "[data-".concat(this.type, "]"),
              )),
              (this.btnClose = this.block.querySelector("[data-close]")),
              this.listeners());
          }
          var i, n;
          return (
            (i = e),
            (n = [
              {
                key: "listeners",
                value: function () {
                  var e = this;
                  (this.btn.addEventListener("click", function (t) {
                    (t.preventDefault(), e.btn.classList.add("open"), e.open());
                  }),
                    this.btnClose.addEventListener("click", function (t) {
                      (t.preventDefault(),
                        e.btn.classList.remove("open"),
                        e.close());
                    }));
                },
              },
              {
                key: "open",
                value: function () {
                  (this.block.classList.add("filter--open"),
                    (this.block.style.height = "".concat(
                      this.block.scrollHeight,
                      "px",
                    )),
                    document.body.classList.add("overlay"));
                },
              },
              {
                key: "close",
                value: function () {
                  ((this.block.style.height = ""),
                    this.block.classList.remove("filter--open"),
                    document.body.classList.remove("overlay"));
                },
              },
            ]) && t(i.prototype, n),
            Object.defineProperty(i, "prototype", { writable: !1 }),
            e
          );
        })();
      },
      228: function () {
        function e(t) {
          return (
            (e =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            e(t)
          );
        }
        function t(t, i) {
          for (var n = 0; n < i.length; n++) {
            var s = i[n];
            ((s.enumerable = s.enumerable || !1),
              (s.configurable = !0),
              "value" in s && (s.writable = !0),
              Object.defineProperty(
                t,
                (void 0,
                (r = (function (t, i) {
                  if ("object" !== e(t) || null === t) return t;
                  var n = t[Symbol.toPrimitive];
                  if (void 0 !== n) {
                    var s = n.call(t, "string");
                    if ("object" !== e(s)) return s;
                    throw new TypeError(
                      "@@toPrimitive must return a primitive value.",
                    );
                  }
                  return String(t);
                })(s.key)),
                "symbol" === e(r) ? r : String(r)),
                s,
              ));
          }
          var r;
        }
        document.addEventListener("DOMContentLoaded", function () {
          document.querySelectorAll("[data-sort-list]").forEach(function (e) {
            new i(e);
          });
        });
        var i = (function () {
          function e(t) {
            (!(function (e, t) {
              if (!(e instanceof t))
                throw new TypeError("Cannot call a class as a function");
            })(this, e),
              (this.item = t),
              (this.articles = t.querySelectorAll("[data-sort-item]")),
              (this.btnSort = t.querySelectorAll("[data-sort-btn]")),
              this.setListeners());
          }
          var i, n;
          return (
            (i = e),
            (n = [
              {
                key: "setListeners",
                value: function () {
                  var e = this;
                  this.btnSort.forEach(function (t) {
                    t.addEventListener("click", function (i) {
                      (i.preventDefault(),
                        e.btnSort.forEach(function (t) {
                          e.removeClass(t, "active");
                        }),
                        e.setClass(t, "active"));
                      var n = t.getAttribute("data-sort-btn");
                      e.articles.forEach(function (t) {
                        "all" == n
                          ? e.removeClass(t, "hidden")
                          : t.getAttribute("data-sort-item") != n
                            ? e.setClass(t, "hidden")
                            : e.removeClass(t, "hidden");
                      });
                    });
                  });
                },
              },
              {
                key: "setClass",
                value: function (e) {
                  var t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : "";
                  e.classList.add("".concat(t));
                },
              },
              {
                key: "removeClass",
                value: function (e) {
                  var t =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : "";
                  e.classList.remove("".concat(t));
                },
              },
            ]),
            n && t(i.prototype, n),
            Object.defineProperty(i, "prototype", { writable: !1 }),
            e
          );
        })();
      },
      955: function () {
        function e(t) {
          return (
            (e =
              "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
                ? function (e) {
                    return typeof e;
                  }
                : function (e) {
                    return e &&
                      "function" == typeof Symbol &&
                      e.constructor === Symbol &&
                      e !== Symbol.prototype
                      ? "symbol"
                      : typeof e;
                  }),
            e(t)
          );
        }
        function t(t, i) {
          for (var n = 0; n < i.length; n++) {
            var s = i[n];
            ((s.enumerable = s.enumerable || !1),
              (s.configurable = !0),
              "value" in s && (s.writable = !0),
              Object.defineProperty(
                t,
                (void 0,
                (r = (function (t, i) {
                  if ("object" !== e(t) || null === t) return t;
                  var n = t[Symbol.toPrimitive];
                  if (void 0 !== n) {
                    var s = n.call(t, "string");
                    if ("object" !== e(s)) return s;
                    throw new TypeError(
                      "@@toPrimitive must return a primitive value.",
                    );
                  }
                  return String(t);
                })(s.key)),
                "symbol" === e(r) ? r : String(r)),
                s,
              ));
          }
          var r;
        }
        document.addEventListener("DOMContentLoaded", function () {
          document
            .querySelectorAll("[data-tabs-container]")
            .forEach(function (e) {
              return new i(e);
            });
        });
        var i = (function () {
          function e(t) {
            (!(function (e, t) {
              if (!(e instanceof t))
                throw new TypeError("Cannot call a class as a function");
            })(this, e),
              t &&
                ((this.item = t),
                (this.trigger = t.querySelectorAll("[data-tabs-trigger]")),
                (this.content = t.querySelectorAll("[data-tabs-list]")),
                0 !== this.trigger.length &&
                  0 !== this.content.length &&
                  this.setListeners()));
          }
          var i, n;
          return (
            (i = e),
            (n = [
              {
                key: "setListeners",
                value: function () {
                  this.setActiveTab();
                },
              },
              {
                key: "setActiveTab",
                value: function () {
                  var e = this;
                  this.trigger.forEach(function (t) {
                    t.addEventListener("click", function () {
                      var i = e.item.querySelectorAll("[data-tabs-trigger]"),
                        n = e.item.querySelectorAll("[data-tabs-list]");
                      (i.forEach(function (e) {
                        e.classList.remove("active");
                      }),
                        n.forEach(function (e) {
                          e.classList.remove("active");
                        }));
                      var s = t.getAttribute("data-tabs");
                      if (s) {
                        var r = document.getElementById(s);
                        r &&
                          (t.classList.add("active"),
                          r.classList.add("active"));
                      }
                    });
                  });
                },
              },
            ]) && t(i.prototype, n),
            Object.defineProperty(i, "prototype", { writable: !1 }),
            e
          );
        })();
      },
      483: function () {
        window.addEventListener("DOMContentLoaded", function () {
          [].forEach.call(
            document.querySelectorAll("[data-tel]"),
            function (e) {
              var t;
              function i(e) {
                (e.keyCode && (t = e.keyCode),
                  this.selectionStart < 3 && e.preventDefault());
                var i = "+7 (___) ___ ____",
                  n = 0,
                  s = i.replace(/\D/g, ""),
                  r = this.value.replace(/\D/g, ""),
                  o = i.replace(/[_\d]/g, function (e) {
                    return n < r.length ? r.charAt(n++) || s.charAt(n) : e;
                  });
                -1 != (n = o.indexOf("_")) &&
                  (n < 5 && (n = 3), (o = o.slice(0, n)));
                var a = i
                  .substr(0, this.value.length)
                  .replace(/_+/g, function (e) {
                    return "\\d{1,".concat(e.length, "}");
                  })
                  .replace(/[+()]/g, "\\$&");
                ((!(a = new RegExp("^".concat(a, "$"))).test(this.value) ||
                  this.value.length < 5 ||
                  (t > 47 && t < 58)) &&
                  (this.value = o),
                  "blur" == e.type &&
                    this.value.length < 5 &&
                    (this.value = ""));
              }
              (e.addEventListener("input", i, !1),
                e.addEventListener("focus", i, !1),
                e.addEventListener("blur", i, !1),
                e.addEventListener("keydown", i, !1));
            },
          );
        });
      },
    },
    t = {};
  function i(n) {
    var s = t[n];
    if (void 0 !== s) return s.exports;
    var r = (t[n] = { exports: {} });
    return (e[n](r, r.exports, i), r.exports);
  }
  ((i.n = function (e) {
    var t =
      e && e.__esModule
        ? function () {
            return e.default;
          }
        : function () {
            return e;
          };
    return (i.d(t, { a: t }), t);
  }),
    (i.d = function (e, t) {
      for (var n in t)
        i.o(t, n) &&
          !i.o(e, n) &&
          Object.defineProperty(e, n, { enumerable: !0, get: t[n] });
    }),
    (i.o = function (e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    }),
    (function () {
      "use strict";
      function e(e) {
        if (void 0 === e)
          throw new ReferenceError(
            "this hasn't been initialised - super() hasn't been called",
          );
        return e;
      }
      function t(e, t) {
        ((e.prototype = Object.create(t.prototype)),
          (e.prototype.constructor = e),
          (e.__proto__ = t));
      }
      var n,
        s,
        r,
        o,
        a,
        l,
        c,
        u,
        d,
        h,
        p,
        f = {
          autoSleep: 120,
          force3D: "auto",
          nullTargetWarn: 1,
          units: { lineHeight: "" },
        },
        m = { duration: 0.5, overwrite: !1, delay: 0 },
        g = 1e8,
        v = 1e-8,
        b = 2 * Math.PI,
        y = b / 4,
        w = 0,
        x = Math.sqrt,
        S = Math.cos,
        _ = Math.sin,
        T = function (e) {
          return "string" == typeof e;
        },
        E = function (e) {
          return "function" == typeof e;
        },
        C = function (e) {
          return "number" == typeof e;
        },
        P = function (e) {
          return void 0 === e;
        },
        M = function (e) {
          return "object" == typeof e;
        },
        O = function (e) {
          return !1 !== e;
        },
        k = function () {
          return "undefined" != typeof window;
        },
        A = function (e) {
          return E(e) || T(e);
        },
        L =
          ("function" == typeof ArrayBuffer && ArrayBuffer.isView) ||
          function () {},
        z = Array.isArray,
        D = /(?:-?\.?\d|\.)+/gi,
        R = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
        I = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
        F = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
        j = /[+-]=-?[.\d]+/,
        B = /[^,'"\[\]\s]+/gi,
        $ = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
        N = {},
        H = {},
        q = function (e) {
          return (H = be(e, N)) && bi;
        },
        W = function (e, t) {
          return console.warn(
            "Invalid property",
            e,
            "set to",
            t,
            "Missing plugin? gsap.registerPlugin()",
          );
        },
        X = function (e, t) {
          return !t && console.warn(e);
        },
        Y = function (e, t) {
          return (e && (N[e] = t) && H && (H[e] = t)) || N;
        },
        V = function () {
          return 0;
        },
        G = { suppressEvents: !0, isStart: !0, kill: !1 },
        U = { suppressEvents: !0, kill: !1 },
        Z = { suppressEvents: !0 },
        K = {},
        J = [],
        Q = {},
        ee = {},
        te = {},
        ie = 30,
        ne = [],
        se = "",
        re = function (e) {
          var t,
            i,
            n = e[0];
          if ((M(n) || E(n) || (e = [e]), !(t = (n._gsap || {}).harness))) {
            for (i = ne.length; i-- && !ne[i].targetTest(n); );
            t = ne[i];
          }
          for (i = e.length; i--; )
            (e[i] && (e[i]._gsap || (e[i]._gsap = new Lt(e[i], t)))) ||
              e.splice(i, 1);
          return e;
        },
        oe = function (e) {
          return e._gsap || re(Ue(e))[0]._gsap;
        },
        ae = function (e, t, i) {
          return (i = e[t]) && E(i)
            ? e[t]()
            : (P(i) && e.getAttribute && e.getAttribute(t)) || i;
        },
        le = function (e, t) {
          return (e = e.split(",")).forEach(t) || e;
        },
        ce = function (e) {
          return Math.round(1e5 * e) / 1e5 || 0;
        },
        ue = function (e) {
          return Math.round(1e7 * e) / 1e7 || 0;
        },
        de = function (e, t) {
          var i = t.charAt(0),
            n = parseFloat(t.substr(2));
          return (
            (e = parseFloat(e)),
            "+" === i ? e + n : "-" === i ? e - n : "*" === i ? e * n : e / n
          );
        },
        he = function (e, t) {
          for (var i = t.length, n = 0; e.indexOf(t[n]) < 0 && ++n < i; );
          return n < i;
        },
        pe = function () {
          var e,
            t,
            i = J.length,
            n = J.slice(0);
          for (Q = {}, J.length = 0, e = 0; e < i; e++)
            (t = n[e]) &&
              t._lazy &&
              (t.render(t._lazy[0], t._lazy[1], !0)._lazy = 0);
        },
        fe = function (e, t, i, n) {
          (J.length && !s && pe(),
            e.render(t, i, n || (s && t < 0 && (e._initted || e._startAt))),
            J.length && !s && pe());
        },
        me = function (e) {
          var t = parseFloat(e);
          return (t || 0 === t) && (e + "").match(B).length < 2
            ? t
            : T(e)
              ? e.trim()
              : e;
        },
        ge = function (e) {
          return e;
        },
        ve = function (e, t) {
          for (var i in t) i in e || (e[i] = t[i]);
          return e;
        },
        be = function (e, t) {
          for (var i in t) e[i] = t[i];
          return e;
        },
        ye = function e(t, i) {
          for (var n in i)
            "__proto__" !== n &&
              "constructor" !== n &&
              "prototype" !== n &&
              (t[n] = M(i[n]) ? e(t[n] || (t[n] = {}), i[n]) : i[n]);
          return t;
        },
        we = function (e, t) {
          var i,
            n = {};
          for (i in e) i in t || (n[i] = e[i]);
          return n;
        },
        xe = function (e) {
          var t,
            i = e.parent || o,
            n = e.keyframes
              ? ((t = z(e.keyframes)),
                function (e, i) {
                  for (var n in i)
                    n in e ||
                      ("duration" === n && t) ||
                      "ease" === n ||
                      (e[n] = i[n]);
                })
              : ve;
          if (O(e.inherit))
            for (; i; ) (n(e, i.vars.defaults), (i = i.parent || i._dp));
          return e;
        },
        Se = function (e, t, i, n, s) {
          (void 0 === i && (i = "_first"), void 0 === n && (n = "_last"));
          var r,
            o = e[n];
          if (s) for (r = t[s]; o && o[s] > r; ) o = o._prev;
          return (
            o
              ? ((t._next = o._next), (o._next = t))
              : ((t._next = e[i]), (e[i] = t)),
            t._next ? (t._next._prev = t) : (e[n] = t),
            (t._prev = o),
            (t.parent = t._dp = e),
            t
          );
        },
        _e = function (e, t, i, n) {
          (void 0 === i && (i = "_first"), void 0 === n && (n = "_last"));
          var s = t._prev,
            r = t._next;
          (s ? (s._next = r) : e[i] === t && (e[i] = r),
            r ? (r._prev = s) : e[n] === t && (e[n] = s),
            (t._next = t._prev = t.parent = null));
        },
        Te = function (e, t) {
          (e.parent &&
            (!t || e.parent.autoRemoveChildren) &&
            e.parent.remove &&
            e.parent.remove(e),
            (e._act = 0));
        },
        Ee = function (e, t) {
          if (e && (!t || t._end > e._dur || t._start < 0))
            for (var i = e; i; ) ((i._dirty = 1), (i = i.parent));
          return e;
        },
        Ce = function (e, t, i, n) {
          return (
            e._startAt &&
            (s
              ? e._startAt.revert(U)
              : (e.vars.immediateRender && !e.vars.autoRevert) ||
                e._startAt.render(t, !0, n))
          );
        },
        Pe = function e(t) {
          return !t || (t._ts && e(t.parent));
        },
        Me = function (e) {
          return e._repeat
            ? Oe(e._tTime, (e = e.duration() + e._rDelay)) * e
            : 0;
        },
        Oe = function (e, t) {
          var i = Math.floor((e /= t));
          return e && i === e ? i - 1 : i;
        },
        ke = function (e, t) {
          return (
            (e - t._start) * t._ts +
            (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur)
          );
        },
        Ae = function (e) {
          return (e._end = ue(
            e._start + (e._tDur / Math.abs(e._ts || e._rts || v) || 0),
          ));
        },
        Le = function (e, t) {
          var i = e._dp;
          return (
            i &&
              i.smoothChildTiming &&
              e._ts &&
              ((e._start = ue(
                i._time -
                  (e._ts > 0
                    ? t / e._ts
                    : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts),
              )),
              Ae(e),
              i._dirty || Ee(i, e)),
            e
          );
        },
        ze = function (e, t) {
          var i;
          if (
            ((t._time ||
              (!t._dur && t._initted) ||
              (t._start < e._time && (t._dur || !t.add))) &&
              ((i = ke(e.rawTime(), t)),
              (!t._dur || Xe(0, t.totalDuration(), i) - t._tTime > v) &&
                t.render(i, !0)),
            Ee(e, t)._dp && e._initted && e._time >= e._dur && e._ts)
          ) {
            if (e._dur < e.duration())
              for (i = e; i._dp; )
                (i.rawTime() >= 0 && i.totalTime(i._tTime), (i = i._dp));
            e._zTime = -1e-8;
          }
        },
        De = function (e, t, i, n) {
          return (
            t.parent && Te(t),
            (t._start = ue(
              (C(i) ? i : i || e !== o ? He(e, i, t) : e._time) + t._delay,
            )),
            (t._end = ue(
              t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0),
            )),
            Se(e, t, "_first", "_last", e._sort ? "_start" : 0),
            je(t) || (e._recent = t),
            n || ze(e, t),
            e._ts < 0 && Le(e, e._tTime),
            e
          );
        },
        Re = function (e, t) {
          return (
            (N.ScrollTrigger || W("scrollTrigger", t)) &&
            N.ScrollTrigger.create(t, e)
          );
        },
        Ie = function (e, t, i, n, r) {
          return (
            $t(e, t, r),
            e._initted
              ? !i &&
                e._pt &&
                !s &&
                ((e._dur && !1 !== e.vars.lazy) || (!e._dur && e.vars.lazy)) &&
                d !== yt.frame
                ? (J.push(e), (e._lazy = [r, n]), 1)
                : void 0
              : 1
          );
        },
        Fe = function e(t) {
          var i = t.parent;
          return (
            i && i._ts && i._initted && !i._lock && (i.rawTime() < 0 || e(i))
          );
        },
        je = function (e) {
          var t = e.data;
          return "isFromStart" === t || "isStart" === t;
        },
        Be = function (e, t, i, n) {
          var s = e._repeat,
            r = ue(t) || 0,
            o = e._tTime / e._tDur;
          return (
            o && !n && (e._time *= r / e._dur),
            (e._dur = r),
            (e._tDur = s
              ? s < 0
                ? 1e10
                : ue(r * (s + 1) + e._rDelay * s)
              : r),
            o > 0 && !n && Le(e, (e._tTime = e._tDur * o)),
            e.parent && Ae(e),
            i || Ee(e.parent, e),
            e
          );
        },
        $e = function (e) {
          return e instanceof Dt ? Ee(e) : Be(e, e._dur);
        },
        Ne = { _start: 0, endTime: V, totalDuration: V },
        He = function e(t, i, n) {
          var s,
            r,
            o,
            a = t.labels,
            l = t._recent || Ne,
            c = t.duration() >= g ? l.endTime(!1) : t._dur;
          return T(i) && (isNaN(i) || i in a)
            ? ((r = i.charAt(0)),
              (o = "%" === i.substr(-1)),
              (s = i.indexOf("=")),
              "<" === r || ">" === r
                ? (s >= 0 && (i = i.replace(/=/, "")),
                  ("<" === r ? l._start : l.endTime(l._repeat >= 0)) +
                    (parseFloat(i.substr(1)) || 0) *
                      (o ? (s < 0 ? l : n).totalDuration() / 100 : 1))
                : s < 0
                  ? (i in a || (a[i] = c), a[i])
                  : ((r = parseFloat(i.charAt(s - 1) + i.substr(s + 1))),
                    o &&
                      n &&
                      (r = (r / 100) * (z(n) ? n[0] : n).totalDuration()),
                    s > 1 ? e(t, i.substr(0, s - 1), n) + r : c + r))
            : null == i
              ? c
              : +i;
        },
        qe = function (e, t, i) {
          var n,
            s,
            r = C(t[1]),
            o = (r ? 2 : 1) + (e < 2 ? 0 : 1),
            a = t[o];
          if ((r && (a.duration = t[1]), (a.parent = i), e)) {
            for (n = a, s = i; s && !("immediateRender" in n); )
              ((n = s.vars.defaults || {}),
                (s = O(s.vars.inherit) && s.parent));
            ((a.immediateRender = O(n.immediateRender)),
              e < 2 ? (a.runBackwards = 1) : (a.startAt = t[o - 1]));
          }
          return new Xt(t[0], a, t[o + 1]);
        },
        We = function (e, t) {
          return e || 0 === e ? t(e) : t;
        },
        Xe = function (e, t, i) {
          return i < e ? e : i > t ? t : i;
        },
        Ye = function (e, t) {
          return T(e) && (t = $.exec(e)) ? t[1] : "";
        },
        Ve = [].slice,
        Ge = function (e, t) {
          return (
            e &&
            M(e) &&
            "length" in e &&
            ((!t && !e.length) || (e.length - 1 in e && M(e[0]))) &&
            !e.nodeType &&
            e !== a
          );
        },
        Ue = function (e, t, i) {
          return r && !t && r.selector
            ? r.selector(e)
            : !T(e) || i || (!l && wt())
              ? z(e)
                ? (function (e, t, i) {
                    return (
                      void 0 === i && (i = []),
                      e.forEach(function (e) {
                        var n;
                        return (T(e) && !t) || Ge(e, 1)
                          ? (n = i).push.apply(n, Ue(e))
                          : i.push(e);
                      }) || i
                    );
                  })(e, i)
                : Ge(e)
                  ? Ve.call(e, 0)
                  : e
                    ? [e]
                    : []
              : Ve.call((t || c).querySelectorAll(e), 0);
        },
        Ze = function (e) {
          return (
            (e = Ue(e)[0] || X("Invalid scope") || {}),
            function (t) {
              var i = e.current || e.nativeElement || e;
              return Ue(
                t,
                i.querySelectorAll
                  ? i
                  : i === e
                    ? X("Invalid scope") || c.createElement("div")
                    : e,
              );
            }
          );
        },
        Ke = function (e) {
          return e.sort(function () {
            return 0.5 - Math.random();
          });
        },
        Je = function (e) {
          if (E(e)) return e;
          var t = M(e) ? e : { each: e },
            i = Pt(t.ease),
            n = t.from || 0,
            s = parseFloat(t.base) || 0,
            r = {},
            o = n > 0 && n < 1,
            a = isNaN(n) || o,
            l = t.axis,
            c = n,
            u = n;
          return (
            T(n)
              ? (c = u = { center: 0.5, edges: 0.5, end: 1 }[n] || 0)
              : !o && a && ((c = n[0]), (u = n[1])),
            function (e, o, d) {
              var h,
                p,
                f,
                m,
                v,
                b,
                y,
                w,
                S,
                _ = (d || t).length,
                T = r[_];
              if (!T) {
                if (!(S = "auto" === t.grid ? 0 : (t.grid || [1, g])[1])) {
                  for (
                    y = -g;
                    y < (y = d[S++].getBoundingClientRect().left) && S < _;
                  );
                  S--;
                }
                for (
                  T = r[_] = [],
                    h = a ? Math.min(S, _) * c - 0.5 : n % S,
                    p = S === g ? 0 : a ? (_ * u) / S - 0.5 : (n / S) | 0,
                    y = 0,
                    w = g,
                    b = 0;
                  b < _;
                  b++
                )
                  ((f = (b % S) - h),
                    (m = p - ((b / S) | 0)),
                    (T[b] = v =
                      l ? Math.abs("y" === l ? m : f) : x(f * f + m * m)),
                    v > y && (y = v),
                    v < w && (w = v));
                ("random" === n && Ke(T),
                  (T.max = y - w),
                  (T.min = w),
                  (T.v = _ =
                    (parseFloat(t.amount) ||
                      parseFloat(t.each) *
                        (S > _
                          ? _ - 1
                          : l
                            ? "y" === l
                              ? _ / S
                              : S
                            : Math.max(S, _ / S)) ||
                      0) * ("edges" === n ? -1 : 1)),
                  (T.b = _ < 0 ? s - _ : s),
                  (T.u = Ye(t.amount || t.each) || 0),
                  (i = i && _ < 0 ? Et(i) : i));
              }
              return (
                (_ = (T[e] - T.min) / T.max || 0),
                ue(T.b + (i ? i(_) : _) * T.v) + T.u
              );
            }
          );
        },
        Qe = function (e) {
          var t = Math.pow(10, ((e + "").split(".")[1] || "").length);
          return function (i) {
            var n = ue(Math.round(parseFloat(i) / e) * e * t);
            return (n - (n % 1)) / t + (C(i) ? 0 : Ye(i));
          };
        },
        et = function (e, t) {
          var i,
            n,
            s = z(e);
          return (
            !s &&
              M(e) &&
              ((i = s = e.radius || g),
              e.values
                ? ((e = Ue(e.values)), (n = !C(e[0])) && (i *= i))
                : (e = Qe(e.increment))),
            We(
              t,
              s
                ? E(e)
                  ? function (t) {
                      return ((n = e(t)), Math.abs(n - t) <= i ? n : t);
                    }
                  : function (t) {
                      for (
                        var s,
                          r,
                          o = parseFloat(n ? t.x : t),
                          a = parseFloat(n ? t.y : 0),
                          l = g,
                          c = 0,
                          u = e.length;
                        u--;
                      )
                        (s = n
                          ? (s = e[u].x - o) * s + (r = e[u].y - a) * r
                          : Math.abs(e[u] - o)) < l && ((l = s), (c = u));
                      return (
                        (c = !i || l <= i ? e[c] : t),
                        n || c === t || C(t) ? c : c + Ye(t)
                      );
                    }
                : Qe(e),
            )
          );
        },
        tt = function (e, t, i, n) {
          return We(z(e) ? !t : !0 === i ? !!(i = 0) : !n, function () {
            return z(e)
              ? e[~~(Math.random() * e.length)]
              : (i = i || 1e-5) &&
                  (n = i < 1 ? Math.pow(10, (i + "").length - 2) : 1) &&
                  Math.floor(
                    Math.round(
                      (e - i / 2 + Math.random() * (t - e + 0.99 * i)) / i,
                    ) *
                      i *
                      n,
                  ) / n;
          });
        },
        it = function (e, t, i) {
          return We(i, function (i) {
            return e[~~t(i)];
          });
        },
        nt = function (e) {
          for (var t, i, n, s, r = 0, o = ""; ~(t = e.indexOf("random(", r)); )
            ((n = e.indexOf(")", t)),
              (s = "[" === e.charAt(t + 7)),
              (i = e.substr(t + 7, n - t - 7).match(s ? B : D)),
              (o +=
                e.substr(r, t - r) +
                tt(s ? i : +i[0], s ? 0 : +i[1], +i[2] || 1e-5)),
              (r = n + 1));
          return o + e.substr(r, e.length - r);
        },
        st = function (e, t, i, n, s) {
          var r = t - e,
            o = n - i;
          return We(s, function (t) {
            return i + (((t - e) / r) * o || 0);
          });
        },
        rt = function (e, t, i) {
          var n,
            s,
            r,
            o = e.labels,
            a = g;
          for (n in o)
            (s = o[n] - t) < 0 == !!i &&
              s &&
              a > (s = Math.abs(s)) &&
              ((r = n), (a = s));
          return r;
        },
        ot = function (e, t, i) {
          var n,
            s,
            o,
            a = e.vars,
            l = a[t],
            c = r,
            u = e._ctx;
          if (l)
            return (
              (n = a[t + "Params"]),
              (s = a.callbackScope || e),
              i && J.length && pe(),
              u && (r = u),
              (o = n ? l.apply(s, n) : l.call(s)),
              (r = c),
              o
            );
        },
        at = function (e) {
          return (
            Te(e),
            e.scrollTrigger && e.scrollTrigger.kill(!!s),
            e.progress() < 1 && ot(e, "onInterrupt"),
            e
          );
        },
        lt = [],
        ct = function (e) {
          if (k() && e) {
            var t = (e = (!e.name && e.default) || e).name,
              i = E(e),
              n =
                t && !i && e.init
                  ? function () {
                      this._props = [];
                    }
                  : e,
              s = {
                init: V,
                render: ei,
                add: jt,
                kill: ii,
                modifier: ti,
                rawVars: 0,
              },
              r = {
                targetTest: 0,
                get: 0,
                getSetter: Zt,
                aliases: {},
                register: 0,
              };
            if ((wt(), e !== n)) {
              if (ee[t]) return;
              (ve(n, ve(we(e, s), r)),
                be(n.prototype, be(s, we(e, r))),
                (ee[(n.prop = t)] = n),
                e.targetTest && (ne.push(n), (K[t] = 1)),
                (t =
                  ("css" === t
                    ? "CSS"
                    : t.charAt(0).toUpperCase() + t.substr(1)) + "Plugin"));
            }
            (Y(t, n), e.register && e.register(bi, n, ri));
          } else e && lt.push(e);
        },
        ut = 255,
        dt = {
          aqua: [0, ut, ut],
          lime: [0, ut, 0],
          silver: [192, 192, 192],
          black: [0, 0, 0],
          maroon: [128, 0, 0],
          teal: [0, 128, 128],
          blue: [0, 0, ut],
          navy: [0, 0, 128],
          white: [ut, ut, ut],
          olive: [128, 128, 0],
          yellow: [ut, ut, 0],
          orange: [ut, 165, 0],
          gray: [128, 128, 128],
          purple: [128, 0, 128],
          green: [0, 128, 0],
          red: [ut, 0, 0],
          pink: [ut, 192, 203],
          cyan: [0, ut, ut],
          transparent: [ut, ut, ut, 0],
        },
        ht = function (e, t, i) {
          return (
            ((6 * (e += e < 0 ? 1 : e > 1 ? -1 : 0) < 1
              ? t + (i - t) * e * 6
              : e < 0.5
                ? i
                : 3 * e < 2
                  ? t + (i - t) * (2 / 3 - e) * 6
                  : t) *
              ut +
              0.5) |
            0
          );
        },
        pt = function (e, t, i) {
          var n,
            s,
            r,
            o,
            a,
            l,
            c,
            u,
            d,
            h,
            p = e ? (C(e) ? [e >> 16, (e >> 8) & ut, e & ut] : 0) : dt.black;
          if (!p) {
            if (
              ("," === e.substr(-1) && (e = e.substr(0, e.length - 1)), dt[e])
            )
              p = dt[e];
            else if ("#" === e.charAt(0)) {
              if (
                (e.length < 6 &&
                  ((n = e.charAt(1)),
                  (s = e.charAt(2)),
                  (r = e.charAt(3)),
                  (e =
                    "#" +
                    n +
                    n +
                    s +
                    s +
                    r +
                    r +
                    (5 === e.length ? e.charAt(4) + e.charAt(4) : ""))),
                9 === e.length)
              )
                return [
                  (p = parseInt(e.substr(1, 6), 16)) >> 16,
                  (p >> 8) & ut,
                  p & ut,
                  parseInt(e.substr(7), 16) / 255,
                ];
              p = [
                (e = parseInt(e.substr(1), 16)) >> 16,
                (e >> 8) & ut,
                e & ut,
              ];
            } else if ("hsl" === e.substr(0, 3))
              if (((p = h = e.match(D)), t)) {
                if (~e.indexOf("="))
                  return ((p = e.match(R)), i && p.length < 4 && (p[3] = 1), p);
              } else
                ((o = (+p[0] % 360) / 360),
                  (a = +p[1] / 100),
                  (n =
                    2 * (l = +p[2] / 100) -
                    (s = l <= 0.5 ? l * (a + 1) : l + a - l * a)),
                  p.length > 3 && (p[3] *= 1),
                  (p[0] = ht(o + 1 / 3, n, s)),
                  (p[1] = ht(o, n, s)),
                  (p[2] = ht(o - 1 / 3, n, s)));
            else p = e.match(D) || dt.transparent;
            p = p.map(Number);
          }
          return (
            t &&
              !h &&
              ((n = p[0] / ut),
              (s = p[1] / ut),
              (r = p[2] / ut),
              (l = ((c = Math.max(n, s, r)) + (u = Math.min(n, s, r))) / 2),
              c === u
                ? (o = a = 0)
                : ((d = c - u),
                  (a = l > 0.5 ? d / (2 - c - u) : d / (c + u)),
                  (o =
                    c === n
                      ? (s - r) / d + (s < r ? 6 : 0)
                      : c === s
                        ? (r - n) / d + 2
                        : (n - s) / d + 4),
                  (o *= 60)),
              (p[0] = ~~(o + 0.5)),
              (p[1] = ~~(100 * a + 0.5)),
              (p[2] = ~~(100 * l + 0.5))),
            i && p.length < 4 && (p[3] = 1),
            p
          );
        },
        ft = function (e) {
          var t = [],
            i = [],
            n = -1;
          return (
            e.split(gt).forEach(function (e) {
              var s = e.match(I) || [];
              (t.push.apply(t, s), i.push((n += s.length + 1)));
            }),
            (t.c = i),
            t
          );
        },
        mt = function (e, t, i) {
          var n,
            s,
            r,
            o,
            a = "",
            l = (e + a).match(gt),
            c = t ? "hsla(" : "rgba(",
            u = 0;
          if (!l) return e;
          if (
            ((l = l.map(function (e) {
              return (
                (e = pt(e, t, 1)) &&
                c +
                  (t
                    ? e[0] + "," + e[1] + "%," + e[2] + "%," + e[3]
                    : e.join(",")) +
                  ")"
              );
            })),
            i && ((r = ft(e)), (n = i.c).join(a) !== r.c.join(a)))
          )
            for (o = (s = e.replace(gt, "1").split(I)).length - 1; u < o; u++)
              a +=
                s[u] +
                (~n.indexOf(u)
                  ? l.shift() || c + "0,0,0,0)"
                  : (r.length ? r : l.length ? l : i).shift());
          if (!s)
            for (o = (s = e.split(gt)).length - 1; u < o; u++) a += s[u] + l[u];
          return a + s[o];
        },
        gt = (function () {
          var e,
            t =
              "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";
          for (e in dt) t += "|" + e + "\\b";
          return new RegExp(t + ")", "gi");
        })(),
        vt = /hsl[a]?\(/,
        bt = function (e) {
          var t,
            i = e.join(" ");
          if (((gt.lastIndex = 0), gt.test(i)))
            return (
              (t = vt.test(i)),
              (e[1] = mt(e[1], t)),
              (e[0] = mt(e[0], t, ft(e[1]))),
              !0
            );
        },
        yt = (function () {
          var e,
            t,
            i,
            n,
            s,
            r,
            o = Date.now,
            d = 500,
            h = 33,
            f = o(),
            m = f,
            g = 1e3 / 240,
            v = g,
            b = [],
            y = function i(a) {
              var l,
                c,
                u,
                p,
                y = o() - m,
                w = !0 === a;
              if (
                (y > d && (f += y - h),
                ((l = (u = (m += y) - f) - v) > 0 || w) &&
                  ((p = ++n.frame),
                  (s = u - 1e3 * n.time),
                  (n.time = u /= 1e3),
                  (v += l + (l >= g ? 4 : g - l)),
                  (c = 1)),
                w || (e = t(i)),
                c)
              )
                for (r = 0; r < b.length; r++) b[r](u, s, p, a);
            };
          return (
            (n = {
              time: 0,
              frame: 0,
              tick: function () {
                y(!0);
              },
              deltaRatio: function (e) {
                return s / (1e3 / (e || 60));
              },
              wake: function () {
                u &&
                  (!l &&
                    k() &&
                    ((a = l = window),
                    (c = a.document || {}),
                    (N.gsap = bi),
                    (a.gsapVersions || (a.gsapVersions = [])).push(bi.version),
                    q(H || a.GreenSockGlobals || (!a.gsap && a) || {}),
                    (i = a.requestAnimationFrame),
                    lt.forEach(ct)),
                  e && n.sleep(),
                  (t =
                    i ||
                    function (e) {
                      return setTimeout(e, (v - 1e3 * n.time + 1) | 0);
                    }),
                  (p = 1),
                  y(2));
              },
              sleep: function () {
                ((i ? a.cancelAnimationFrame : clearTimeout)(e),
                  (p = 0),
                  (t = V));
              },
              lagSmoothing: function (e, t) {
                ((d = e || 1 / 0), (h = Math.min(t || 33, d)));
              },
              fps: function (e) {
                ((g = 1e3 / (e || 240)), (v = 1e3 * n.time + g));
              },
              add: function (e, t, i) {
                var s = t
                  ? function (t, i, r, o) {
                      (e(t, i, r, o), n.remove(s));
                    }
                  : e;
                return (n.remove(e), b[i ? "unshift" : "push"](s), wt(), s);
              },
              remove: function (e, t) {
                ~(t = b.indexOf(e)) && b.splice(t, 1) && r >= t && r--;
              },
              _listeners: b,
            }),
            n
          );
        })(),
        wt = function () {
          return !p && yt.wake();
        },
        xt = {},
        St = /^[\d.\-M][\d.\-,\s]/,
        _t = /["']/g,
        Tt = function (e) {
          for (
            var t,
              i,
              n,
              s = {},
              r = e.substr(1, e.length - 3).split(":"),
              o = r[0],
              a = 1,
              l = r.length;
            a < l;
            a++
          )
            ((i = r[a]),
              (t = a !== l - 1 ? i.lastIndexOf(",") : i.length),
              (n = i.substr(0, t)),
              (s[o] = isNaN(n) ? n.replace(_t, "").trim() : +n),
              (o = i.substr(t + 1).trim()));
          return s;
        },
        Et = function (e) {
          return function (t) {
            return 1 - e(1 - t);
          };
        },
        Ct = function e(t, i) {
          for (var n, s = t._first; s; )
            (s instanceof Dt
              ? e(s, i)
              : !s.vars.yoyoEase ||
                (s._yoyo && s._repeat) ||
                s._yoyo === i ||
                (s.timeline
                  ? e(s.timeline, i)
                  : ((n = s._ease),
                    (s._ease = s._yEase),
                    (s._yEase = n),
                    (s._yoyo = i))),
              (s = s._next));
        },
        Pt = function (e, t) {
          return (
            (e &&
              (E(e)
                ? e
                : xt[e] ||
                  (function (e) {
                    var t,
                      i,
                      n,
                      s,
                      r = (e + "").split("("),
                      o = xt[r[0]];
                    return o && r.length > 1 && o.config
                      ? o.config.apply(
                          null,
                          ~e.indexOf("{")
                            ? [Tt(r[1])]
                            : ((t = e),
                              (i = t.indexOf("(") + 1),
                              (n = t.indexOf(")")),
                              (s = t.indexOf("(", i)),
                              t.substring(
                                i,
                                ~s && s < n ? t.indexOf(")", n + 1) : n,
                              ))
                                .split(",")
                                .map(me),
                        )
                      : xt._CE && St.test(e)
                        ? xt._CE("", e)
                        : o;
                  })(e))) ||
            t
          );
        },
        Mt = function (e, t, i, n) {
          (void 0 === i &&
            (i = function (e) {
              return 1 - t(1 - e);
            }),
            void 0 === n &&
              (n = function (e) {
                return e < 0.5 ? t(2 * e) / 2 : 1 - t(2 * (1 - e)) / 2;
              }));
          var s,
            r = { easeIn: t, easeOut: i, easeInOut: n };
          return (
            le(e, function (e) {
              for (var t in ((xt[e] = N[e] = r),
              (xt[(s = e.toLowerCase())] = i),
              r))
                xt[
                  s +
                    ("easeIn" === t
                      ? ".in"
                      : "easeOut" === t
                        ? ".out"
                        : ".inOut")
                ] = xt[e + "." + t] = r[t];
            }),
            r
          );
        },
        Ot = function (e) {
          return function (t) {
            return t < 0.5
              ? (1 - e(1 - 2 * t)) / 2
              : 0.5 + e(2 * (t - 0.5)) / 2;
          };
        },
        kt = function e(t, i, n) {
          var s = i >= 1 ? i : 1,
            r = (n || (t ? 0.3 : 0.45)) / (i < 1 ? i : 1),
            o = (r / b) * (Math.asin(1 / s) || 0),
            a = function (e) {
              return 1 === e
                ? 1
                : s * Math.pow(2, -10 * e) * _((e - o) * r) + 1;
            },
            l =
              "out" === t
                ? a
                : "in" === t
                  ? function (e) {
                      return 1 - a(1 - e);
                    }
                  : Ot(a);
          return (
            (r = b / r),
            (l.config = function (i, n) {
              return e(t, i, n);
            }),
            l
          );
        },
        At = function e(t, i) {
          void 0 === i && (i = 1.70158);
          var n = function (e) {
              return e ? --e * e * ((i + 1) * e + i) + 1 : 0;
            },
            s =
              "out" === t
                ? n
                : "in" === t
                  ? function (e) {
                      return 1 - n(1 - e);
                    }
                  : Ot(n);
          return (
            (s.config = function (i) {
              return e(t, i);
            }),
            s
          );
        };
      (le("Linear,Quad,Cubic,Quart,Quint,Strong", function (e, t) {
        var i = t < 5 ? t + 1 : t;
        Mt(
          e + ",Power" + (i - 1),
          t
            ? function (e) {
                return Math.pow(e, i);
              }
            : function (e) {
                return e;
              },
          function (e) {
            return 1 - Math.pow(1 - e, i);
          },
          function (e) {
            return e < 0.5
              ? Math.pow(2 * e, i) / 2
              : 1 - Math.pow(2 * (1 - e), i) / 2;
          },
        );
      }),
        (xt.Linear.easeNone = xt.none = xt.Linear.easeIn),
        Mt("Elastic", kt("in"), kt("out"), kt()),
        (function (e, t) {
          var i = function (i) {
            return i < 0.36363636363636365
              ? e * i * i
              : i < 0.7272727272727273
                ? e * Math.pow(i - 1.5 / t, 2) + 0.75
                : i < 0.9090909090909092
                  ? e * (i -= 2.25 / t) * i + 0.9375
                  : e * Math.pow(i - 2.625 / t, 2) + 0.984375;
          };
          Mt(
            "Bounce",
            function (e) {
              return 1 - i(1 - e);
            },
            i,
          );
        })(7.5625, 2.75),
        Mt("Expo", function (e) {
          return e ? Math.pow(2, 10 * (e - 1)) : 0;
        }),
        Mt("Circ", function (e) {
          return -(x(1 - e * e) - 1);
        }),
        Mt("Sine", function (e) {
          return 1 === e ? 1 : 1 - S(e * y);
        }),
        Mt("Back", At("in"), At("out"), At()),
        (xt.SteppedEase =
          xt.steps =
          N.SteppedEase =
            {
              config: function (e, t) {
                void 0 === e && (e = 1);
                var i = 1 / e,
                  n = e + (t ? 0 : 1),
                  s = t ? 1 : 0;
                return function (e) {
                  return (((n * Xe(0, 0.99999999, e)) | 0) + s) * i;
                };
              },
            }),
        (m.ease = xt["quad.out"]),
        le(
          "onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",
          function (e) {
            return (se += e + "," + e + "Params,");
          },
        ));
      var Lt = function (e, t) {
          ((this.id = w++),
            (e._gsap = this),
            (this.target = e),
            (this.harness = t),
            (this.get = t ? t.get : ae),
            (this.set = t ? t.getSetter : Zt));
        },
        zt = (function () {
          function e(e) {
            ((this.vars = e),
              (this._delay = +e.delay || 0),
              (this._repeat = e.repeat === 1 / 0 ? -2 : e.repeat || 0) &&
                ((this._rDelay = e.repeatDelay || 0),
                (this._yoyo = !!e.yoyo || !!e.yoyoEase)),
              (this._ts = 1),
              Be(this, +e.duration, 1, 1),
              (this.data = e.data),
              r && ((this._ctx = r), r.data.push(this)),
              p || yt.wake());
          }
          var t = e.prototype;
          return (
            (t.delay = function (e) {
              return e || 0 === e
                ? (this.parent &&
                    this.parent.smoothChildTiming &&
                    this.startTime(this._start + e - this._delay),
                  (this._delay = e),
                  this)
                : this._delay;
            }),
            (t.duration = function (e) {
              return arguments.length
                ? this.totalDuration(
                    this._repeat > 0
                      ? e + (e + this._rDelay) * this._repeat
                      : e,
                  )
                : this.totalDuration() && this._dur;
            }),
            (t.totalDuration = function (e) {
              return arguments.length
                ? ((this._dirty = 0),
                  Be(
                    this,
                    this._repeat < 0
                      ? e
                      : (e - this._repeat * this._rDelay) / (this._repeat + 1),
                  ))
                : this._tDur;
            }),
            (t.totalTime = function (e, t) {
              if ((wt(), !arguments.length)) return this._tTime;
              var i = this._dp;
              if (i && i.smoothChildTiming && this._ts) {
                for (
                  Le(this, e), !i._dp || i.parent || ze(i, this);
                  i && i.parent;
                )
                  (i.parent._time !==
                    i._start +
                      (i._ts >= 0
                        ? i._tTime / i._ts
                        : (i.totalDuration() - i._tTime) / -i._ts) &&
                    i.totalTime(i._tTime, !0),
                    (i = i.parent));
                !this.parent &&
                  this._dp.autoRemoveChildren &&
                  ((this._ts > 0 && e < this._tDur) ||
                    (this._ts < 0 && e > 0) ||
                    (!this._tDur && !e)) &&
                  De(this._dp, this, this._start - this._delay);
              }
              return (
                (this._tTime !== e ||
                  (!this._dur && !t) ||
                  (this._initted && Math.abs(this._zTime) === v) ||
                  (!e && !this._initted && (this.add || this._ptLookup))) &&
                  (this._ts || (this._pTime = e), fe(this, e, t)),
                this
              );
            }),
            (t.time = function (e, t) {
              return arguments.length
                ? this.totalTime(
                    Math.min(this.totalDuration(), e + Me(this)) %
                      (this._dur + this._rDelay) || (e ? this._dur : 0),
                    t,
                  )
                : this._time;
            }),
            (t.totalProgress = function (e, t) {
              return arguments.length
                ? this.totalTime(this.totalDuration() * e, t)
                : this.totalDuration()
                  ? Math.min(1, this._tTime / this._tDur)
                  : this.ratio;
            }),
            (t.progress = function (e, t) {
              return arguments.length
                ? this.totalTime(
                    this.duration() *
                      (!this._yoyo || 1 & this.iteration() ? e : 1 - e) +
                      Me(this),
                    t,
                  )
                : this.duration()
                  ? Math.min(1, this._time / this._dur)
                  : this.ratio;
            }),
            (t.iteration = function (e, t) {
              var i = this.duration() + this._rDelay;
              return arguments.length
                ? this.totalTime(this._time + (e - 1) * i, t)
                : this._repeat
                  ? Oe(this._tTime, i) + 1
                  : 1;
            }),
            (t.timeScale = function (e) {
              if (!arguments.length) return -1e-8 === this._rts ? 0 : this._rts;
              if (this._rts === e) return this;
              var t =
                this.parent && this._ts
                  ? ke(this.parent._time, this)
                  : this._tTime;
              return (
                (this._rts = +e || 0),
                (this._ts = this._ps || -1e-8 === e ? 0 : this._rts),
                this.totalTime(Xe(-Math.abs(this._delay), this._tDur, t), !0),
                Ae(this),
                (function (e) {
                  for (var t = e.parent; t && t.parent; )
                    ((t._dirty = 1), t.totalDuration(), (t = t.parent));
                  return e;
                })(this)
              );
            }),
            (t.paused = function (e) {
              return arguments.length
                ? (this._ps !== e &&
                    ((this._ps = e),
                    e
                      ? ((this._pTime =
                          this._tTime ||
                          Math.max(-this._delay, this.rawTime())),
                        (this._ts = this._act = 0))
                      : (wt(),
                        (this._ts = this._rts),
                        this.totalTime(
                          this.parent && !this.parent.smoothChildTiming
                            ? this.rawTime()
                            : this._tTime || this._pTime,
                          1 === this.progress() &&
                            Math.abs(this._zTime) !== v &&
                            (this._tTime -= v),
                        ))),
                  this)
                : this._ps;
            }),
            (t.startTime = function (e) {
              if (arguments.length) {
                this._start = e;
                var t = this.parent || this._dp;
                return (
                  t &&
                    (t._sort || !this.parent) &&
                    De(t, this, e - this._delay),
                  this
                );
              }
              return this._start;
            }),
            (t.endTime = function (e) {
              return (
                this._start +
                (O(e) ? this.totalDuration() : this.duration()) /
                  Math.abs(this._ts || 1)
              );
            }),
            (t.rawTime = function (e) {
              var t = this.parent || this._dp;
              return t
                ? e &&
                  (!this._ts ||
                    (this._repeat && this._time && this.totalProgress() < 1))
                  ? this._tTime % (this._dur + this._rDelay)
                  : this._ts
                    ? ke(t.rawTime(e), this)
                    : this._tTime
                : this._tTime;
            }),
            (t.revert = function (e) {
              void 0 === e && (e = Z);
              var t = s;
              return (
                (s = e),
                (this._initted || this._startAt) &&
                  (this.timeline && this.timeline.revert(e),
                  this.totalTime(-0.01, e.suppressEvents)),
                "nested" !== this.data && !1 !== e.kill && this.kill(),
                (s = t),
                this
              );
            }),
            (t.globalTime = function (e) {
              for (var t = this, i = arguments.length ? e : t.rawTime(); t; )
                ((i = t._start + i / (t._ts || 1)), (t = t._dp));
              return !this.parent && this._sat
                ? this._sat.vars.immediateRender
                  ? -1 / 0
                  : this._sat.globalTime(e)
                : i;
            }),
            (t.repeat = function (e) {
              return arguments.length
                ? ((this._repeat = e === 1 / 0 ? -2 : e), $e(this))
                : -2 === this._repeat
                  ? 1 / 0
                  : this._repeat;
            }),
            (t.repeatDelay = function (e) {
              if (arguments.length) {
                var t = this._time;
                return ((this._rDelay = e), $e(this), t ? this.time(t) : this);
              }
              return this._rDelay;
            }),
            (t.yoyo = function (e) {
              return arguments.length ? ((this._yoyo = e), this) : this._yoyo;
            }),
            (t.seek = function (e, t) {
              return this.totalTime(He(this, e), O(t));
            }),
            (t.restart = function (e, t) {
              return this.play().totalTime(e ? -this._delay : 0, O(t));
            }),
            (t.play = function (e, t) {
              return (
                null != e && this.seek(e, t),
                this.reversed(!1).paused(!1)
              );
            }),
            (t.reverse = function (e, t) {
              return (
                null != e && this.seek(e || this.totalDuration(), t),
                this.reversed(!0).paused(!1)
              );
            }),
            (t.pause = function (e, t) {
              return (null != e && this.seek(e, t), this.paused(!0));
            }),
            (t.resume = function () {
              return this.paused(!1);
            }),
            (t.reversed = function (e) {
              return arguments.length
                ? (!!e !== this.reversed() &&
                    this.timeScale(-this._rts || (e ? -1e-8 : 0)),
                  this)
                : this._rts < 0;
            }),
            (t.invalidate = function () {
              return (
                (this._initted = this._act = 0),
                (this._zTime = -1e-8),
                this
              );
            }),
            (t.isActive = function () {
              var e,
                t = this.parent || this._dp,
                i = this._start;
              return !(
                t &&
                !(
                  this._ts &&
                  this._initted &&
                  t.isActive() &&
                  (e = t.rawTime(!0)) >= i &&
                  e < this.endTime(!0) - v
                )
              );
            }),
            (t.eventCallback = function (e, t, i) {
              var n = this.vars;
              return arguments.length > 1
                ? (t
                    ? ((n[e] = t),
                      i && (n[e + "Params"] = i),
                      "onUpdate" === e && (this._onUpdate = t))
                    : delete n[e],
                  this)
                : n[e];
            }),
            (t.then = function (e) {
              var t = this;
              return new Promise(function (i) {
                var n = E(e) ? e : ge,
                  s = function () {
                    var e = t.then;
                    ((t.then = null),
                      E(n) && (n = n(t)) && (n.then || n === t) && (t.then = e),
                      i(n),
                      (t.then = e));
                  };
                (t._initted && 1 === t.totalProgress() && t._ts >= 0) ||
                (!t._tTime && t._ts < 0)
                  ? s()
                  : (t._prom = s);
              });
            }),
            (t.kill = function () {
              at(this);
            }),
            e
          );
        })();
      ve(zt.prototype, {
        _time: 0,
        _start: 0,
        _end: 0,
        _tTime: 0,
        _tDur: 0,
        _dirty: 0,
        _repeat: 0,
        _yoyo: !1,
        parent: null,
        _initted: !1,
        _rDelay: 0,
        _ts: 1,
        _dp: 0,
        ratio: 0,
        _zTime: -1e-8,
        _prom: 0,
        _ps: !1,
        _rts: 1,
      });
      var Dt = (function (i) {
        function n(t, n) {
          var s;
          return (
            void 0 === t && (t = {}),
            ((s = i.call(this, t) || this).labels = {}),
            (s.smoothChildTiming = !!t.smoothChildTiming),
            (s.autoRemoveChildren = !!t.autoRemoveChildren),
            (s._sort = O(t.sortChildren)),
            o && De(t.parent || o, e(s), n),
            t.reversed && s.reverse(),
            t.paused && s.paused(!0),
            t.scrollTrigger && Re(e(s), t.scrollTrigger),
            s
          );
        }
        t(n, i);
        var r = n.prototype;
        return (
          (r.to = function (e, t, i) {
            return (qe(0, arguments, this), this);
          }),
          (r.from = function (e, t, i) {
            return (qe(1, arguments, this), this);
          }),
          (r.fromTo = function (e, t, i, n) {
            return (qe(2, arguments, this), this);
          }),
          (r.set = function (e, t, i) {
            return (
              (t.duration = 0),
              (t.parent = this),
              xe(t).repeatDelay || (t.repeat = 0),
              (t.immediateRender = !!t.immediateRender),
              new Xt(e, t, He(this, i), 1),
              this
            );
          }),
          (r.call = function (e, t, i) {
            return De(this, Xt.delayedCall(0, e, t), i);
          }),
          (r.staggerTo = function (e, t, i, n, s, r, o) {
            return (
              (i.duration = t),
              (i.stagger = i.stagger || n),
              (i.onComplete = r),
              (i.onCompleteParams = o),
              (i.parent = this),
              new Xt(e, i, He(this, s)),
              this
            );
          }),
          (r.staggerFrom = function (e, t, i, n, s, r, o) {
            return (
              (i.runBackwards = 1),
              (xe(i).immediateRender = O(i.immediateRender)),
              this.staggerTo(e, t, i, n, s, r, o)
            );
          }),
          (r.staggerFromTo = function (e, t, i, n, s, r, o, a) {
            return (
              (n.startAt = i),
              (xe(n).immediateRender = O(n.immediateRender)),
              this.staggerTo(e, t, n, s, r, o, a)
            );
          }),
          (r.render = function (e, t, i) {
            var n,
              r,
              a,
              l,
              c,
              u,
              d,
              h,
              p,
              f,
              m,
              g,
              b = this._time,
              y = this._dirty ? this.totalDuration() : this._tDur,
              w = this._dur,
              x = e <= 0 ? 0 : ue(e),
              S = this._zTime < 0 != e < 0 && (this._initted || !w);
            if (
              (this !== o && x > y && e >= 0 && (x = y),
              x !== this._tTime || i || S)
            ) {
              if (
                (b !== this._time &&
                  w &&
                  ((x += this._time - b), (e += this._time - b)),
                (n = x),
                (p = this._start),
                (u = !(h = this._ts)),
                S && (w || (b = this._zTime), (e || !t) && (this._zTime = e)),
                this._repeat)
              ) {
                if (
                  ((m = this._yoyo),
                  (c = w + this._rDelay),
                  this._repeat < -1 && e < 0)
                )
                  return this.totalTime(100 * c + e, t, i);
                if (
                  ((n = ue(x % c)),
                  x === y
                    ? ((l = this._repeat), (n = w))
                    : ((l = ~~(x / c)) && l === x / c && ((n = w), l--),
                      n > w && (n = w)),
                  (f = Oe(this._tTime, c)),
                  !b &&
                    this._tTime &&
                    f !== l &&
                    this._tTime - f * c - this._dur <= 0 &&
                    (f = l),
                  m && 1 & l && ((n = w - n), (g = 1)),
                  l !== f && !this._lock)
                ) {
                  var _ = m && 1 & f,
                    T = _ === (m && 1 & l);
                  if (
                    (l < f && (_ = !_),
                    (b = _ ? 0 : x % w ? w : x),
                    (this._lock = 1),
                    (this.render(b || (g ? 0 : ue(l * c)), t, !w)._lock = 0),
                    (this._tTime = x),
                    !t && this.parent && ot(this, "onRepeat"),
                    this.vars.repeatRefresh &&
                      !g &&
                      (this.invalidate()._lock = 1),
                    (b && b !== this._time) ||
                      u !== !this._ts ||
                      (this.vars.onRepeat && !this.parent && !this._act))
                  )
                    return this;
                  if (
                    ((w = this._dur),
                    (y = this._tDur),
                    T &&
                      ((this._lock = 2),
                      (b = _ ? w : -1e-4),
                      this.render(b, !0),
                      this.vars.repeatRefresh && !g && this.invalidate()),
                    (this._lock = 0),
                    !this._ts && !u)
                  )
                    return this;
                  Ct(this, g);
                }
              }
              if (
                (this._hasPause &&
                  !this._forcing &&
                  this._lock < 2 &&
                  ((d = (function (e, t, i) {
                    var n;
                    if (i > t)
                      for (n = e._first; n && n._start <= i; ) {
                        if ("isPause" === n.data && n._start > t) return n;
                        n = n._next;
                      }
                    else
                      for (n = e._last; n && n._start >= i; ) {
                        if ("isPause" === n.data && n._start < t) return n;
                        n = n._prev;
                      }
                  })(this, ue(b), ue(n))),
                  d && (x -= n - (n = d._start))),
                (this._tTime = x),
                (this._time = n),
                (this._act = !h),
                this._initted ||
                  ((this._onUpdate = this.vars.onUpdate),
                  (this._initted = 1),
                  (this._zTime = e),
                  (b = 0)),
                !b && n && !t && !l && (ot(this, "onStart"), this._tTime !== x))
              )
                return this;
              if (n >= b && e >= 0)
                for (r = this._first; r; ) {
                  if (
                    ((a = r._next),
                    (r._act || n >= r._start) && r._ts && d !== r)
                  ) {
                    if (r.parent !== this) return this.render(e, t, i);
                    if (
                      (r.render(
                        r._ts > 0
                          ? (n - r._start) * r._ts
                          : (r._dirty ? r.totalDuration() : r._tDur) +
                              (n - r._start) * r._ts,
                        t,
                        i,
                      ),
                      n !== this._time || (!this._ts && !u))
                    ) {
                      ((d = 0), a && (x += this._zTime = -1e-8));
                      break;
                    }
                  }
                  r = a;
                }
              else {
                r = this._last;
                for (var E = e < 0 ? e : n; r; ) {
                  if (
                    ((a = r._prev), (r._act || E <= r._end) && r._ts && d !== r)
                  ) {
                    if (r.parent !== this) return this.render(e, t, i);
                    if (
                      (r.render(
                        r._ts > 0
                          ? (E - r._start) * r._ts
                          : (r._dirty ? r.totalDuration() : r._tDur) +
                              (E - r._start) * r._ts,
                        t,
                        i || (s && (r._initted || r._startAt)),
                      ),
                      n !== this._time || (!this._ts && !u))
                    ) {
                      ((d = 0), a && (x += this._zTime = E ? -1e-8 : v));
                      break;
                    }
                  }
                  r = a;
                }
              }
              if (
                d &&
                !t &&
                (this.pause(),
                (d.render(n >= b ? 0 : -1e-8)._zTime = n >= b ? 1 : -1),
                this._ts)
              )
                return ((this._start = p), Ae(this), this.render(e, t, i));
              (this._onUpdate && !t && ot(this, "onUpdate", !0),
                ((x === y && this._tTime >= this.totalDuration()) ||
                  (!x && b)) &&
                  ((p !== this._start && Math.abs(h) === Math.abs(this._ts)) ||
                    this._lock ||
                    ((e || !w) &&
                      ((x === y && this._ts > 0) || (!x && this._ts < 0)) &&
                      Te(this, 1),
                    t ||
                      (e < 0 && !b) ||
                      (!x && !b && y) ||
                      (ot(
                        this,
                        x === y && e >= 0 ? "onComplete" : "onReverseComplete",
                        !0,
                      ),
                      this._prom &&
                        !(x < y && this.timeScale() > 0) &&
                        this._prom()))));
            }
            return this;
          }),
          (r.add = function (e, t) {
            var i = this;
            if ((C(t) || (t = He(this, t, e)), !(e instanceof zt))) {
              if (z(e))
                return (
                  e.forEach(function (e) {
                    return i.add(e, t);
                  }),
                  this
                );
              if (T(e)) return this.addLabel(e, t);
              if (!E(e)) return this;
              e = Xt.delayedCall(0, e);
            }
            return this !== e ? De(this, e, t) : this;
          }),
          (r.getChildren = function (e, t, i, n) {
            (void 0 === e && (e = !0),
              void 0 === t && (t = !0),
              void 0 === i && (i = !0),
              void 0 === n && (n = -g));
            for (var s = [], r = this._first; r; )
              (r._start >= n &&
                (r instanceof Xt
                  ? t && s.push(r)
                  : (i && s.push(r),
                    e && s.push.apply(s, r.getChildren(!0, t, i)))),
                (r = r._next));
            return s;
          }),
          (r.getById = function (e) {
            for (var t = this.getChildren(1, 1, 1), i = t.length; i--; )
              if (t[i].vars.id === e) return t[i];
          }),
          (r.remove = function (e) {
            return T(e)
              ? this.removeLabel(e)
              : E(e)
                ? this.killTweensOf(e)
                : (_e(this, e),
                  e === this._recent && (this._recent = this._last),
                  Ee(this));
          }),
          (r.totalTime = function (e, t) {
            return arguments.length
              ? ((this._forcing = 1),
                !this._dp &&
                  this._ts &&
                  (this._start = ue(
                    yt.time -
                      (this._ts > 0
                        ? e / this._ts
                        : (this.totalDuration() - e) / -this._ts),
                  )),
                i.prototype.totalTime.call(this, e, t),
                (this._forcing = 0),
                this)
              : this._tTime;
          }),
          (r.addLabel = function (e, t) {
            return ((this.labels[e] = He(this, t)), this);
          }),
          (r.removeLabel = function (e) {
            return (delete this.labels[e], this);
          }),
          (r.addPause = function (e, t, i) {
            var n = Xt.delayedCall(0, t || V, i);
            return (
              (n.data = "isPause"),
              (this._hasPause = 1),
              De(this, n, He(this, e))
            );
          }),
          (r.removePause = function (e) {
            var t = this._first;
            for (e = He(this, e); t; )
              (t._start === e && "isPause" === t.data && Te(t), (t = t._next));
          }),
          (r.killTweensOf = function (e, t, i) {
            for (var n = this.getTweensOf(e, i), s = n.length; s--; )
              Rt !== n[s] && n[s].kill(e, t);
            return this;
          }),
          (r.getTweensOf = function (e, t) {
            for (var i, n = [], s = Ue(e), r = this._first, o = C(t); r; )
              (r instanceof Xt
                ? he(r._targets, s) &&
                  (o
                    ? (!Rt || (r._initted && r._ts)) &&
                      r.globalTime(0) <= t &&
                      r.globalTime(r.totalDuration()) > t
                    : !t || r.isActive()) &&
                  n.push(r)
                : (i = r.getTweensOf(s, t)).length && n.push.apply(n, i),
                (r = r._next));
            return n;
          }),
          (r.tweenTo = function (e, t) {
            t = t || {};
            var i,
              n = this,
              s = He(n, e),
              r = t,
              o = r.startAt,
              a = r.onStart,
              l = r.onStartParams,
              c = r.immediateRender,
              u = Xt.to(
                n,
                ve(
                  {
                    ease: t.ease || "none",
                    lazy: !1,
                    immediateRender: !1,
                    time: s,
                    overwrite: "auto",
                    duration:
                      t.duration ||
                      Math.abs(
                        (s - (o && "time" in o ? o.time : n._time)) /
                          n.timeScale(),
                      ) ||
                      v,
                    onStart: function () {
                      if ((n.pause(), !i)) {
                        var e =
                          t.duration ||
                          Math.abs(
                            (s - (o && "time" in o ? o.time : n._time)) /
                              n.timeScale(),
                          );
                        (u._dur !== e && Be(u, e, 0, 1).render(u._time, !0, !0),
                          (i = 1));
                      }
                      a && a.apply(u, l || []);
                    },
                  },
                  t,
                ),
              );
            return c ? u.render(0) : u;
          }),
          (r.tweenFromTo = function (e, t, i) {
            return this.tweenTo(t, ve({ startAt: { time: He(this, e) } }, i));
          }),
          (r.recent = function () {
            return this._recent;
          }),
          (r.nextLabel = function (e) {
            return (void 0 === e && (e = this._time), rt(this, He(this, e)));
          }),
          (r.previousLabel = function (e) {
            return (void 0 === e && (e = this._time), rt(this, He(this, e), 1));
          }),
          (r.currentLabel = function (e) {
            return arguments.length
              ? this.seek(e, !0)
              : this.previousLabel(this._time + v);
          }),
          (r.shiftChildren = function (e, t, i) {
            void 0 === i && (i = 0);
            for (var n, s = this._first, r = this.labels; s; )
              (s._start >= i && ((s._start += e), (s._end += e)),
                (s = s._next));
            if (t) for (n in r) r[n] >= i && (r[n] += e);
            return Ee(this);
          }),
          (r.invalidate = function (e) {
            var t = this._first;
            for (this._lock = 0; t; ) (t.invalidate(e), (t = t._next));
            return i.prototype.invalidate.call(this, e);
          }),
          (r.clear = function (e) {
            void 0 === e && (e = !0);
            for (var t, i = this._first; i; )
              ((t = i._next), this.remove(i), (i = t));
            return (
              this._dp && (this._time = this._tTime = this._pTime = 0),
              e && (this.labels = {}),
              Ee(this)
            );
          }),
          (r.totalDuration = function (e) {
            var t,
              i,
              n,
              s = 0,
              r = this,
              a = r._last,
              l = g;
            if (arguments.length)
              return r.timeScale(
                (r._repeat < 0 ? r.duration() : r.totalDuration()) /
                  (r.reversed() ? -e : e),
              );
            if (r._dirty) {
              for (n = r.parent; a; )
                ((t = a._prev),
                  a._dirty && a.totalDuration(),
                  (i = a._start) > l && r._sort && a._ts && !r._lock
                    ? ((r._lock = 1), (De(r, a, i - a._delay, 1)._lock = 0))
                    : (l = i),
                  i < 0 &&
                    a._ts &&
                    ((s -= i),
                    ((!n && !r._dp) || (n && n.smoothChildTiming)) &&
                      ((r._start += i / r._ts),
                      (r._time -= i),
                      (r._tTime -= i)),
                    r.shiftChildren(-i, !1, -Infinity),
                    (l = 0)),
                  a._end > s && a._ts && (s = a._end),
                  (a = t));
              (Be(r, r === o && r._time > s ? r._time : s, 1, 1),
                (r._dirty = 0));
            }
            return r._tDur;
          }),
          (n.updateRoot = function (e) {
            if ((o._ts && (fe(o, ke(e, o)), (d = yt.frame)), yt.frame >= ie)) {
              ie += f.autoSleep || 120;
              var t = o._first;
              if ((!t || !t._ts) && f.autoSleep && yt._listeners.length < 2) {
                for (; t && !t._ts; ) t = t._next;
                t || yt.sleep();
              }
            }
          }),
          n
        );
      })(zt);
      ve(Dt.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
      var Rt,
        It,
        Ft = function (e, t, i, n, s, r, o) {
          var a,
            l,
            c,
            u,
            d,
            h,
            p,
            f,
            m = new ri(this._pt, e, t, 0, 1, Qt, null, s),
            g = 0,
            v = 0;
          for (
            m.b = i,
              m.e = n,
              i += "",
              (p = ~(n += "").indexOf("random(")) && (n = nt(n)),
              r && (r((f = [i, n]), e, t), (i = f[0]), (n = f[1])),
              l = i.match(F) || [];
            (a = F.exec(n));
          )
            ((u = a[0]),
              (d = n.substring(g, a.index)),
              c ? (c = (c + 1) % 5) : "rgba(" === d.substr(-5) && (c = 1),
              u !== l[v++] &&
                ((h = parseFloat(l[v - 1]) || 0),
                (m._pt = {
                  _next: m._pt,
                  p: d || 1 === v ? d : ",",
                  s: h,
                  c: "=" === u.charAt(1) ? de(h, u) - h : parseFloat(u) - h,
                  m: c && c < 4 ? Math.round : 0,
                }),
                (g = F.lastIndex)));
          return (
            (m.c = g < n.length ? n.substring(g, n.length) : ""),
            (m.fp = o),
            (j.test(n) || p) && (m.e = 0),
            (this._pt = m),
            m
          );
        },
        jt = function (e, t, i, n, s, r, o, a, l, c) {
          E(n) && (n = n(s || 0, e, r));
          var u,
            d = e[t],
            h =
              "get" !== i
                ? i
                : E(d)
                  ? l
                    ? e[
                        t.indexOf("set") || !E(e["get" + t.substr(3)])
                          ? t
                          : "get" + t.substr(3)
                      ](l)
                    : e[t]()
                  : d,
            p = E(d) ? (l ? Gt : Vt) : Yt;
          if (
            (T(n) &&
              (~n.indexOf("random(") && (n = nt(n)),
              "=" === n.charAt(1) &&
                ((u = de(h, n) + (Ye(h) || 0)) || 0 === u) &&
                (n = u)),
            !c || h !== n || It)
          )
            return isNaN(h * n) || "" === n
              ? (!d && !(t in e) && W(t, n),
                Ft.call(this, e, t, h, n, p, a || f.stringFilter, l))
              : ((u = new ri(
                  this._pt,
                  e,
                  t,
                  +h || 0,
                  n - (h || 0),
                  "boolean" == typeof d ? Jt : Kt,
                  0,
                  p,
                )),
                l && (u.fp = l),
                o && u.modifier(o, this, e),
                (this._pt = u));
        },
        Bt = function (e, t, i, n, s, r) {
          var o, a, l, c;
          if (
            ee[e] &&
            !1 !==
              (o = new ee[e]()).init(
                s,
                o.rawVars
                  ? t[e]
                  : (function (e, t, i, n, s) {
                      if (
                        (E(e) && (e = Ht(e, s, t, i, n)),
                        !M(e) || (e.style && e.nodeType) || z(e) || L(e))
                      )
                        return T(e) ? Ht(e, s, t, i, n) : e;
                      var r,
                        o = {};
                      for (r in e) o[r] = Ht(e[r], s, t, i, n);
                      return o;
                    })(t[e], n, s, r, i),
                i,
                n,
                r,
              ) &&
            ((i._pt = a =
              new ri(i._pt, s, e, 0, 1, o.render, o, 0, o.priority)),
            i !== h)
          )
            for (
              l = i._ptLookup[i._targets.indexOf(s)], c = o._props.length;
              c--;
            )
              l[o._props[c]] = a;
          return o;
        },
        $t = function e(t, i, r) {
          var a,
            l,
            c,
            u,
            d,
            h,
            p,
            f,
            b,
            y,
            w,
            x,
            S,
            _ = t.vars,
            T = _.ease,
            E = _.startAt,
            C = _.immediateRender,
            P = _.lazy,
            M = _.onUpdate,
            k = _.onUpdateParams,
            A = _.callbackScope,
            L = _.runBackwards,
            z = _.yoyoEase,
            D = _.keyframes,
            R = _.autoRevert,
            I = t._dur,
            F = t._startAt,
            j = t._targets,
            B = t.parent,
            $ = B && "nested" === B.data ? B.vars.targets : j,
            N = "auto" === t._overwrite && !n,
            H = t.timeline;
          if (
            (H && (!D || !T) && (T = "none"),
            (t._ease = Pt(T, m.ease)),
            (t._yEase = z ? Et(Pt(!0 === z ? T : z, m.ease)) : 0),
            z &&
              t._yoyo &&
              !t._repeat &&
              ((z = t._yEase), (t._yEase = t._ease), (t._ease = z)),
            (t._from = !H && !!_.runBackwards),
            !H || (D && !_.stagger))
          ) {
            if (
              ((x = (f = j[0] ? oe(j[0]).harness : 0) && _[f.prop]),
              (a = we(_, K)),
              F &&
                (F._zTime < 0 && F.progress(1),
                i < 0 && L && C && !R
                  ? F.render(-1, !0)
                  : F.revert(L && I ? U : G),
                (F._lazy = 0)),
              E)
            ) {
              if (
                (Te(
                  (t._startAt = Xt.set(
                    j,
                    ve(
                      {
                        data: "isStart",
                        overwrite: !1,
                        parent: B,
                        immediateRender: !0,
                        lazy: !F && O(P),
                        startAt: null,
                        delay: 0,
                        onUpdate: M,
                        onUpdateParams: k,
                        callbackScope: A,
                        stagger: 0,
                      },
                      E,
                    ),
                  )),
                ),
                (t._startAt._dp = 0),
                (t._startAt._sat = t),
                i < 0 && (s || (!C && !R)) && t._startAt.revert(U),
                C && I && i <= 0 && r <= 0)
              )
                return void (i && (t._zTime = i));
            } else if (L && I && !F)
              if (
                (i && (C = !1),
                (c = ve(
                  {
                    overwrite: !1,
                    data: "isFromStart",
                    lazy: C && !F && O(P),
                    immediateRender: C,
                    stagger: 0,
                    parent: B,
                  },
                  a,
                )),
                x && (c[f.prop] = x),
                Te((t._startAt = Xt.set(j, c))),
                (t._startAt._dp = 0),
                (t._startAt._sat = t),
                i < 0 && (s ? t._startAt.revert(U) : t._startAt.render(-1, !0)),
                (t._zTime = i),
                C)
              ) {
                if (!i) return;
              } else e(t._startAt, v, v);
            for (
              t._pt = t._ptCache = 0, P = (I && O(P)) || (P && !I), l = 0;
              l < j.length;
              l++
            ) {
              if (
                ((p = (d = j[l])._gsap || re(j)[l]._gsap),
                (t._ptLookup[l] = y = {}),
                Q[p.id] && J.length && pe(),
                (w = $ === j ? l : $.indexOf(d)),
                f &&
                  !1 !== (b = new f()).init(d, x || a, t, w, $) &&
                  ((t._pt = u =
                    new ri(t._pt, d, b.name, 0, 1, b.render, b, 0, b.priority)),
                  b._props.forEach(function (e) {
                    y[e] = u;
                  }),
                  b.priority && (h = 1)),
                !f || x)
              )
                for (c in a)
                  ee[c] && (b = Bt(c, a, t, w, d, $))
                    ? b.priority && (h = 1)
                    : (y[c] = u =
                        jt.call(t, d, c, "get", a[c], w, $, 0, _.stringFilter));
              (t._op && t._op[l] && t.kill(d, t._op[l]),
                N &&
                  t._pt &&
                  ((Rt = t),
                  o.killTweensOf(d, y, t.globalTime(i)),
                  (S = !t.parent),
                  (Rt = 0)),
                t._pt && P && (Q[p.id] = 1));
            }
            (h && si(t), t._onInit && t._onInit(t));
          }
          ((t._onUpdate = M),
            (t._initted = (!t._op || t._pt) && !S),
            D && i <= 0 && H.render(g, !0, !0));
        },
        Nt = function (e, t, i, n) {
          var s,
            r,
            o = t.ease || n || "power1.inOut";
          if (z(t))
            ((r = i[e] || (i[e] = [])),
              t.forEach(function (e, i) {
                return r.push({ t: (i / (t.length - 1)) * 100, v: e, e: o });
              }));
          else
            for (s in t)
              ((r = i[s] || (i[s] = [])),
                "ease" === s || r.push({ t: parseFloat(e), v: t[s], e: o }));
        },
        Ht = function (e, t, i, n, s) {
          return E(e)
            ? e.call(t, i, n, s)
            : T(e) && ~e.indexOf("random(")
              ? nt(e)
              : e;
        },
        qt = se + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",
        Wt = {};
      le(qt + ",id,stagger,delay,duration,paused,scrollTrigger", function (e) {
        return (Wt[e] = 1);
      });
      var Xt = (function (i) {
        function r(t, s, r, a) {
          var l;
          "number" == typeof s && ((r.duration = s), (s = r), (r = null));
          var c,
            u,
            d,
            h,
            p,
            m,
            g,
            v,
            b = (l = i.call(this, a ? s : xe(s)) || this).vars,
            y = b.duration,
            w = b.delay,
            x = b.immediateRender,
            S = b.stagger,
            _ = b.overwrite,
            T = b.keyframes,
            E = b.defaults,
            P = b.scrollTrigger,
            k = b.yoyoEase,
            D = s.parent || o,
            R = (z(t) || L(t) ? C(t[0]) : "length" in s) ? [t] : Ue(t);
          if (
            ((l._targets = R.length
              ? re(R)
              : X(
                  "GSAP target " + t + " not found. https://greensock.com",
                  !f.nullTargetWarn,
                ) || []),
            (l._ptLookup = []),
            (l._overwrite = _),
            T || S || A(y) || A(w))
          ) {
            if (
              ((s = l.vars),
              (c = l.timeline =
                new Dt({
                  data: "nested",
                  defaults: E || {},
                  targets: D && "nested" === D.data ? D.vars.targets : R,
                })).kill(),
              (c.parent = c._dp = e(l)),
              (c._start = 0),
              S || A(y) || A(w))
            ) {
              if (((h = R.length), (g = S && Je(S)), M(S)))
                for (p in S) ~qt.indexOf(p) && (v || (v = {}), (v[p] = S[p]));
              for (u = 0; u < h; u++)
                (((d = we(s, Wt)).stagger = 0),
                  k && (d.yoyoEase = k),
                  v && be(d, v),
                  (m = R[u]),
                  (d.duration = +Ht(y, e(l), u, m, R)),
                  (d.delay = (+Ht(w, e(l), u, m, R) || 0) - l._delay),
                  !S &&
                    1 === h &&
                    d.delay &&
                    ((l._delay = w = d.delay), (l._start += w), (d.delay = 0)),
                  c.to(m, d, g ? g(u, m, R) : 0),
                  (c._ease = xt.none));
              c.duration() ? (y = w = 0) : (l.timeline = 0);
            } else if (T) {
              (xe(ve(c.vars.defaults, { ease: "none" })),
                (c._ease = Pt(T.ease || s.ease || "none")));
              var I,
                F,
                j,
                B = 0;
              if (z(T))
                (T.forEach(function (e) {
                  return c.to(R, e, ">");
                }),
                  c.duration());
              else {
                for (p in ((d = {}), T))
                  "ease" === p ||
                    "easeEach" === p ||
                    Nt(p, T[p], d, T.easeEach);
                for (p in d)
                  for (
                    I = d[p].sort(function (e, t) {
                      return e.t - t.t;
                    }),
                      B = 0,
                      u = 0;
                    u < I.length;
                    u++
                  )
                    (((j = {
                      ease: (F = I[u]).e,
                      duration: ((F.t - (u ? I[u - 1].t : 0)) / 100) * y,
                    })[p] = F.v),
                      c.to(R, j, B),
                      (B += j.duration));
                c.duration() < y && c.to({}, { duration: y - c.duration() });
              }
            }
            y || l.duration((y = c.duration()));
          } else l.timeline = 0;
          return (
            !0 !== _ || n || ((Rt = e(l)), o.killTweensOf(R), (Rt = 0)),
            De(D, e(l), r),
            s.reversed && l.reverse(),
            s.paused && l.paused(!0),
            (x ||
              (!y &&
                !T &&
                l._start === ue(D._time) &&
                O(x) &&
                Pe(e(l)) &&
                "nested" !== D.data)) &&
              ((l._tTime = -1e-8), l.render(Math.max(0, -w) || 0)),
            P && Re(e(l), P),
            l
          );
        }
        t(r, i);
        var a = r.prototype;
        return (
          (a.render = function (e, t, i) {
            var n,
              r,
              o,
              a,
              l,
              c,
              u,
              d,
              h,
              p = this._time,
              f = this._tDur,
              m = this._dur,
              g = e < 0,
              b = e > f - v && !g ? f : e < v ? 0 : e;
            if (m) {
              if (
                b !== this._tTime ||
                !e ||
                i ||
                (!this._initted && this._tTime) ||
                (this._startAt && this._zTime < 0 !== g)
              ) {
                if (((n = b), (d = this.timeline), this._repeat)) {
                  if (((a = m + this._rDelay), this._repeat < -1 && g))
                    return this.totalTime(100 * a + e, t, i);
                  if (
                    ((n = ue(b % a)),
                    b === f
                      ? ((o = this._repeat), (n = m))
                      : ((o = ~~(b / a)) && o === b / a && ((n = m), o--),
                        n > m && (n = m)),
                    (c = this._yoyo && 1 & o) &&
                      ((h = this._yEase), (n = m - n)),
                    (l = Oe(this._tTime, a)),
                    n === p && !i && this._initted)
                  )
                    return ((this._tTime = b), this);
                  o !== l &&
                    (d && this._yEase && Ct(d, c),
                    !this.vars.repeatRefresh ||
                      c ||
                      this._lock ||
                      ((this._lock = i = 1),
                      (this.render(ue(a * o), !0).invalidate()._lock = 0)));
                }
                if (!this._initted) {
                  if (Ie(this, g ? e : n, i, t, b))
                    return ((this._tTime = 0), this);
                  if (p !== this._time) return this;
                  if (m !== this._dur) return this.render(e, t, i);
                }
                if (
                  ((this._tTime = b),
                  (this._time = n),
                  !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
                  (this.ratio = u = (h || this._ease)(n / m)),
                  this._from && (this.ratio = u = 1 - u),
                  n &&
                    !p &&
                    !t &&
                    !o &&
                    (ot(this, "onStart"), this._tTime !== b))
                )
                  return this;
                for (r = this._pt; r; ) (r.r(u, r.d), (r = r._next));
                ((d &&
                  d.render(
                    e < 0
                      ? e
                      : !n && c
                        ? -1e-8
                        : d._dur * d._ease(n / this._dur),
                    t,
                    i,
                  )) ||
                  (this._startAt && (this._zTime = e)),
                  this._onUpdate &&
                    !t &&
                    (g && Ce(this, e, 0, i), ot(this, "onUpdate")),
                  this._repeat &&
                    o !== l &&
                    this.vars.onRepeat &&
                    !t &&
                    this.parent &&
                    ot(this, "onRepeat"),
                  (b !== this._tDur && b) ||
                    this._tTime !== b ||
                    (g && !this._onUpdate && Ce(this, e, 0, !0),
                    (e || !m) &&
                      ((b === this._tDur && this._ts > 0) ||
                        (!b && this._ts < 0)) &&
                      Te(this, 1),
                    t ||
                      (g && !p) ||
                      !(b || p || c) ||
                      (ot(
                        this,
                        b === f ? "onComplete" : "onReverseComplete",
                        !0,
                      ),
                      this._prom &&
                        !(b < f && this.timeScale() > 0) &&
                        this._prom())));
              }
            } else
              !(function (e, t, i, n) {
                var r,
                  o,
                  a,
                  l = e.ratio,
                  c =
                    t < 0 ||
                    (!t &&
                      ((!e._start && Fe(e) && (e._initted || !je(e))) ||
                        ((e._ts < 0 || e._dp._ts < 0) && !je(e))))
                      ? 0
                      : 1,
                  u = e._rDelay,
                  d = 0;
                if (
                  (u &&
                    e._repeat &&
                    ((d = Xe(0, e._tDur, t)),
                    (o = Oe(d, u)),
                    e._yoyo && 1 & o && (c = 1 - c),
                    o !== Oe(e._tTime, u) &&
                      ((l = 1 - c),
                      e.vars.repeatRefresh && e._initted && e.invalidate())),
                  c !== l || s || n || e._zTime === v || (!t && e._zTime))
                ) {
                  if (!e._initted && Ie(e, t, n, i, d)) return;
                  for (
                    a = e._zTime,
                      e._zTime = t || (i ? v : 0),
                      i || (i = t && !a),
                      e.ratio = c,
                      e._from && (c = 1 - c),
                      e._time = 0,
                      e._tTime = d,
                      r = e._pt;
                    r;
                  )
                    (r.r(c, r.d), (r = r._next));
                  (t < 0 && Ce(e, t, 0, !0),
                    e._onUpdate && !i && ot(e, "onUpdate"),
                    d && e._repeat && !i && e.parent && ot(e, "onRepeat"),
                    (t >= e._tDur || t < 0) &&
                      e.ratio === c &&
                      (c && Te(e, 1),
                      i ||
                        s ||
                        (ot(e, c ? "onComplete" : "onReverseComplete", !0),
                        e._prom && e._prom())));
                } else e._zTime || (e._zTime = t);
              })(this, e, t, i);
            return this;
          }),
          (a.targets = function () {
            return this._targets;
          }),
          (a.invalidate = function (e) {
            return (
              (!e || !this.vars.runBackwards) && (this._startAt = 0),
              (this._pt =
                this._op =
                this._onUpdate =
                this._lazy =
                this.ratio =
                  0),
              (this._ptLookup = []),
              this.timeline && this.timeline.invalidate(e),
              i.prototype.invalidate.call(this, e)
            );
          }),
          (a.resetTo = function (e, t, i, n) {
            (p || yt.wake(), this._ts || this.play());
            var s = Math.min(
              this._dur,
              (this._dp._time - this._start) * this._ts,
            );
            return (
              this._initted || $t(this, s),
              (function (e, t, i, n, s, r, o) {
                var a,
                  l,
                  c,
                  u,
                  d = ((e._pt && e._ptCache) || (e._ptCache = {}))[t];
                if (!d)
                  for (
                    d = e._ptCache[t] = [],
                      c = e._ptLookup,
                      u = e._targets.length;
                    u--;
                  ) {
                    if ((a = c[u][t]) && a.d && a.d._pt)
                      for (a = a.d._pt; a && a.p !== t && a.fp !== t; )
                        a = a._next;
                    if (!a)
                      return (
                        (It = 1),
                        (e.vars[t] = "+=0"),
                        $t(e, o),
                        (It = 0),
                        1
                      );
                    d.push(a);
                  }
                for (u = d.length; u--; )
                  (((a = (l = d[u])._pt || l).s =
                    (!n && 0 !== n) || s ? a.s + (n || 0) + r * a.c : n),
                    (a.c = i - a.s),
                    l.e && (l.e = ce(i) + Ye(l.e)),
                    l.b && (l.b = a.s + Ye(l.b)));
              })(this, e, t, i, n, this._ease(s / this._dur), s)
                ? this.resetTo(e, t, i, n)
                : (Le(this, 0),
                  this.parent ||
                    Se(
                      this._dp,
                      this,
                      "_first",
                      "_last",
                      this._dp._sort ? "_start" : 0,
                    ),
                  this.render(0))
            );
          }),
          (a.kill = function (e, t) {
            if ((void 0 === t && (t = "all"), !(e || (t && "all" !== t))))
              return (
                (this._lazy = this._pt = 0),
                this.parent ? at(this) : this
              );
            if (this.timeline) {
              var i = this.timeline.totalDuration();
              return (
                this.timeline.killTweensOf(e, t, Rt && !0 !== Rt.vars.overwrite)
                  ._first || at(this),
                this.parent &&
                  i !== this.timeline.totalDuration() &&
                  Be(this, (this._dur * this.timeline._tDur) / i, 0, 1),
                this
              );
            }
            var n,
              s,
              r,
              o,
              a,
              l,
              c,
              u = this._targets,
              d = e ? Ue(e) : u,
              h = this._ptLookup,
              p = this._pt;
            if (
              (!t || "all" === t) &&
              (function (e, t) {
                for (
                  var i = e.length, n = i === t.length;
                  n && i-- && e[i] === t[i];
                );
                return i < 0;
              })(u, d)
            )
              return ("all" === t && (this._pt = 0), at(this));
            for (
              n = this._op = this._op || [],
                "all" !== t &&
                  (T(t) &&
                    ((a = {}),
                    le(t, function (e) {
                      return (a[e] = 1);
                    }),
                    (t = a)),
                  (t = (function (e, t) {
                    var i,
                      n,
                      s,
                      r,
                      o = e[0] ? oe(e[0]).harness : 0,
                      a = o && o.aliases;
                    if (!a) return t;
                    for (n in ((i = be({}, t)), a))
                      if ((n in i))
                        for (s = (r = a[n].split(",")).length; s--; )
                          i[r[s]] = i[n];
                    return i;
                  })(u, t))),
                c = u.length;
              c--;
            )
              if (~d.indexOf(u[c]))
                for (a in ((s = h[c]),
                "all" === t
                  ? ((n[c] = t), (o = s), (r = {}))
                  : ((r = n[c] = n[c] || {}), (o = t)),
                o))
                  ((l = s && s[a]) &&
                    (("kill" in l.d && !0 !== l.d.kill(a)) ||
                      _e(this, l, "_pt"),
                    delete s[a]),
                    "all" !== r && (r[a] = 1));
            return (this._initted && !this._pt && p && at(this), this);
          }),
          (r.to = function (e, t) {
            return new r(e, t, arguments[2]);
          }),
          (r.from = function (e, t) {
            return qe(1, arguments);
          }),
          (r.delayedCall = function (e, t, i, n) {
            return new r(t, 0, {
              immediateRender: !1,
              lazy: !1,
              overwrite: !1,
              delay: e,
              onComplete: t,
              onReverseComplete: t,
              onCompleteParams: i,
              onReverseCompleteParams: i,
              callbackScope: n,
            });
          }),
          (r.fromTo = function (e, t, i) {
            return qe(2, arguments);
          }),
          (r.set = function (e, t) {
            return (
              (t.duration = 0),
              t.repeatDelay || (t.repeat = 0),
              new r(e, t)
            );
          }),
          (r.killTweensOf = function (e, t, i) {
            return o.killTweensOf(e, t, i);
          }),
          r
        );
      })(zt);
      (ve(Xt.prototype, {
        _targets: [],
        _lazy: 0,
        _startAt: 0,
        _op: 0,
        _onInit: 0,
      }),
        le("staggerTo,staggerFrom,staggerFromTo", function (e) {
          Xt[e] = function () {
            var t = new Dt(),
              i = Ve.call(arguments, 0);
            return (
              i.splice("staggerFromTo" === e ? 5 : 4, 0, 0),
              t[e].apply(t, i)
            );
          };
        }));
      var Yt = function (e, t, i) {
          return (e[t] = i);
        },
        Vt = function (e, t, i) {
          return e[t](i);
        },
        Gt = function (e, t, i, n) {
          return e[t](n.fp, i);
        },
        Ut = function (e, t, i) {
          return e.setAttribute(t, i);
        },
        Zt = function (e, t) {
          return E(e[t]) ? Vt : P(e[t]) && e.setAttribute ? Ut : Yt;
        },
        Kt = function (e, t) {
          return t.set(t.t, t.p, Math.round(1e6 * (t.s + t.c * e)) / 1e6, t);
        },
        Jt = function (e, t) {
          return t.set(t.t, t.p, !!(t.s + t.c * e), t);
        },
        Qt = function (e, t) {
          var i = t._pt,
            n = "";
          if (!e && t.b) n = t.b;
          else if (1 === e && t.e) n = t.e;
          else {
            for (; i; )
              ((n =
                i.p +
                (i.m
                  ? i.m(i.s + i.c * e)
                  : Math.round(1e4 * (i.s + i.c * e)) / 1e4) +
                n),
                (i = i._next));
            n += t.c;
          }
          t.set(t.t, t.p, n, t);
        },
        ei = function (e, t) {
          for (var i = t._pt; i; ) (i.r(e, i.d), (i = i._next));
        },
        ti = function (e, t, i, n) {
          for (var s, r = this._pt; r; )
            ((s = r._next), r.p === n && r.modifier(e, t, i), (r = s));
        },
        ii = function (e) {
          for (var t, i, n = this._pt; n; )
            ((i = n._next),
              (n.p === e && !n.op) || n.op === e
                ? _e(this, n, "_pt")
                : n.dep || (t = 1),
              (n = i));
          return !t;
        },
        ni = function (e, t, i, n) {
          n.mSet(e, t, n.m.call(n.tween, i, n.mt), n);
        },
        si = function (e) {
          for (var t, i, n, s, r = e._pt; r; ) {
            for (t = r._next, i = n; i && i.pr > r.pr; ) i = i._next;
            ((r._prev = i ? i._prev : s) ? (r._prev._next = r) : (n = r),
              (r._next = i) ? (i._prev = r) : (s = r),
              (r = t));
          }
          e._pt = n;
        },
        ri = (function () {
          function e(e, t, i, n, s, r, o, a, l) {
            ((this.t = t),
              (this.s = n),
              (this.c = s),
              (this.p = i),
              (this.r = r || Kt),
              (this.d = o || this),
              (this.set = a || Yt),
              (this.pr = l || 0),
              (this._next = e),
              e && (e._prev = this));
          }
          return (
            (e.prototype.modifier = function (e, t, i) {
              ((this.mSet = this.mSet || this.set),
                (this.set = ni),
                (this.m = e),
                (this.mt = i),
                (this.tween = t));
            }),
            e
          );
        })();
      (le(
        se +
          "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",
        function (e) {
          return (K[e] = 1);
        },
      ),
        (N.TweenMax = N.TweenLite = Xt),
        (N.TimelineLite = N.TimelineMax = Dt),
        (o = new Dt({
          sortChildren: !1,
          defaults: m,
          autoRemoveChildren: !0,
          id: "root",
          smoothChildTiming: !0,
        })),
        (f.stringFilter = bt));
      var oi = [],
        ai = {},
        li = [],
        ci = 0,
        ui = 0,
        di = function (e) {
          return (ai[e] || li).map(function (e) {
            return e();
          });
        },
        hi = function () {
          var e = Date.now(),
            t = [];
          e - ci > 2 &&
            (di("matchMediaInit"),
            oi.forEach(function (e) {
              var i,
                n,
                s,
                r,
                o = e.queries,
                l = e.conditions;
              for (n in o)
                ((i = a.matchMedia(o[n]).matches) && (s = 1),
                  i !== l[n] && ((l[n] = i), (r = 1)));
              r && (e.revert(), s && t.push(e));
            }),
            di("matchMediaRevert"),
            t.forEach(function (e) {
              return e.onMatch(e);
            }),
            (ci = e),
            di("matchMedia"));
        },
        pi = (function () {
          function e(e, t) {
            ((this.selector = t && Ze(t)),
              (this.data = []),
              (this._r = []),
              (this.isReverted = !1),
              (this.id = ui++),
              e && this.add(e));
          }
          var t = e.prototype;
          return (
            (t.add = function (e, t, i) {
              E(e) && ((i = t), (t = e), (e = E));
              var n = this,
                s = function () {
                  var e,
                    s = r,
                    o = n.selector;
                  return (
                    s && s !== n && s.data.push(n),
                    i && (n.selector = Ze(i)),
                    (r = n),
                    (e = t.apply(n, arguments)),
                    E(e) && n._r.push(e),
                    (r = s),
                    (n.selector = o),
                    (n.isReverted = !1),
                    e
                  );
                };
              return ((n.last = s), e === E ? s(n) : e ? (n[e] = s) : s);
            }),
            (t.ignore = function (e) {
              var t = r;
              ((r = null), e(this), (r = t));
            }),
            (t.getTweens = function () {
              var t = [];
              return (
                this.data.forEach(function (i) {
                  return i instanceof e
                    ? t.push.apply(t, i.getTweens())
                    : i instanceof Xt &&
                        !(i.parent && "nested" === i.parent.data) &&
                        t.push(i);
                }),
                t
              );
            }),
            (t.clear = function () {
              this._r.length = this.data.length = 0;
            }),
            (t.kill = function (e, t) {
              var i = this;
              if (e) {
                var n = this.getTweens();
                (this.data.forEach(function (e) {
                  "isFlip" === e.data &&
                    (e.revert(),
                    e.getChildren(!0, !0, !1).forEach(function (e) {
                      return n.splice(n.indexOf(e), 1);
                    }));
                }),
                  n
                    .map(function (e) {
                      return { g: e.globalTime(0), t: e };
                    })
                    .sort(function (e, t) {
                      return t.g - e.g || -1 / 0;
                    })
                    .forEach(function (t) {
                      return t.t.revert(e);
                    }),
                  this.data.forEach(function (t) {
                    return !(t instanceof Xt) && t.revert && t.revert(e);
                  }),
                  this._r.forEach(function (t) {
                    return t(e, i);
                  }),
                  (this.isReverted = !0));
              } else
                this.data.forEach(function (e) {
                  return e.kill && e.kill();
                });
              if ((this.clear(), t))
                for (var s = oi.length; s--; )
                  oi[s].id === this.id && oi.splice(s, 1);
            }),
            (t.revert = function (e) {
              this.kill(e || {});
            }),
            e
          );
        })(),
        fi = (function () {
          function e(e) {
            ((this.contexts = []), (this.scope = e));
          }
          var t = e.prototype;
          return (
            (t.add = function (e, t, i) {
              M(e) || (e = { matches: e });
              var n,
                s,
                o,
                l = new pi(0, i || this.scope),
                c = (l.conditions = {});
              for (s in (r && !l.selector && (l.selector = r.selector),
              this.contexts.push(l),
              (t = l.add("onMatch", t)),
              (l.queries = e),
              e))
                "all" === s
                  ? (o = 1)
                  : (n = a.matchMedia(e[s])) &&
                    (oi.indexOf(l) < 0 && oi.push(l),
                    (c[s] = n.matches) && (o = 1),
                    n.addListener
                      ? n.addListener(hi)
                      : n.addEventListener("change", hi));
              return (o && t(l), this);
            }),
            (t.revert = function (e) {
              this.kill(e || {});
            }),
            (t.kill = function (e) {
              this.contexts.forEach(function (t) {
                return t.kill(e, !0);
              });
            }),
            e
          );
        })(),
        mi = {
          registerPlugin: function () {
            for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++)
              t[i] = arguments[i];
            t.forEach(function (e) {
              return ct(e);
            });
          },
          timeline: function (e) {
            return new Dt(e);
          },
          getTweensOf: function (e, t) {
            return o.getTweensOf(e, t);
          },
          getProperty: function (e, t, i, n) {
            T(e) && (e = Ue(e)[0]);
            var s = oe(e || {}).get,
              r = i ? ge : me;
            return (
              "native" === i && (i = ""),
              e
                ? t
                  ? r(((ee[t] && ee[t].get) || s)(e, t, i, n))
                  : function (t, i, n) {
                      return r(((ee[t] && ee[t].get) || s)(e, t, i, n));
                    }
                : e
            );
          },
          quickSetter: function (e, t, i) {
            if ((e = Ue(e)).length > 1) {
              var n = e.map(function (e) {
                  return bi.quickSetter(e, t, i);
                }),
                s = n.length;
              return function (e) {
                for (var t = s; t--; ) n[t](e);
              };
            }
            e = e[0] || {};
            var r = ee[t],
              o = oe(e),
              a = (o.harness && (o.harness.aliases || {})[t]) || t,
              l = r
                ? function (t) {
                    var n = new r();
                    ((h._pt = 0),
                      n.init(e, i ? t + i : t, h, 0, [e]),
                      n.render(1, n),
                      h._pt && ei(1, h));
                  }
                : o.set(e, a);
            return r
              ? l
              : function (t) {
                  return l(e, a, i ? t + i : t, o, 1);
                };
          },
          quickTo: function (e, t, i) {
            var n,
              s = bi.to(
                e,
                be((((n = {})[t] = "+=0.1"), (n.paused = !0), n), i || {}),
              ),
              r = function (e, i, n) {
                return s.resetTo(t, e, i, n);
              };
            return ((r.tween = s), r);
          },
          isTweening: function (e) {
            return o.getTweensOf(e, !0).length > 0;
          },
          defaults: function (e) {
            return (
              e && e.ease && (e.ease = Pt(e.ease, m.ease)),
              ye(m, e || {})
            );
          },
          config: function (e) {
            return ye(f, e || {});
          },
          registerEffect: function (e) {
            var t = e.name,
              i = e.effect,
              n = e.plugins,
              s = e.defaults,
              r = e.extendTimeline;
            ((n || "").split(",").forEach(function (e) {
              return (
                e &&
                !ee[e] &&
                !N[e] &&
                X(t + " effect requires " + e + " plugin.")
              );
            }),
              (te[t] = function (e, t, n) {
                return i(Ue(e), ve(t || {}, s), n);
              }),
              r &&
                (Dt.prototype[t] = function (e, i, n) {
                  return this.add(te[t](e, M(i) ? i : (n = i) && {}, this), n);
                }));
          },
          registerEase: function (e, t) {
            xt[e] = Pt(t);
          },
          parseEase: function (e, t) {
            return arguments.length ? Pt(e, t) : xt;
          },
          getById: function (e) {
            return o.getById(e);
          },
          exportRoot: function (e, t) {
            void 0 === e && (e = {});
            var i,
              n,
              s = new Dt(e);
            for (
              s.smoothChildTiming = O(e.smoothChildTiming),
                o.remove(s),
                s._dp = 0,
                s._time = s._tTime = o._time,
                i = o._first;
              i;
            )
              ((n = i._next),
                (!t &&
                  !i._dur &&
                  i instanceof Xt &&
                  i.vars.onComplete === i._targets[0]) ||
                  De(s, i, i._start - i._delay),
                (i = n));
            return (De(o, s, 0), s);
          },
          context: function (e, t) {
            return e ? new pi(e, t) : r;
          },
          matchMedia: function (e) {
            return new fi(e);
          },
          matchMediaRefresh: function () {
            return (
              oi.forEach(function (e) {
                var t,
                  i,
                  n = e.conditions;
                for (i in n) n[i] && ((n[i] = !1), (t = 1));
                t && e.revert();
              }) || hi()
            );
          },
          addEventListener: function (e, t) {
            var i = ai[e] || (ai[e] = []);
            ~i.indexOf(t) || i.push(t);
          },
          removeEventListener: function (e, t) {
            var i = ai[e],
              n = i && i.indexOf(t);
            n >= 0 && i.splice(n, 1);
          },
          utils: {
            wrap: function e(t, i, n) {
              var s = i - t;
              return z(t)
                ? it(t, e(0, t.length), i)
                : We(n, function (e) {
                    return ((s + ((e - t) % s)) % s) + t;
                  });
            },
            wrapYoyo: function e(t, i, n) {
              var s = i - t,
                r = 2 * s;
              return z(t)
                ? it(t, e(0, t.length - 1), i)
                : We(n, function (e) {
                    return (
                      t + ((e = (r + ((e - t) % r)) % r || 0) > s ? r - e : e)
                    );
                  });
            },
            distribute: Je,
            random: tt,
            snap: et,
            normalize: function (e, t, i) {
              return st(e, t, 0, 1, i);
            },
            getUnit: Ye,
            clamp: function (e, t, i) {
              return We(i, function (i) {
                return Xe(e, t, i);
              });
            },
            splitColor: pt,
            toArray: Ue,
            selector: Ze,
            mapRange: st,
            pipe: function () {
              for (
                var e = arguments.length, t = new Array(e), i = 0;
                i < e;
                i++
              )
                t[i] = arguments[i];
              return function (e) {
                return t.reduce(function (e, t) {
                  return t(e);
                }, e);
              };
            },
            unitize: function (e, t) {
              return function (i) {
                return e(parseFloat(i)) + (t || Ye(i));
              };
            },
            interpolate: function e(t, i, n, s) {
              var r = isNaN(t + i)
                ? 0
                : function (e) {
                    return (1 - e) * t + e * i;
                  };
              if (!r) {
                var o,
                  a,
                  l,
                  c,
                  u,
                  d = T(t),
                  h = {};
                if ((!0 === n && (s = 1) && (n = null), d))
                  ((t = { p: t }), (i = { p: i }));
                else if (z(t) && !z(i)) {
                  for (l = [], c = t.length, u = c - 2, a = 1; a < c; a++)
                    l.push(e(t[a - 1], t[a]));
                  (c--,
                    (r = function (e) {
                      e *= c;
                      var t = Math.min(u, ~~e);
                      return l[t](e - t);
                    }),
                    (n = i));
                } else s || (t = be(z(t) ? [] : {}, t));
                if (!l) {
                  for (o in i) jt.call(h, t, o, "get", i[o]);
                  r = function (e) {
                    return ei(e, h) || (d ? t.p : t);
                  };
                }
              }
              return We(n, r);
            },
            shuffle: Ke,
          },
          install: q,
          effects: te,
          ticker: yt,
          updateRoot: Dt.updateRoot,
          plugins: ee,
          globalTimeline: o,
          core: {
            PropTween: ri,
            globals: Y,
            Tween: Xt,
            Timeline: Dt,
            Animation: zt,
            getCache: oe,
            _removeLinkedListItem: _e,
            reverting: function () {
              return s;
            },
            context: function (e) {
              return (e && r && (r.data.push(e), (e._ctx = r)), r);
            },
            suppressOverwrites: function (e) {
              return (n = e);
            },
          },
        };
      (le("to,from,fromTo,delayedCall,set,killTweensOf", function (e) {
        return (mi[e] = Xt[e]);
      }),
        yt.add(Dt.updateRoot),
        (h = mi.to({}, { duration: 0 })));
      var gi = function (e, t) {
          for (var i = e._pt; i && i.p !== t && i.op !== t && i.fp !== t; )
            i = i._next;
          return i;
        },
        vi = function (e, t) {
          return {
            name: e,
            rawVars: 1,
            init: function (e, i, n) {
              n._onInit = function (e) {
                var n, s;
                if (
                  (T(i) &&
                    ((n = {}),
                    le(i, function (e) {
                      return (n[e] = 1);
                    }),
                    (i = n)),
                  t)
                ) {
                  for (s in ((n = {}), i)) n[s] = t(i[s]);
                  i = n;
                }
                !(function (e, t) {
                  var i,
                    n,
                    s,
                    r = e._targets;
                  for (i in t)
                    for (n = r.length; n--; )
                      (s = e._ptLookup[n][i]) &&
                        (s = s.d) &&
                        (s._pt && (s = gi(s, i)),
                        s && s.modifier && s.modifier(t[i], e, r[n], i));
                })(e, i);
              };
            },
          };
        },
        bi =
          mi.registerPlugin(
            {
              name: "attr",
              init: function (e, t, i, n, s) {
                var r, o, a;
                for (r in ((this.tween = i), t))
                  ((a = e.getAttribute(r) || ""),
                    ((o = this.add(
                      e,
                      "setAttribute",
                      (a || 0) + "",
                      t[r],
                      n,
                      s,
                      0,
                      0,
                      r,
                    )).op = r),
                    (o.b = a),
                    this._props.push(r));
              },
              render: function (e, t) {
                for (var i = t._pt; i; )
                  (s ? i.set(i.t, i.p, i.b, i) : i.r(e, i.d), (i = i._next));
              },
            },
            {
              name: "endArray",
              init: function (e, t) {
                for (var i = t.length; i--; )
                  this.add(e, i, e[i] || 0, t[i], 0, 0, 0, 0, 0, 1);
              },
            },
            vi("roundProps", Qe),
            vi("modifiers"),
            vi("snap", et),
          ) || mi;
      ((Xt.version = Dt.version = bi.version = "3.12.2"),
        (u = 1),
        k() && wt(),
        xt.Power0,
        xt.Power1,
        xt.Power2,
        xt.Power3,
        xt.Power4,
        xt.Linear,
        xt.Quad,
        xt.Cubic,
        xt.Quart,
        xt.Quint,
        xt.Strong,
        xt.Elastic,
        xt.Back,
        xt.SteppedEase,
        xt.Bounce,
        xt.Sine,
        xt.Expo,
        xt.Circ);
      var yi,
        wi,
        xi,
        Si,
        _i,
        Ti,
        Ei,
        Ci,
        Pi = {},
        Mi = 180 / Math.PI,
        Oi = Math.PI / 180,
        ki = Math.atan2,
        Ai = /([A-Z])/g,
        Li = /(left|right|width|margin|padding|x)/i,
        zi = /[\s,\(]\S/,
        Di = {
          autoAlpha: "opacity,visibility",
          scale: "scaleX,scaleY",
          alpha: "opacity",
        },
        Ri = function (e, t) {
          return t.set(
            t.t,
            t.p,
            Math.round(1e4 * (t.s + t.c * e)) / 1e4 + t.u,
            t,
          );
        },
        Ii = function (e, t) {
          return t.set(
            t.t,
            t.p,
            1 === e ? t.e : Math.round(1e4 * (t.s + t.c * e)) / 1e4 + t.u,
            t,
          );
        },
        Fi = function (e, t) {
          return t.set(
            t.t,
            t.p,
            e ? Math.round(1e4 * (t.s + t.c * e)) / 1e4 + t.u : t.b,
            t,
          );
        },
        ji = function (e, t) {
          var i = t.s + t.c * e;
          t.set(t.t, t.p, ~~(i + (i < 0 ? -0.5 : 0.5)) + t.u, t);
        },
        Bi = function (e, t) {
          return t.set(t.t, t.p, e ? t.e : t.b, t);
        },
        $i = function (e, t) {
          return t.set(t.t, t.p, 1 !== e ? t.b : t.e, t);
        },
        Ni = function (e, t, i) {
          return (e.style[t] = i);
        },
        Hi = function (e, t, i) {
          return e.style.setProperty(t, i);
        },
        qi = function (e, t, i) {
          return (e._gsap[t] = i);
        },
        Wi = function (e, t, i) {
          return (e._gsap.scaleX = e._gsap.scaleY = i);
        },
        Xi = function (e, t, i, n, s) {
          var r = e._gsap;
          ((r.scaleX = r.scaleY = i), r.renderTransform(s, r));
        },
        Yi = function (e, t, i, n, s) {
          var r = e._gsap;
          ((r[t] = i), r.renderTransform(s, r));
        },
        Vi = "transform",
        Gi = Vi + "Origin",
        Ui = function e(t, i) {
          var n = this,
            s = this.target,
            r = s.style;
          if (t in Pi && r) {
            if (((this.tfm = this.tfm || {}), "transform" === t))
              return Di.transform.split(",").forEach(function (t) {
                return e.call(n, t, i);
              });
            if (
              (~(t = Di[t] || t).indexOf(",")
                ? t.split(",").forEach(function (e) {
                    return (n.tfm[e] = fn(s, e));
                  })
                : (this.tfm[t] = s._gsap.x ? s._gsap[t] : fn(s, t)),
              this.props.indexOf(Vi) >= 0)
            )
              return;
            (s._gsap.svg &&
              ((this.svgo = s.getAttribute("data-svg-origin")),
              this.props.push(Gi, i, "")),
              (t = Vi));
          }
          (r || i) && this.props.push(t, i, r[t]);
        },
        Zi = function (e) {
          e.translate &&
            (e.removeProperty("translate"),
            e.removeProperty("scale"),
            e.removeProperty("rotate"));
        },
        Ki = function () {
          var e,
            t,
            i = this.props,
            n = this.target,
            s = n.style,
            r = n._gsap;
          for (e = 0; e < i.length; e += 3)
            i[e + 1]
              ? (n[i[e]] = i[e + 2])
              : i[e + 2]
                ? (s[i[e]] = i[e + 2])
                : s.removeProperty(
                    "--" === i[e].substr(0, 2)
                      ? i[e]
                      : i[e].replace(Ai, "-$1").toLowerCase(),
                  );
          if (this.tfm) {
            for (t in this.tfm) r[t] = this.tfm[t];
            (r.svg &&
              (r.renderTransform(),
              n.setAttribute("data-svg-origin", this.svgo || "")),
              ((e = Ei()) && e.isStart) || s[Vi] || (Zi(s), (r.uncache = 1)));
          }
        },
        Ji = function (e, t) {
          var i = { target: e, props: [], revert: Ki, save: Ui };
          return (
            e._gsap || bi.core.getCache(e),
            t &&
              t.split(",").forEach(function (e) {
                return i.save(e);
              }),
            i
          );
        },
        Qi = function (e, t) {
          var i = wi.createElementNS
            ? wi.createElementNS(
                (t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"),
                e,
              )
            : wi.createElement(e);
          return i.style ? i : wi.createElement(e);
        },
        en = function e(t, i, n) {
          var s = getComputedStyle(t);
          return (
            s[i] ||
            s.getPropertyValue(i.replace(Ai, "-$1").toLowerCase()) ||
            s.getPropertyValue(i) ||
            (!n && e(t, nn(i) || i, 1)) ||
            ""
          );
        },
        tn = "O,Moz,ms,Ms,Webkit".split(","),
        nn = function (e, t, i) {
          var n = (t || _i).style,
            s = 5;
          if (e in n && !i) return e;
          for (
            e = e.charAt(0).toUpperCase() + e.substr(1);
            s-- && !(tn[s] + e in n);
          );
          return s < 0 ? null : (3 === s ? "ms" : s >= 0 ? tn[s] : "") + e;
        },
        sn = function () {
          "undefined" != typeof window &&
            window.document &&
            ((yi = window),
            (wi = yi.document),
            (xi = wi.documentElement),
            (_i = Qi("div") || { style: {} }),
            Qi("div"),
            (Vi = nn(Vi)),
            (Gi = Vi + "Origin"),
            (_i.style.cssText =
              "border-width:0;line-height:0;position:absolute;padding:0"),
            (Ci = !!nn("perspective")),
            (Ei = bi.core.reverting),
            (Si = 1));
        },
        rn = function e(t) {
          var i,
            n = Qi(
              "svg",
              (this.ownerSVGElement &&
                this.ownerSVGElement.getAttribute("xmlns")) ||
                "http://www.w3.org/2000/svg",
            ),
            s = this.parentNode,
            r = this.nextSibling,
            o = this.style.cssText;
          if (
            (xi.appendChild(n),
            n.appendChild(this),
            (this.style.display = "block"),
            t)
          )
            try {
              ((i = this.getBBox()),
                (this._gsapBBox = this.getBBox),
                (this.getBBox = e));
            } catch (e) {}
          else this._gsapBBox && (i = this._gsapBBox());
          return (
            s && (r ? s.insertBefore(this, r) : s.appendChild(this)),
            xi.removeChild(n),
            (this.style.cssText = o),
            i
          );
        },
        on = function (e, t) {
          for (var i = t.length; i--; )
            if (e.hasAttribute(t[i])) return e.getAttribute(t[i]);
        },
        an = function (e) {
          var t;
          try {
            t = e.getBBox();
          } catch (i) {
            t = rn.call(e, !0);
          }
          return (
            (t && (t.width || t.height)) ||
              e.getBBox === rn ||
              (t = rn.call(e, !0)),
            !t || t.width || t.x || t.y
              ? t
              : {
                  x: +on(e, ["x", "cx", "x1"]) || 0,
                  y: +on(e, ["y", "cy", "y1"]) || 0,
                  width: 0,
                  height: 0,
                }
          );
        },
        ln = function (e) {
          return !(!e.getCTM || (e.parentNode && !e.ownerSVGElement) || !an(e));
        },
        cn = function (e, t) {
          if (t) {
            var i = e.style;
            (t in Pi && t !== Gi && (t = Vi),
              i.removeProperty
                ? (("ms" !== t.substr(0, 2) && "webkit" !== t.substr(0, 6)) ||
                    (t = "-" + t),
                  i.removeProperty(t.replace(Ai, "-$1").toLowerCase()))
                : i.removeAttribute(t));
          }
        },
        un = function (e, t, i, n, s, r) {
          var o = new ri(e._pt, t, i, 0, 1, r ? $i : Bi);
          return ((e._pt = o), (o.b = n), (o.e = s), e._props.push(i), o);
        },
        dn = { deg: 1, rad: 1, turn: 1 },
        hn = { grid: 1, flex: 1 },
        pn = function e(t, i, n, s) {
          var r,
            o,
            a,
            l,
            c = parseFloat(n) || 0,
            u = (n + "").trim().substr((c + "").length) || "px",
            d = _i.style,
            h = Li.test(i),
            p = "svg" === t.tagName.toLowerCase(),
            f = (p ? "client" : "offset") + (h ? "Width" : "Height"),
            m = 100,
            g = "px" === s,
            v = "%" === s;
          return s === u || !c || dn[s] || dn[u]
            ? c
            : ("px" !== u && !g && (c = e(t, i, n, "px")),
              (l = t.getCTM && ln(t)),
              (!v && "%" !== u) || (!Pi[i] && !~i.indexOf("adius"))
                ? ((d[h ? "width" : "height"] = m + (g ? u : s)),
                  (o =
                    ~i.indexOf("adius") || ("em" === s && t.appendChild && !p)
                      ? t
                      : t.parentNode),
                  l && (o = (t.ownerSVGElement || {}).parentNode),
                  (o && o !== wi && o.appendChild) || (o = wi.body),
                  (a = o._gsap) &&
                  v &&
                  a.width &&
                  h &&
                  a.time === yt.time &&
                  !a.uncache
                    ? ce((c / a.width) * m)
                    : ((v || "%" === u) &&
                        !hn[en(o, "display")] &&
                        (d.position = en(t, "position")),
                      o === t && (d.position = "static"),
                      o.appendChild(_i),
                      (r = _i[f]),
                      o.removeChild(_i),
                      (d.position = "absolute"),
                      h &&
                        v &&
                        (((a = oe(o)).time = yt.time), (a.width = o[f])),
                      ce(g ? (r * c) / m : r && c ? (m / r) * c : 0)))
                : ((r = l ? t.getBBox()[h ? "width" : "height"] : t[f]),
                  ce(v ? (c / r) * m : (c / 100) * r)));
        },
        fn = function (e, t, i, n) {
          var s;
          return (
            Si || sn(),
            t in Di &&
              "transform" !== t &&
              ~(t = Di[t]).indexOf(",") &&
              (t = t.split(",")[0]),
            Pi[t] && "transform" !== t
              ? ((s = Cn(e, n)),
                (s =
                  "transformOrigin" !== t
                    ? s[t]
                    : s.svg
                      ? s.origin
                      : Pn(en(e, Gi)) + " " + s.zOrigin + "px"))
              : (!(s = e.style[t]) ||
                  "auto" === s ||
                  n ||
                  ~(s + "").indexOf("calc(")) &&
                (s =
                  (yn[t] && yn[t](e, t, i)) ||
                  en(e, t) ||
                  ae(e, t) ||
                  ("opacity" === t ? 1 : 0)),
            i && !~(s + "").trim().indexOf(" ") ? pn(e, t, s, i) + i : s
          );
        },
        mn = function (e, t, i, n) {
          if (!i || "none" === i) {
            var s = nn(t, e, 1),
              r = s && en(e, s, 1);
            r && r !== i
              ? ((t = s), (i = r))
              : "borderColor" === t && (i = en(e, "borderTopColor"));
          }
          var o,
            a,
            l,
            c,
            u,
            d,
            h,
            p,
            m,
            g,
            v,
            b = new ri(this._pt, e.style, t, 0, 1, Qt),
            y = 0,
            w = 0;
          if (
            ((b.b = i),
            (b.e = n),
            (i += ""),
            "auto" == (n += "") &&
              ((e.style[t] = n), (n = en(e, t) || n), (e.style[t] = i)),
            bt((o = [i, n])),
            (n = o[1]),
            (l = (i = o[0]).match(I) || []),
            (n.match(I) || []).length)
          ) {
            for (; (a = I.exec(n)); )
              ((h = a[0]),
                (m = n.substring(y, a.index)),
                u
                  ? (u = (u + 1) % 5)
                  : ("rgba(" !== m.substr(-5) && "hsla(" !== m.substr(-5)) ||
                    (u = 1),
                h !== (d = l[w++] || "") &&
                  ((c = parseFloat(d) || 0),
                  (v = d.substr((c + "").length)),
                  "=" === h.charAt(1) && (h = de(c, h) + v),
                  (p = parseFloat(h)),
                  (g = h.substr((p + "").length)),
                  (y = I.lastIndex - g.length),
                  g ||
                    ((g = g || f.units[t] || v),
                    y === n.length && ((n += g), (b.e += g))),
                  v !== g && (c = pn(e, t, d, g) || 0),
                  (b._pt = {
                    _next: b._pt,
                    p: m || 1 === w ? m : ",",
                    s: c,
                    c: p - c,
                    m: (u && u < 4) || "zIndex" === t ? Math.round : 0,
                  })));
            b.c = y < n.length ? n.substring(y, n.length) : "";
          } else b.r = "display" === t && "none" === n ? $i : Bi;
          return (j.test(n) && (b.e = 0), (this._pt = b), b);
        },
        gn = {
          top: "0%",
          bottom: "100%",
          left: "0%",
          right: "100%",
          center: "50%",
        },
        vn = function (e) {
          var t = e.split(" "),
            i = t[0],
            n = t[1] || "50%";
          return (
            ("top" !== i && "bottom" !== i && "left" !== n && "right" !== n) ||
              ((e = i), (i = n), (n = e)),
            (t[0] = gn[i] || i),
            (t[1] = gn[n] || n),
            t.join(" ")
          );
        },
        bn = function (e, t) {
          if (t.tween && t.tween._time === t.tween._dur) {
            var i,
              n,
              s,
              r = t.t,
              o = r.style,
              a = t.u,
              l = r._gsap;
            if ("all" === a || !0 === a) ((o.cssText = ""), (n = 1));
            else
              for (s = (a = a.split(",")).length; --s > -1; )
                ((i = a[s]),
                  Pi[i] && ((n = 1), (i = "transformOrigin" === i ? Gi : Vi)),
                  cn(r, i));
            n &&
              (cn(r, Vi),
              l &&
                (l.svg && r.removeAttribute("transform"),
                Cn(r, 1),
                (l.uncache = 1),
                Zi(o)));
          }
        },
        yn = {
          clearProps: function (e, t, i, n, s) {
            if ("isFromStart" !== s.data) {
              var r = (e._pt = new ri(e._pt, t, i, 0, 0, bn));
              return (
                (r.u = n),
                (r.pr = -10),
                (r.tween = s),
                e._props.push(i),
                1
              );
            }
          },
        },
        wn = [1, 0, 0, 1, 0, 0],
        xn = {},
        Sn = function (e) {
          return "matrix(1, 0, 0, 1, 0, 0)" === e || "none" === e || !e;
        },
        _n = function (e) {
          var t = en(e, Vi);
          return Sn(t) ? wn : t.substr(7).match(R).map(ce);
        },
        Tn = function (e, t) {
          var i,
            n,
            s,
            r,
            o = e._gsap || oe(e),
            a = e.style,
            l = _n(e);
          return o.svg && e.getAttribute("transform")
            ? "1,0,0,1,0,0" ===
              (l = [
                (s = e.transform.baseVal.consolidate().matrix).a,
                s.b,
                s.c,
                s.d,
                s.e,
                s.f,
              ]).join(",")
              ? wn
              : l
            : (l !== wn ||
                e.offsetParent ||
                e === xi ||
                o.svg ||
                ((s = a.display),
                (a.display = "block"),
                ((i = e.parentNode) && e.offsetParent) ||
                  ((r = 1), (n = e.nextElementSibling), xi.appendChild(e)),
                (l = _n(e)),
                s ? (a.display = s) : cn(e, "display"),
                r &&
                  (n
                    ? i.insertBefore(e, n)
                    : i
                      ? i.appendChild(e)
                      : xi.removeChild(e))),
              t && l.length > 6 ? [l[0], l[1], l[4], l[5], l[12], l[13]] : l);
        },
        En = function (e, t, i, n, s, r) {
          var o,
            a,
            l,
            c = e._gsap,
            u = s || Tn(e, !0),
            d = c.xOrigin || 0,
            h = c.yOrigin || 0,
            p = c.xOffset || 0,
            f = c.yOffset || 0,
            m = u[0],
            g = u[1],
            v = u[2],
            b = u[3],
            y = u[4],
            w = u[5],
            x = t.split(" "),
            S = parseFloat(x[0]) || 0,
            _ = parseFloat(x[1]) || 0;
          (i
            ? u !== wn &&
              (a = m * b - g * v) &&
              ((l = S * (-g / a) + _ * (m / a) - (m * w - g * y) / a),
              (S = S * (b / a) + _ * (-v / a) + (v * w - b * y) / a),
              (_ = l))
            : ((S =
                (o = an(e)).x + (~x[0].indexOf("%") ? (S / 100) * o.width : S)),
              (_ =
                o.y +
                (~(x[1] || x[0]).indexOf("%") ? (_ / 100) * o.height : _))),
            n || (!1 !== n && c.smooth)
              ? ((y = S - d),
                (w = _ - h),
                (c.xOffset = p + (y * m + w * v) - y),
                (c.yOffset = f + (y * g + w * b) - w))
              : (c.xOffset = c.yOffset = 0),
            (c.xOrigin = S),
            (c.yOrigin = _),
            (c.smooth = !!n),
            (c.origin = t),
            (c.originIsAbsolute = !!i),
            (e.style[Gi] = "0px 0px"),
            r &&
              (un(r, c, "xOrigin", d, S),
              un(r, c, "yOrigin", h, _),
              un(r, c, "xOffset", p, c.xOffset),
              un(r, c, "yOffset", f, c.yOffset)),
            e.setAttribute("data-svg-origin", S + " " + _));
        },
        Cn = function (e, t) {
          var i = e._gsap || new Lt(e);
          if ("x" in i && !t && !i.uncache) return i;
          var n,
            s,
            r,
            o,
            a,
            l,
            c,
            u,
            d,
            h,
            p,
            m,
            g,
            v,
            b,
            y,
            w,
            x,
            S,
            _,
            T,
            E,
            C,
            P,
            M,
            O,
            k,
            A,
            L,
            z,
            D,
            R,
            I = e.style,
            F = i.scaleX < 0,
            j = "px",
            B = "deg",
            $ = getComputedStyle(e),
            N = en(e, Gi) || "0";
          return (
            (n = s = r = l = c = u = d = h = p = 0),
            (o = a = 1),
            (i.svg = !(!e.getCTM || !ln(e))),
            $.translate &&
              (("none" === $.translate &&
                "none" === $.scale &&
                "none" === $.rotate) ||
                (I[Vi] =
                  ("none" !== $.translate
                    ? "translate3d(" +
                      ($.translate + " 0 0").split(" ").slice(0, 3).join(", ") +
                      ") "
                    : "") +
                  ("none" !== $.rotate ? "rotate(" + $.rotate + ") " : "") +
                  ("none" !== $.scale
                    ? "scale(" + $.scale.split(" ").join(",") + ") "
                    : "") +
                  ("none" !== $[Vi] ? $[Vi] : "")),
              (I.scale = I.rotate = I.translate = "none")),
            (v = Tn(e, i.svg)),
            i.svg &&
              (i.uncache
                ? ((M = e.getBBox()),
                  (N = i.xOrigin - M.x + "px " + (i.yOrigin - M.y) + "px"),
                  (P = ""))
                : (P = !t && e.getAttribute("data-svg-origin")),
              En(e, P || N, !!P || i.originIsAbsolute, !1 !== i.smooth, v)),
            (m = i.xOrigin || 0),
            (g = i.yOrigin || 0),
            v !== wn &&
              ((x = v[0]),
              (S = v[1]),
              (_ = v[2]),
              (T = v[3]),
              (n = E = v[4]),
              (s = C = v[5]),
              6 === v.length
                ? ((o = Math.sqrt(x * x + S * S)),
                  (a = Math.sqrt(T * T + _ * _)),
                  (l = x || S ? ki(S, x) * Mi : 0),
                  (d = _ || T ? ki(_, T) * Mi + l : 0) &&
                    (a *= Math.abs(Math.cos(d * Oi))),
                  i.svg &&
                    ((n -= m - (m * x + g * _)), (s -= g - (m * S + g * T))))
                : ((R = v[6]),
                  (z = v[7]),
                  (k = v[8]),
                  (A = v[9]),
                  (L = v[10]),
                  (D = v[11]),
                  (n = v[12]),
                  (s = v[13]),
                  (r = v[14]),
                  (c = (b = ki(R, L)) * Mi),
                  b &&
                    ((P = E * (y = Math.cos(-b)) + k * (w = Math.sin(-b))),
                    (M = C * y + A * w),
                    (O = R * y + L * w),
                    (k = E * -w + k * y),
                    (A = C * -w + A * y),
                    (L = R * -w + L * y),
                    (D = z * -w + D * y),
                    (E = P),
                    (C = M),
                    (R = O)),
                  (u = (b = ki(-_, L)) * Mi),
                  b &&
                    ((y = Math.cos(-b)),
                    (D = T * (w = Math.sin(-b)) + D * y),
                    (x = P = x * y - k * w),
                    (S = M = S * y - A * w),
                    (_ = O = _ * y - L * w)),
                  (l = (b = ki(S, x)) * Mi),
                  b &&
                    ((P = x * (y = Math.cos(b)) + S * (w = Math.sin(b))),
                    (M = E * y + C * w),
                    (S = S * y - x * w),
                    (C = C * y - E * w),
                    (x = P),
                    (E = M)),
                  c &&
                    Math.abs(c) + Math.abs(l) > 359.9 &&
                    ((c = l = 0), (u = 180 - u)),
                  (o = ce(Math.sqrt(x * x + S * S + _ * _))),
                  (a = ce(Math.sqrt(C * C + R * R))),
                  (b = ki(E, C)),
                  (d = Math.abs(b) > 2e-4 ? b * Mi : 0),
                  (p = D ? 1 / (D < 0 ? -D : D) : 0)),
              i.svg &&
                ((P = e.getAttribute("transform")),
                (i.forceCSS =
                  e.setAttribute("transform", "") || !Sn(en(e, Vi))),
                P && e.setAttribute("transform", P))),
            Math.abs(d) > 90 &&
              Math.abs(d) < 270 &&
              (F
                ? ((o *= -1),
                  (d += l <= 0 ? 180 : -180),
                  (l += l <= 0 ? 180 : -180))
                : ((a *= -1), (d += d <= 0 ? 180 : -180))),
            (t = t || i.uncache),
            (i.x =
              n -
              ((i.xPercent =
                n &&
                ((!t && i.xPercent) ||
                  (Math.round(e.offsetWidth / 2) === Math.round(-n) ? -50 : 0)))
                ? (e.offsetWidth * i.xPercent) / 100
                : 0) +
              j),
            (i.y =
              s -
              ((i.yPercent =
                s &&
                ((!t && i.yPercent) ||
                  (Math.round(e.offsetHeight / 2) === Math.round(-s)
                    ? -50
                    : 0)))
                ? (e.offsetHeight * i.yPercent) / 100
                : 0) +
              j),
            (i.z = r + j),
            (i.scaleX = ce(o)),
            (i.scaleY = ce(a)),
            (i.rotation = ce(l) + B),
            (i.rotationX = ce(c) + B),
            (i.rotationY = ce(u) + B),
            (i.skewX = d + B),
            (i.skewY = h + B),
            (i.transformPerspective = p + j),
            (i.zOrigin = parseFloat(N.split(" ")[2]) || 0) && (I[Gi] = Pn(N)),
            (i.xOffset = i.yOffset = 0),
            (i.force3D = f.force3D),
            (i.renderTransform = i.svg ? Dn : Ci ? zn : On),
            (i.uncache = 0),
            i
          );
        },
        Pn = function (e) {
          return (e = e.split(" "))[0] + " " + e[1];
        },
        Mn = function (e, t, i) {
          var n = Ye(t);
          return ce(parseFloat(t) + parseFloat(pn(e, "x", i + "px", n))) + n;
        },
        On = function (e, t) {
          ((t.z = "0px"),
            (t.rotationY = t.rotationX = "0deg"),
            (t.force3D = 0),
            zn(e, t));
        },
        kn = "0deg",
        An = "0px",
        Ln = ") ",
        zn = function (e, t) {
          var i = t || this,
            n = i.xPercent,
            s = i.yPercent,
            r = i.x,
            o = i.y,
            a = i.z,
            l = i.rotation,
            c = i.rotationY,
            u = i.rotationX,
            d = i.skewX,
            h = i.skewY,
            p = i.scaleX,
            f = i.scaleY,
            m = i.transformPerspective,
            g = i.force3D,
            v = i.target,
            b = i.zOrigin,
            y = "",
            w = ("auto" === g && e && 1 !== e) || !0 === g;
          if (b && (u !== kn || c !== kn)) {
            var x,
              S = parseFloat(c) * Oi,
              _ = Math.sin(S),
              T = Math.cos(S);
            ((S = parseFloat(u) * Oi),
              (x = Math.cos(S)),
              (r = Mn(v, r, _ * x * -b)),
              (o = Mn(v, o, -Math.sin(S) * -b)),
              (a = Mn(v, a, T * x * -b + b)));
          }
          (m !== An && (y += "perspective(" + m + Ln),
            (n || s) && (y += "translate(" + n + "%, " + s + "%) "),
            (w || r !== An || o !== An || a !== An) &&
              (y +=
                a !== An || w
                  ? "translate3d(" + r + ", " + o + ", " + a + ") "
                  : "translate(" + r + ", " + o + Ln),
            l !== kn && (y += "rotate(" + l + Ln),
            c !== kn && (y += "rotateY(" + c + Ln),
            u !== kn && (y += "rotateX(" + u + Ln),
            (d === kn && h === kn) || (y += "skew(" + d + ", " + h + Ln),
            (1 === p && 1 === f) || (y += "scale(" + p + ", " + f + Ln),
            (v.style[Vi] = y || "translate(0, 0)"));
        },
        Dn = function (e, t) {
          var i,
            n,
            s,
            r,
            o,
            a = t || this,
            l = a.xPercent,
            c = a.yPercent,
            u = a.x,
            d = a.y,
            h = a.rotation,
            p = a.skewX,
            f = a.skewY,
            m = a.scaleX,
            g = a.scaleY,
            v = a.target,
            b = a.xOrigin,
            y = a.yOrigin,
            w = a.xOffset,
            x = a.yOffset,
            S = a.forceCSS,
            _ = parseFloat(u),
            T = parseFloat(d);
          ((h = parseFloat(h)),
            (p = parseFloat(p)),
            (f = parseFloat(f)) && ((p += f = parseFloat(f)), (h += f)),
            h || p
              ? ((h *= Oi),
                (p *= Oi),
                (i = Math.cos(h) * m),
                (n = Math.sin(h) * m),
                (s = Math.sin(h - p) * -g),
                (r = Math.cos(h - p) * g),
                p &&
                  ((f *= Oi),
                  (o = Math.tan(p - f)),
                  (s *= o = Math.sqrt(1 + o * o)),
                  (r *= o),
                  f &&
                    ((o = Math.tan(f)),
                    (i *= o = Math.sqrt(1 + o * o)),
                    (n *= o))),
                (i = ce(i)),
                (n = ce(n)),
                (s = ce(s)),
                (r = ce(r)))
              : ((i = m), (r = g), (n = s = 0)),
            ((_ && !~(u + "").indexOf("px")) ||
              (T && !~(d + "").indexOf("px"))) &&
              ((_ = pn(v, "x", u, "px")), (T = pn(v, "y", d, "px"))),
            (b || y || w || x) &&
              ((_ = ce(_ + b - (b * i + y * s) + w)),
              (T = ce(T + y - (b * n + y * r) + x))),
            (l || c) &&
              ((o = v.getBBox()),
              (_ = ce(_ + (l / 100) * o.width)),
              (T = ce(T + (c / 100) * o.height))),
            (o =
              "matrix(" +
              i +
              "," +
              n +
              "," +
              s +
              "," +
              r +
              "," +
              _ +
              "," +
              T +
              ")"),
            v.setAttribute("transform", o),
            S && (v.style[Vi] = o));
        },
        Rn = function (e, t, i, n, s) {
          var r,
            o,
            a = 360,
            l = T(s),
            c = parseFloat(s) * (l && ~s.indexOf("rad") ? Mi : 1) - n,
            u = n + c + "deg";
          return (
            l &&
              ("short" === (r = s.split("_")[1]) &&
                (c %= a) != c % 180 &&
                (c += c < 0 ? a : -360),
              "cw" === r && c < 0
                ? (c = ((c + 36e9) % a) - ~~(c / a) * a)
                : "ccw" === r &&
                  c > 0 &&
                  (c = ((c - 36e9) % a) - ~~(c / a) * a)),
            (e._pt = o = new ri(e._pt, t, i, n, c, Ii)),
            (o.e = u),
            (o.u = "deg"),
            e._props.push(i),
            o
          );
        },
        In = function (e, t) {
          for (var i in t) e[i] = t[i];
          return e;
        },
        Fn = function (e, t, i) {
          var n,
            s,
            r,
            o,
            a,
            l,
            c,
            u = In({}, i._gsap),
            d = i.style;
          for (s in (u.svg
            ? ((r = i.getAttribute("transform")),
              i.setAttribute("transform", ""),
              (d[Vi] = t),
              (n = Cn(i, 1)),
              cn(i, Vi),
              i.setAttribute("transform", r))
            : ((r = getComputedStyle(i)[Vi]),
              (d[Vi] = t),
              (n = Cn(i, 1)),
              (d[Vi] = r)),
          Pi))
            (r = u[s]) !== (o = n[s]) &&
              "perspective,force3D,transformOrigin,svgOrigin".indexOf(s) < 0 &&
              ((a = Ye(r) !== (c = Ye(o)) ? pn(i, s, r, c) : parseFloat(r)),
              (l = parseFloat(o)),
              (e._pt = new ri(e._pt, n, s, a, l - a, Ri)),
              (e._pt.u = c || 0),
              e._props.push(s));
          In(n, u);
        };
      le("padding,margin,Width,Radius", function (e, t) {
        var i = "Top",
          n = "Right",
          s = "Bottom",
          r = "Left",
          o = (t < 3 ? [i, n, s, r] : [i + r, i + n, s + n, s + r]).map(
            function (i) {
              return t < 2 ? e + i : "border" + i + e;
            },
          );
        yn[t > 1 ? "border" + e : e] = function (e, t, i, n, s) {
          var r, a;
          if (arguments.length < 4)
            return (
              (r = o.map(function (t) {
                return fn(e, t, i);
              })),
              5 === (a = r.join(" ")).split(r[0]).length ? r[0] : a
            );
          ((r = (n + "").split(" ")),
            (a = {}),
            o.forEach(function (e, t) {
              return (a[e] = r[t] = r[t] || r[((t - 1) / 2) | 0]);
            }),
            e.init(t, a, s));
        };
      });
      var jn,
        Bn,
        $n = {
          name: "css",
          register: sn,
          targetTest: function (e) {
            return e.style && e.nodeType;
          },
          init: function (e, t, i, n, s) {
            var r,
              o,
              a,
              l,
              c,
              u,
              d,
              h,
              p,
              m,
              g,
              v,
              b,
              y,
              w,
              x,
              S = this._props,
              _ = e.style,
              E = i.vars.startAt;
            for (d in (Si || sn(),
            (this.styles = this.styles || Ji(e)),
            (x = this.styles.props),
            (this.tween = i),
            t))
              if (
                "autoRound" !== d &&
                ((o = t[d]), !ee[d] || !Bt(d, t, i, n, e, s))
              )
                if (
                  ((c = typeof o),
                  (u = yn[d]),
                  "function" === c && (c = typeof (o = o.call(i, n, e, s))),
                  "string" === c && ~o.indexOf("random(") && (o = nt(o)),
                  u)
                )
                  u(this, e, d, o, i) && (w = 1);
                else if ("--" === d.substr(0, 2))
                  ((r = (getComputedStyle(e).getPropertyValue(d) + "").trim()),
                    (o += ""),
                    (gt.lastIndex = 0),
                    gt.test(r) || ((h = Ye(r)), (p = Ye(o))),
                    p ? h !== p && (r = pn(e, d, r, p) + p) : h && (o += h),
                    this.add(_, "setProperty", r, o, n, s, 0, 0, d),
                    S.push(d),
                    x.push(d, 0, _[d]));
                else if ("undefined" !== c) {
                  if (
                    (E && d in E
                      ? ((r =
                          "function" == typeof E[d]
                            ? E[d].call(i, n, e, s)
                            : E[d]),
                        T(r) && ~r.indexOf("random(") && (r = nt(r)),
                        Ye(r + "") || (r += f.units[d] || Ye(fn(e, d)) || ""),
                        "=" === (r + "").charAt(1) && (r = fn(e, d)))
                      : (r = fn(e, d)),
                    (l = parseFloat(r)),
                    (m =
                      "string" === c &&
                      "=" === o.charAt(1) &&
                      o.substr(0, 2)) && (o = o.substr(2)),
                    (a = parseFloat(o)),
                    d in Di &&
                      ("autoAlpha" === d &&
                        (1 === l &&
                          "hidden" === fn(e, "visibility") &&
                          a &&
                          (l = 0),
                        x.push("visibility", 0, _.visibility),
                        un(
                          this,
                          _,
                          "visibility",
                          l ? "inherit" : "hidden",
                          a ? "inherit" : "hidden",
                          !a,
                        )),
                      "scale" !== d &&
                        "transform" !== d &&
                        ~(d = Di[d]).indexOf(",") &&
                        (d = d.split(",")[0])),
                    (g = d in Pi))
                  )
                    if (
                      (this.styles.save(d),
                      v ||
                        (((b = e._gsap).renderTransform && !t.parseTransform) ||
                          Cn(e, t.parseTransform),
                        (y = !1 !== t.smoothOrigin && b.smooth),
                        ((v = this._pt =
                          new ri(
                            this._pt,
                            _,
                            Vi,
                            0,
                            1,
                            b.renderTransform,
                            b,
                            0,
                            -1,
                          )).dep = 1)),
                      "scale" === d)
                    )
                      ((this._pt = new ri(
                        this._pt,
                        b,
                        "scaleY",
                        b.scaleY,
                        (m ? de(b.scaleY, m + a) : a) - b.scaleY || 0,
                        Ri,
                      )),
                        (this._pt.u = 0),
                        S.push("scaleY", d),
                        (d += "X"));
                    else {
                      if ("transformOrigin" === d) {
                        (x.push(Gi, 0, _[Gi]),
                          (o = vn(o)),
                          b.svg
                            ? En(e, o, 0, y, 0, this)
                            : ((p = parseFloat(o.split(" ")[2]) || 0) !==
                                b.zOrigin &&
                                un(this, b, "zOrigin", b.zOrigin, p),
                              un(this, _, d, Pn(r), Pn(o))));
                        continue;
                      }
                      if ("svgOrigin" === d) {
                        En(e, o, 1, y, 0, this);
                        continue;
                      }
                      if (d in xn) {
                        Rn(this, b, d, l, m ? de(l, m + o) : o);
                        continue;
                      }
                      if ("smoothOrigin" === d) {
                        un(this, b, "smooth", b.smooth, o);
                        continue;
                      }
                      if ("force3D" === d) {
                        b[d] = o;
                        continue;
                      }
                      if ("transform" === d) {
                        Fn(this, o, e);
                        continue;
                      }
                    }
                  else d in _ || (d = nn(d) || d);
                  if (
                    g ||
                    ((a || 0 === a) && (l || 0 === l) && !zi.test(o) && d in _)
                  )
                    (a || (a = 0),
                      (h = (r + "").substr((l + "").length)) !==
                        (p = Ye(o) || (d in f.units ? f.units[d] : h)) &&
                        (l = pn(e, d, r, p)),
                      (this._pt = new ri(
                        this._pt,
                        g ? b : _,
                        d,
                        l,
                        (m ? de(l, m + a) : a) - l,
                        g ||
                          ("px" !== p && "zIndex" !== d) ||
                          !1 === t.autoRound
                          ? Ri
                          : ji,
                      )),
                      (this._pt.u = p || 0),
                      h !== p &&
                        "%" !== p &&
                        ((this._pt.b = r), (this._pt.r = Fi)));
                  else if (d in _) mn.call(this, e, d, r, m ? m + o : o);
                  else if (d in e)
                    this.add(e, d, r || e[d], m ? m + o : o, n, s);
                  else if ("parseTransform" !== d) {
                    W(d, o);
                    continue;
                  }
                  (g || (d in _ ? x.push(d, 0, _[d]) : x.push(d, 1, r || e[d])),
                    S.push(d));
                }
            w && si(this);
          },
          render: function (e, t) {
            if (t.tween._time || !Ei())
              for (var i = t._pt; i; ) (i.r(e, i.d), (i = i._next));
            else t.styles.revert();
          },
          get: fn,
          aliases: Di,
          getSetter: function (e, t, i) {
            var n = Di[t];
            return (
              n && n.indexOf(",") < 0 && (t = n),
              t in Pi && t !== Gi && (e._gsap.x || fn(e, "x"))
                ? i && Ti === i
                  ? "scale" === t
                    ? Wi
                    : qi
                  : (Ti = i || {}) && ("scale" === t ? Xi : Yi)
                : e.style && !P(e.style[t])
                  ? Ni
                  : ~t.indexOf("-")
                    ? Hi
                    : Zt(e, t)
            );
          },
          core: { _removeProperty: cn, _getMatrix: Tn },
        };
      ((bi.utils.checkPrefix = nn),
        (bi.core.getStyleSaver = Ji),
        (Bn = le(
          "x,y,z,scale,scaleX,scaleY,xPercent,yPercent" +
            "," +
            (jn = "rotation,rotationX,rotationY,skewX,skewY") +
            ",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
          function (e) {
            Pi[e] = 1;
          },
        )),
        le(jn, function (e) {
          ((f.units[e] = "deg"), (xn[e] = 1));
        }),
        (Di[Bn[13]] = "x,y,z,scale,scaleX,scaleY,xPercent,yPercent," + jn),
        le(
          "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",
          function (e) {
            var t = e.split(":");
            Di[t[1]] = Bn[t[0]];
          },
        ),
        le(
          "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
          function (e) {
            f.units[e] = "px";
          },
        ),
        bi.registerPlugin($n));
      var Nn = bi.registerPlugin($n) || bi;
      function Hn(e, t) {
        for (var i = 0; i < t.length; i++) {
          var n = t[i];
          ((n.enumerable = n.enumerable || !1),
            (n.configurable = !0),
            "value" in n && (n.writable = !0),
            Object.defineProperty(e, n.key, n));
        }
      }
      Nn.core.Tween;
      var qn,
        Wn,
        Xn,
        Yn,
        Vn,
        Gn,
        Un,
        Zn,
        Kn,
        Jn,
        Qn,
        es,
        ts,
        is = function () {
          return (
            qn ||
            ("undefined" != typeof window &&
              (qn = window.gsap) &&
              qn.registerPlugin &&
              qn)
          );
        },
        ns = 1,
        ss = [],
        rs = [],
        os = [],
        as = Date.now,
        ls = function (e, t) {
          return t;
        },
        cs = function (e, t) {
          return ~os.indexOf(e) && os[os.indexOf(e) + 1][t];
        },
        us = function (e) {
          return !!~Jn.indexOf(e);
        },
        ds = function (e, t, i, n, s) {
          return e.addEventListener(t, i, { passive: !n, capture: !!s });
        },
        hs = function (e, t, i, n) {
          return e.removeEventListener(t, i, !!n);
        },
        ps = "scrollLeft",
        fs = "scrollTop",
        ms = function () {
          return (Qn && Qn.isPressed) || rs.cache++;
        },
        gs = function (e, t) {
          var i = function i(n) {
            if (n || 0 === n) {
              ns && (Xn.history.scrollRestoration = "manual");
              var s = Qn && Qn.isPressed;
              ((n = i.v = Math.round(n) || (Qn && Qn.iOS ? 1 : 0)),
                e(n),
                (i.cacheID = rs.cache),
                s && ls("ss", n));
            } else
              (t || rs.cache !== i.cacheID || ls("ref")) &&
                ((i.cacheID = rs.cache), (i.v = e()));
            return i.v + i.offset;
          };
          return ((i.offset = 0), e && i);
        },
        vs = {
          s: ps,
          p: "left",
          p2: "Left",
          os: "right",
          os2: "Right",
          d: "width",
          d2: "Width",
          a: "x",
          sc: gs(function (e) {
            return arguments.length
              ? Xn.scrollTo(e, bs.sc())
              : Xn.pageXOffset || Yn[ps] || Vn[ps] || Gn[ps] || 0;
          }),
        },
        bs = {
          s: fs,
          p: "top",
          p2: "Top",
          os: "bottom",
          os2: "Bottom",
          d: "height",
          d2: "Height",
          a: "y",
          op: vs,
          sc: gs(function (e) {
            return arguments.length
              ? Xn.scrollTo(vs.sc(), e)
              : Xn.pageYOffset || Yn[fs] || Vn[fs] || Gn[fs] || 0;
          }),
        },
        ys = function (e, t) {
          return (
            ((t && t._ctx && t._ctx.selector) || qn.utils.toArray)(e)[0] ||
            ("string" == typeof e && !1 !== qn.config().nullTargetWarn
              ? console.warn("Element not found:", e)
              : null)
          );
        },
        ws = function (e, t) {
          var i = t.s,
            n = t.sc;
          us(e) && (e = Yn.scrollingElement || Vn);
          var s = rs.indexOf(e),
            r = n === bs.sc ? 1 : 2;
          (!~s && (s = rs.push(e) - 1), rs[s + r] || ds(e, "scroll", ms));
          var o = rs[s + r],
            a =
              o ||
              (rs[s + r] =
                gs(cs(e, i), !0) ||
                (us(e)
                  ? n
                  : gs(function (t) {
                      return arguments.length ? (e[i] = t) : e[i];
                    })));
          return (
            (a.target = e),
            o || (a.smooth = "smooth" === qn.getProperty(e, "scrollBehavior")),
            a
          );
        },
        xs = function (e, t, i) {
          var n = e,
            s = e,
            r = as(),
            o = r,
            a = t || 50,
            l = Math.max(500, 3 * a),
            c = function (e, t) {
              var l = as();
              t || l - r > a
                ? ((s = n), (n = e), (o = r), (r = l))
                : i
                  ? (n += e)
                  : (n = s + ((e - s) / (l - o)) * (r - o));
            };
          return {
            update: c,
            reset: function () {
              ((s = n = i ? 0 : n), (o = r = 0));
            },
            getVelocity: function (e) {
              var t = o,
                a = s,
                u = as();
              return (
                (e || 0 === e) && e !== n && c(e),
                r === o || u - o > l
                  ? 0
                  : ((n + (i ? a : -a)) / ((i ? u : r) - t)) * 1e3
              );
            },
          };
        },
        Ss = function (e, t) {
          return (
            t && !e._gsapAllow && e.preventDefault(),
            e.changedTouches ? e.changedTouches[0] : e
          );
        },
        _s = function (e) {
          var t = Math.max.apply(Math, e),
            i = Math.min.apply(Math, e);
          return Math.abs(t) >= Math.abs(i) ? t : i;
        },
        Ts = function () {
          (Kn = qn.core.globals().ScrollTrigger) &&
            Kn.core &&
            (function () {
              var e = Kn.core,
                t = e.bridge || {},
                i = e._scrollers,
                n = e._proxies;
              (i.push.apply(i, rs),
                n.push.apply(n, os),
                (rs = i),
                (os = n),
                (ls = function (e, i) {
                  return t[e](i);
                }));
            })();
        },
        Es = function (e) {
          return (
            (qn = e || is()) &&
              "undefined" != typeof document &&
              document.body &&
              ((Xn = window),
              (Yn = document),
              (Vn = Yn.documentElement),
              (Gn = Yn.body),
              (Jn = [Xn, Yn, Vn, Gn]),
              qn.utils.clamp,
              (ts = qn.core.context || function () {}),
              (Zn = "onpointerenter" in Gn ? "pointer" : "mouse"),
              (Un = Cs.isTouch =
                Xn.matchMedia &&
                Xn.matchMedia("(hover: none), (pointer: coarse)").matches
                  ? 1
                  : "ontouchstart" in Xn ||
                      navigator.maxTouchPoints > 0 ||
                      navigator.msMaxTouchPoints > 0
                    ? 2
                    : 0),
              (es = Cs.eventTypes =
                (
                  "ontouchstart" in Vn
                    ? "touchstart,touchmove,touchcancel,touchend"
                    : "onpointerdown" in Vn
                      ? "pointerdown,pointermove,pointercancel,pointerup"
                      : "mousedown,mousemove,mouseup,mouseup"
                ).split(",")),
              setTimeout(function () {
                return (ns = 0);
              }, 500),
              Ts(),
              (Wn = 1)),
            Wn
          );
        };
      ((vs.op = bs), (rs.cache = 0));
      var Cs = (function () {
        function e(e) {
          this.init(e);
        }
        var t, i;
        return (
          (e.prototype.init = function (e) {
            (Wn ||
              Es(qn) ||
              console.warn("Please gsap.registerPlugin(Observer)"),
              Kn || Ts());
            var t = e.tolerance,
              i = e.dragMinimum,
              n = e.type,
              s = e.target,
              r = e.lineHeight,
              o = e.debounce,
              a = e.preventDefault,
              l = e.onStop,
              c = e.onStopDelay,
              u = e.ignore,
              d = e.wheelSpeed,
              h = e.event,
              p = e.onDragStart,
              f = e.onDragEnd,
              m = e.onDrag,
              g = e.onPress,
              v = e.onRelease,
              b = e.onRight,
              y = e.onLeft,
              w = e.onUp,
              x = e.onDown,
              S = e.onChangeX,
              _ = e.onChangeY,
              T = e.onChange,
              E = e.onToggleX,
              C = e.onToggleY,
              P = e.onHover,
              M = e.onHoverEnd,
              O = e.onMove,
              k = e.ignoreCheck,
              A = e.isNormalizer,
              L = e.onGestureStart,
              z = e.onGestureEnd,
              D = e.onWheel,
              R = e.onEnable,
              I = e.onDisable,
              F = e.onClick,
              j = e.scrollSpeed,
              B = e.capture,
              $ = e.allowClicks,
              N = e.lockAxis,
              H = e.onLockAxis;
            ((this.target = s = ys(s) || Vn),
              (this.vars = e),
              u && (u = qn.utils.toArray(u)),
              (t = t || 1e-9),
              (i = i || 0),
              (d = d || 1),
              (j = j || 1),
              (n = n || "wheel,touch,pointer"),
              (o = !1 !== o),
              r || (r = parseFloat(Xn.getComputedStyle(Gn).lineHeight) || 22));
            var q,
              W,
              X,
              Y,
              V,
              G,
              U,
              Z = this,
              K = 0,
              J = 0,
              Q = ws(s, vs),
              ee = ws(s, bs),
              te = Q(),
              ie = ee(),
              ne =
                ~n.indexOf("touch") &&
                !~n.indexOf("pointer") &&
                "pointerdown" === es[0],
              se = us(s),
              re = s.ownerDocument || Yn,
              oe = [0, 0, 0],
              ae = [0, 0, 0],
              le = 0,
              ce = function () {
                return (le = as());
              },
              ue = function (e, t) {
                return (
                  ((Z.event = e) && u && ~u.indexOf(e.target)) ||
                  (t && ne && "touch" !== e.pointerType) ||
                  (k && k(e, t))
                );
              },
              de = function () {
                var e = (Z.deltaX = _s(oe)),
                  i = (Z.deltaY = _s(ae)),
                  n = Math.abs(e) >= t,
                  s = Math.abs(i) >= t;
                (T && (n || s) && T(Z, e, i, oe, ae),
                  n &&
                    (b && Z.deltaX > 0 && b(Z),
                    y && Z.deltaX < 0 && y(Z),
                    S && S(Z),
                    E && Z.deltaX < 0 != K < 0 && E(Z),
                    (K = Z.deltaX),
                    (oe[0] = oe[1] = oe[2] = 0)),
                  s &&
                    (x && Z.deltaY > 0 && x(Z),
                    w && Z.deltaY < 0 && w(Z),
                    _ && _(Z),
                    C && Z.deltaY < 0 != J < 0 && C(Z),
                    (J = Z.deltaY),
                    (ae[0] = ae[1] = ae[2] = 0)),
                  (Y || X) && (O && O(Z), X && (m(Z), (X = !1)), (Y = !1)),
                  G && !(G = !1) && H && H(Z),
                  V && (D(Z), (V = !1)),
                  (q = 0));
              },
              he = function (e, t, i) {
                ((oe[i] += e),
                  (ae[i] += t),
                  Z._vx.update(e),
                  Z._vy.update(t),
                  o ? q || (q = requestAnimationFrame(de)) : de());
              },
              pe = function (e, t) {
                (N &&
                  !U &&
                  ((Z.axis = U = Math.abs(e) > Math.abs(t) ? "x" : "y"),
                  (G = !0)),
                  "y" !== U && ((oe[2] += e), Z._vx.update(e, !0)),
                  "x" !== U && ((ae[2] += t), Z._vy.update(t, !0)),
                  o ? q || (q = requestAnimationFrame(de)) : de());
              },
              fe = function (e) {
                if (!ue(e, 1)) {
                  var t = (e = Ss(e, a)).clientX,
                    n = e.clientY,
                    s = t - Z.x,
                    r = n - Z.y,
                    o = Z.isDragging;
                  ((Z.x = t),
                    (Z.y = n),
                    (o ||
                      Math.abs(Z.startX - t) >= i ||
                      Math.abs(Z.startY - n) >= i) &&
                      (m && (X = !0),
                      o || (Z.isDragging = !0),
                      pe(s, r),
                      o || (p && p(Z))));
                }
              },
              me = (Z.onPress = function (e) {
                ue(e, 1) ||
                  (e && e.button) ||
                  ((Z.axis = U = null),
                  W.pause(),
                  (Z.isPressed = !0),
                  (e = Ss(e)),
                  (K = J = 0),
                  (Z.startX = Z.x = e.clientX),
                  (Z.startY = Z.y = e.clientY),
                  Z._vx.reset(),
                  Z._vy.reset(),
                  ds(A ? s : re, es[1], fe, a, !0),
                  (Z.deltaX = Z.deltaY = 0),
                  g && g(Z));
              }),
              ge = (Z.onRelease = function (e) {
                if (!ue(e, 1)) {
                  hs(A ? s : re, es[1], fe, !0);
                  var t = !isNaN(Z.y - Z.startY),
                    i =
                      Z.isDragging &&
                      (Math.abs(Z.x - Z.startX) > 3 ||
                        Math.abs(Z.y - Z.startY) > 3),
                    n = Ss(e);
                  (!i &&
                    t &&
                    (Z._vx.reset(),
                    Z._vy.reset(),
                    a &&
                      $ &&
                      qn.delayedCall(0.08, function () {
                        if (as() - le > 300 && !e.defaultPrevented)
                          if (e.target.click) e.target.click();
                          else if (re.createEvent) {
                            var t = re.createEvent("MouseEvents");
                            (t.initMouseEvent(
                              "click",
                              !0,
                              !0,
                              Xn,
                              1,
                              n.screenX,
                              n.screenY,
                              n.clientX,
                              n.clientY,
                              !1,
                              !1,
                              !1,
                              !1,
                              0,
                              null,
                            ),
                              e.target.dispatchEvent(t));
                          }
                      })),
                    (Z.isDragging = Z.isGesturing = Z.isPressed = !1),
                    l && !A && W.restart(!0),
                    f && i && f(Z),
                    v && v(Z, i));
                }
              }),
              ve = function (e) {
                return (
                  e.touches &&
                  e.touches.length > 1 &&
                  (Z.isGesturing = !0) &&
                  L(e, Z.isDragging)
                );
              },
              be = function () {
                return (Z.isGesturing = !1) || z(Z);
              },
              ye = function (e) {
                if (!ue(e)) {
                  var t = Q(),
                    i = ee();
                  (he((t - te) * j, (i - ie) * j, 1),
                    (te = t),
                    (ie = i),
                    l && W.restart(!0));
                }
              },
              we = function (e) {
                if (!ue(e)) {
                  ((e = Ss(e, a)), D && (V = !0));
                  var t =
                    (1 === e.deltaMode
                      ? r
                      : 2 === e.deltaMode
                        ? Xn.innerHeight
                        : 1) * d;
                  (he(e.deltaX * t, e.deltaY * t, 0), l && !A && W.restart(!0));
                }
              },
              xe = function (e) {
                if (!ue(e)) {
                  var t = e.clientX,
                    i = e.clientY,
                    n = t - Z.x,
                    s = i - Z.y;
                  ((Z.x = t), (Z.y = i), (Y = !0), (n || s) && pe(n, s));
                }
              },
              Se = function (e) {
                ((Z.event = e), P(Z));
              },
              _e = function (e) {
                ((Z.event = e), M(Z));
              },
              Te = function (e) {
                return ue(e) || (Ss(e, a) && F(Z));
              };
            ((W = Z._dc =
              qn
                .delayedCall(c || 0.25, function () {
                  (Z._vx.reset(), Z._vy.reset(), W.pause(), l && l(Z));
                })
                .pause()),
              (Z.deltaX = Z.deltaY = 0),
              (Z._vx = xs(0, 50, !0)),
              (Z._vy = xs(0, 50, !0)),
              (Z.scrollX = Q),
              (Z.scrollY = ee),
              (Z.isDragging = Z.isGesturing = Z.isPressed = !1),
              ts(this),
              (Z.enable = function (e) {
                return (
                  Z.isEnabled ||
                    (ds(se ? re : s, "scroll", ms),
                    n.indexOf("scroll") >= 0 &&
                      ds(se ? re : s, "scroll", ye, a, B),
                    n.indexOf("wheel") >= 0 && ds(s, "wheel", we, a, B),
                    ((n.indexOf("touch") >= 0 && Un) ||
                      n.indexOf("pointer") >= 0) &&
                      (ds(s, es[0], me, a, B),
                      ds(re, es[2], ge),
                      ds(re, es[3], ge),
                      $ && ds(s, "click", ce, !1, !0),
                      F && ds(s, "click", Te),
                      L && ds(re, "gesturestart", ve),
                      z && ds(re, "gestureend", be),
                      P && ds(s, Zn + "enter", Se),
                      M && ds(s, Zn + "leave", _e),
                      O && ds(s, Zn + "move", xe)),
                    (Z.isEnabled = !0),
                    e && e.type && me(e),
                    R && R(Z)),
                  Z
                );
              }),
              (Z.disable = function () {
                Z.isEnabled &&
                  (ss.filter(function (e) {
                    return e !== Z && us(e.target);
                  }).length || hs(se ? re : s, "scroll", ms),
                  Z.isPressed &&
                    (Z._vx.reset(),
                    Z._vy.reset(),
                    hs(A ? s : re, es[1], fe, !0)),
                  hs(se ? re : s, "scroll", ye, B),
                  hs(s, "wheel", we, B),
                  hs(s, es[0], me, B),
                  hs(re, es[2], ge),
                  hs(re, es[3], ge),
                  hs(s, "click", ce, !0),
                  hs(s, "click", Te),
                  hs(re, "gesturestart", ve),
                  hs(re, "gestureend", be),
                  hs(s, Zn + "enter", Se),
                  hs(s, Zn + "leave", _e),
                  hs(s, Zn + "move", xe),
                  (Z.isEnabled = Z.isPressed = Z.isDragging = !1),
                  I && I(Z));
              }),
              (Z.kill = Z.revert =
                function () {
                  Z.disable();
                  var e = ss.indexOf(Z);
                  (e >= 0 && ss.splice(e, 1), Qn === Z && (Qn = 0));
                }),
              ss.push(Z),
              A && us(s) && (Qn = Z),
              Z.enable(h));
          }),
          (t = e),
          (i = [
            {
              key: "velocityX",
              get: function () {
                return this._vx.getVelocity();
              },
            },
            {
              key: "velocityY",
              get: function () {
                return this._vy.getVelocity();
              },
            },
          ]) && Hn(t.prototype, i),
          e
        );
      })();
      ((Cs.version = "3.12.2"),
        (Cs.create = function (e) {
          return new Cs(e);
        }),
        (Cs.register = Es),
        (Cs.getAll = function () {
          return ss.slice();
        }),
        (Cs.getById = function (e) {
          return ss.filter(function (t) {
            return t.vars.id === e;
          })[0];
        }),
        is() && qn.registerPlugin(Cs));
      var Ps,
        Ms,
        Os,
        ks,
        As,
        Ls,
        zs,
        Ds,
        Rs,
        Is,
        Fs,
        js,
        Bs,
        $s,
        Ns,
        Hs,
        qs,
        Ws,
        Xs,
        Ys,
        Vs,
        Gs,
        Us,
        Zs,
        Ks,
        Js,
        Qs,
        er,
        tr,
        ir,
        nr,
        sr,
        rr,
        or,
        ar,
        lr,
        cr = 1,
        ur = Date.now,
        dr = ur(),
        hr = 0,
        pr = 0,
        fr = function (e, t, i) {
          var n =
            Mr(e) && ("clamp(" === e.substr(0, 6) || e.indexOf("max") > -1);
          return (
            (i["_" + t + "Clamp"] = n),
            n ? e.substr(6, e.length - 7) : e
          );
        },
        mr = function (e, t) {
          return !t || (Mr(e) && "clamp(" === e.substr(0, 6))
            ? e
            : "clamp(" + e + ")";
        },
        gr = function e() {
          return pr && requestAnimationFrame(e);
        },
        vr = function () {
          return ($s = 1);
        },
        br = function () {
          return ($s = 0);
        },
        yr = function (e) {
          return e;
        },
        wr = function (e) {
          return Math.round(1e5 * e) / 1e5 || 0;
        },
        xr = function () {
          return "undefined" != typeof window;
        },
        Sr = function () {
          return Ps || (xr() && (Ps = window.gsap) && Ps.registerPlugin && Ps);
        },
        _r = function (e) {
          return !!~zs.indexOf(e);
        },
        Tr = function (e) {
          return (
            ("Height" === e ? nr : Os["inner" + e]) ||
            As["client" + e] ||
            Ls["client" + e]
          );
        },
        Er = function (e) {
          return (
            cs(e, "getBoundingClientRect") ||
            (_r(e)
              ? function () {
                  return ((jo.width = Os.innerWidth), (jo.height = nr), jo);
                }
              : function () {
                  return Kr(e);
                })
          );
        },
        Cr = function (e, t) {
          var i = t.s,
            n = t.d2,
            s = t.d,
            r = t.a;
          return Math.max(
            0,
            (i = "scroll" + n) && (r = cs(e, i))
              ? r() - Er(e)()[s]
              : _r(e)
                ? (As[i] || Ls[i]) - Tr(n)
                : e[i] - e["offset" + n],
          );
        },
        Pr = function (e, t) {
          for (var i = 0; i < Xs.length; i += 3)
            (!t || ~t.indexOf(Xs[i + 1])) && e(Xs[i], Xs[i + 1], Xs[i + 2]);
        },
        Mr = function (e) {
          return "string" == typeof e;
        },
        Or = function (e) {
          return "function" == typeof e;
        },
        kr = function (e) {
          return "number" == typeof e;
        },
        Ar = function (e) {
          return "object" == typeof e;
        },
        Lr = function (e, t, i) {
          return e && e.progress(t ? 0 : 1) && i && e.pause();
        },
        zr = function (e, t) {
          if (e.enabled) {
            var i = t(e);
            i && i.totalTime && (e.callbackAnimation = i);
          }
        },
        Dr = Math.abs,
        Rr = "left",
        Ir = "right",
        Fr = "bottom",
        jr = "width",
        Br = "height",
        $r = "Right",
        Nr = "Left",
        Hr = "Top",
        qr = "Bottom",
        Wr = "padding",
        Xr = "margin",
        Yr = "Width",
        Vr = "Height",
        Gr = "px",
        Ur = function (e) {
          return Os.getComputedStyle(e);
        },
        Zr = function (e, t) {
          for (var i in t) i in e || (e[i] = t[i]);
          return e;
        },
        Kr = function (e, t) {
          var i =
              t &&
              "matrix(1, 0, 0, 1, 0, 0)" !== Ur(e)[Ns] &&
              Ps.to(e, {
                x: 0,
                y: 0,
                xPercent: 0,
                yPercent: 0,
                rotation: 0,
                rotationX: 0,
                rotationY: 0,
                scale: 1,
                skewX: 0,
                skewY: 0,
              }).progress(1),
            n = e.getBoundingClientRect();
          return (i && i.progress(0).kill(), n);
        },
        Jr = function (e, t) {
          var i = t.d2;
          return e["offset" + i] || e["client" + i] || 0;
        },
        Qr = function (e) {
          var t,
            i = [],
            n = e.labels,
            s = e.duration();
          for (t in n) i.push(n[t] / s);
          return i;
        },
        eo = function (e) {
          var t = Ps.utils.snap(e),
            i =
              Array.isArray(e) &&
              e.slice(0).sort(function (e, t) {
                return e - t;
              });
          return i
            ? function (e, n, s) {
                var r;
                if ((void 0 === s && (s = 0.001), !n)) return t(e);
                if (n > 0) {
                  for (e -= s, r = 0; r < i.length; r++)
                    if (i[r] >= e) return i[r];
                  return i[r - 1];
                }
                for (r = i.length, e += s; r--; ) if (i[r] <= e) return i[r];
                return i[0];
              }
            : function (i, n, s) {
                void 0 === s && (s = 0.001);
                var r = t(i);
                return !n || Math.abs(r - i) < s || r - i < 0 == n < 0
                  ? r
                  : t(n < 0 ? i - e : i + e);
              };
        },
        to = function (e, t, i, n) {
          return i.split(",").forEach(function (i) {
            return e(t, i, n);
          });
        },
        io = function (e, t, i, n, s) {
          return e.addEventListener(t, i, { passive: !n, capture: !!s });
        },
        no = function (e, t, i, n) {
          return e.removeEventListener(t, i, !!n);
        },
        so = function (e, t, i) {
          (i = i && i.wheelHandler) && (e(t, "wheel", i), e(t, "touchmove", i));
        },
        ro = {
          startColor: "green",
          endColor: "red",
          indent: 0,
          fontSize: "16px",
          fontWeight: "normal",
        },
        oo = { toggleActions: "play", anticipatePin: 0 },
        ao = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
        lo = function (e, t) {
          if (Mr(e)) {
            var i = e.indexOf("="),
              n = ~i ? +(e.charAt(i - 1) + 1) * parseFloat(e.substr(i + 1)) : 0;
            (~i &&
              (e.indexOf("%") > i && (n *= t / 100), (e = e.substr(0, i - 1))),
              (e =
                n +
                (e in ao
                  ? ao[e] * t
                  : ~e.indexOf("%")
                    ? (parseFloat(e) * t) / 100
                    : parseFloat(e) || 0)));
          }
          return e;
        },
        co = function (e, t, i, n, s, r, o, a) {
          var l = s.startColor,
            c = s.endColor,
            u = s.fontSize,
            d = s.indent,
            h = s.fontWeight,
            p = ks.createElement("div"),
            f = _r(i) || "fixed" === cs(i, "pinType"),
            m = -1 !== e.indexOf("scroller"),
            g = f ? Ls : i,
            v = -1 !== e.indexOf("start"),
            b = v ? l : c,
            y =
              "border-color:" +
              b +
              ";font-size:" +
              u +
              ";color:" +
              b +
              ";font-weight:" +
              h +
              ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
          return (
            (y += "position:" + ((m || a) && f ? "fixed;" : "absolute;")),
            (m || a || !f) &&
              (y += (n === bs ? Ir : Fr) + ":" + (r + parseFloat(d)) + "px;"),
            o &&
              (y +=
                "box-sizing:border-box;text-align:left;width:" +
                o.offsetWidth +
                "px;"),
            (p._isStart = v),
            p.setAttribute(
              "class",
              "gsap-marker-" + e + (t ? " marker-" + t : ""),
            ),
            (p.style.cssText = y),
            (p.innerText = t || 0 === t ? e + "-" + t : e),
            g.children[0] ? g.insertBefore(p, g.children[0]) : g.appendChild(p),
            (p._offset = p["offset" + n.op.d2]),
            uo(p, 0, n, v),
            p
          );
        },
        uo = function (e, t, i, n) {
          var s = { display: "block" },
            r = i[n ? "os2" : "p2"],
            o = i[n ? "p2" : "os2"];
          ((e._isFlipped = n),
            (s[i.a + "Percent"] = n ? -100 : 0),
            (s[i.a] = n ? "1px" : 0),
            (s["border" + r + Yr] = 1),
            (s["border" + o + Yr] = 0),
            (s[i.p] = t + "px"),
            Ps.set(e, s));
        },
        ho = [],
        po = {},
        fo = function () {
          return ur() - hr > 34 && (rr || (rr = requestAnimationFrame(Ao)));
        },
        mo = function () {
          (!Us || !Us.isPressed || Us.startX > Ls.clientWidth) &&
            (rs.cache++,
            Us ? rr || (rr = requestAnimationFrame(Ao)) : Ao(),
            hr || xo("scrollStart"),
            (hr = ur()));
        },
        go = function () {
          ((Js = Os.innerWidth), (Ks = Os.innerHeight));
        },
        vo = function () {
          (rs.cache++,
            !Bs &&
              !Gs &&
              !ks.fullscreenElement &&
              !ks.webkitFullscreenElement &&
              (!Zs ||
                Js !== Os.innerWidth ||
                Math.abs(Os.innerHeight - Ks) > 0.25 * Os.innerHeight) &&
              Ds.restart(!0));
        },
        bo = {},
        yo = [],
        wo = function e() {
          return no(Xo, "scrollEnd", e) || Mo(!0);
        },
        xo = function (e) {
          return (
            (bo[e] &&
              bo[e].map(function (e) {
                return e();
              })) ||
            yo
          );
        },
        So = [],
        _o = function (e) {
          for (var t = 0; t < So.length; t += 5)
            (!e || (So[t + 4] && So[t + 4].query === e)) &&
              ((So[t].style.cssText = So[t + 1]),
              So[t].getBBox && So[t].setAttribute("transform", So[t + 2] || ""),
              (So[t + 3].uncache = 1));
        },
        To = function (e, t) {
          var i;
          for (Hs = 0; Hs < ho.length; Hs++)
            !(i = ho[Hs]) ||
              (t && i._ctx !== t) ||
              (e ? i.kill(1) : i.revert(!0, !0));
          (t && _o(t), t || xo("revert"));
        },
        Eo = function (e, t) {
          (rs.cache++,
            (t || !or) &&
              rs.forEach(function (e) {
                return Or(e) && e.cacheID++ && (e.rec = 0);
              }),
            Mr(e) && (Os.history.scrollRestoration = tr = e));
        },
        Co = 0,
        Po = function () {
          (Ls.appendChild(ir),
            (nr = ir.offsetHeight || Os.innerHeight),
            Ls.removeChild(ir));
        },
        Mo = function (e, t) {
          if (!hr || e) {
            (Po(),
              (or = Xo.isRefreshing = !0),
              rs.forEach(function (e) {
                return Or(e) && ++e.cacheID && (e.rec = e());
              }));
            var i = xo("refreshInit");
            (Ys && Xo.sort(),
              t || To(),
              rs.forEach(function (e) {
                Or(e) &&
                  (e.smooth && (e.target.style.scrollBehavior = "auto"), e(0));
              }),
              ho.slice(0).forEach(function (e) {
                return e.refresh();
              }),
              ho.forEach(function (e, t) {
                if (e._subPinOffset && e.pin) {
                  var i = e.vars.horizontal ? "offsetWidth" : "offsetHeight",
                    n = e.pin[i];
                  (e.revert(!0, 1),
                    e.adjustPinSpacing(e.pin[i] - n),
                    e.refresh());
                }
              }),
              ho.forEach(function (e) {
                var t = Cr(e.scroller, e._dir);
                ("max" === e.vars.end || (e._endClamp && e.end > t)) &&
                  e.setPositions(e.start, Math.max(e.start + 1, t), !0);
              }),
              i.forEach(function (e) {
                return e && e.render && e.render(-1);
              }),
              rs.forEach(function (e) {
                Or(e) &&
                  (e.smooth &&
                    requestAnimationFrame(function () {
                      return (e.target.style.scrollBehavior = "smooth");
                    }),
                  e.rec && e(e.rec));
              }),
              Eo(tr, 1),
              Ds.pause(),
              Co++,
              (or = 2),
              Ao(2),
              ho.forEach(function (e) {
                return Or(e.vars.onRefresh) && e.vars.onRefresh(e);
              }),
              (or = Xo.isRefreshing = !1),
              xo("refresh"));
          } else io(Xo, "scrollEnd", wo);
        },
        Oo = 0,
        ko = 1,
        Ao = function (e) {
          if (!or || 2 === e) {
            ((Xo.isUpdating = !0), lr && lr.update(0));
            var t = ho.length,
              i = ur(),
              n = i - dr >= 50,
              s = t && ho[0].scroll();
            if (
              ((ko = Oo > s ? -1 : 1),
              or || (Oo = s),
              n &&
                (hr && !$s && i - hr > 200 && ((hr = 0), xo("scrollEnd")),
                (Fs = dr),
                (dr = i)),
              ko < 0)
            ) {
              for (Hs = t; Hs-- > 0; ) ho[Hs] && ho[Hs].update(0, n);
              ko = 1;
            } else for (Hs = 0; Hs < t; Hs++) ho[Hs] && ho[Hs].update(0, n);
            Xo.isUpdating = !1;
          }
          rr = 0;
        },
        Lo = [
          Rr,
          "top",
          Fr,
          Ir,
          Xr + qr,
          Xr + $r,
          Xr + Hr,
          Xr + Nr,
          "display",
          "flexShrink",
          "float",
          "zIndex",
          "gridColumnStart",
          "gridColumnEnd",
          "gridRowStart",
          "gridRowEnd",
          "gridArea",
          "justifySelf",
          "alignSelf",
          "placeSelf",
          "order",
        ],
        zo = Lo.concat([
          jr,
          Br,
          "boxSizing",
          "max" + Yr,
          "max" + Vr,
          "position",
          Xr,
          Wr,
          Wr + Hr,
          Wr + $r,
          Wr + qr,
          Wr + Nr,
        ]),
        Do = function (e, t, i, n) {
          if (!e._gsap.swappedIn) {
            for (var s, r = Lo.length, o = t.style, a = e.style; r--; )
              o[(s = Lo[r])] = i[s];
            ((o.position = "absolute" === i.position ? "absolute" : "relative"),
              "inline" === i.display && (o.display = "inline-block"),
              (a[Fr] = a[Ir] = "auto"),
              (o.flexBasis = i.flexBasis || "auto"),
              (o.overflow = "visible"),
              (o.boxSizing = "border-box"),
              (o[jr] = Jr(e, vs) + Gr),
              (o[Br] = Jr(e, bs) + Gr),
              (o[Wr] = a[Xr] = a.top = a[Rr] = "0"),
              Io(n),
              (a[jr] = a["max" + Yr] = i[jr]),
              (a[Br] = a["max" + Vr] = i[Br]),
              (a[Wr] = i[Wr]),
              e.parentNode !== t &&
                (e.parentNode.insertBefore(t, e), t.appendChild(e)),
              (e._gsap.swappedIn = !0));
          }
        },
        Ro = /([A-Z])/g,
        Io = function (e) {
          if (e) {
            var t,
              i,
              n = e.t.style,
              s = e.length,
              r = 0;
            for (
              (e.t._gsap || Ps.core.getCache(e.t)).uncache = 1;
              r < s;
              r += 2
            )
              ((i = e[r + 1]),
                (t = e[r]),
                i
                  ? (n[t] = i)
                  : n[t] &&
                    n.removeProperty(t.replace(Ro, "-$1").toLowerCase()));
          }
        },
        Fo = function (e) {
          for (var t = zo.length, i = e.style, n = [], s = 0; s < t; s++)
            n.push(zo[s], i[zo[s]]);
          return ((n.t = e), n);
        },
        jo = { left: 0, top: 0 },
        Bo = function (e, t, i, n, s, r, o, a, l, c, u, d, h, p) {
          (Or(e) && (e = e(a)),
            Mr(e) &&
              "max" === e.substr(0, 3) &&
              (e = d + ("=" === e.charAt(4) ? lo("0" + e.substr(3), i) : 0)));
          var f,
            m,
            g,
            v = h ? h.time() : 0;
          if ((h && h.seek(0), isNaN(e) || (e = +e), kr(e)))
            (h &&
              (e = Ps.utils.mapRange(
                h.scrollTrigger.start,
                h.scrollTrigger.end,
                0,
                d,
                e,
              )),
              o && uo(o, i, n, !0));
          else {
            Or(t) && (t = t(a));
            var b,
              y,
              w,
              x,
              S = (e || "0").split(" ");
            ((g = ys(t, a) || Ls),
              ((b = Kr(g) || {}) && (b.left || b.top)) ||
                "none" !== Ur(g).display ||
                ((x = g.style.display),
                (g.style.display = "block"),
                (b = Kr(g)),
                x ? (g.style.display = x) : g.style.removeProperty("display")),
              (y = lo(S[0], b[n.d])),
              (w = lo(S[1] || "0", i)),
              (e = b[n.p] - l[n.p] - c + y + s - w),
              o && uo(o, w, n, i - w < 20 || (o._isStart && w > 20)),
              (i -= i - w));
          }
          if ((p && ((a[p] = e || -0.001), e < 0 && (e = 0)), r)) {
            var _ = e + i,
              T = r._isStart;
            ((f = "scroll" + n.d2),
              uo(
                r,
                _,
                n,
                (T && _ > 20) ||
                  (!T &&
                    (u ? Math.max(Ls[f], As[f]) : r.parentNode[f]) <= _ + 1),
              ),
              u &&
                ((l = Kr(o)),
                u && (r.style[n.op.p] = l[n.op.p] - n.op.m - r._offset + Gr)));
          }
          return (
            h &&
              g &&
              ((f = Kr(g)),
              h.seek(d),
              (m = Kr(g)),
              (h._caScrollDist = f[n.p] - m[n.p]),
              (e = (e / h._caScrollDist) * d)),
            h && h.seek(v),
            h ? e : Math.round(e)
          );
        },
        $o = /(webkit|moz|length|cssText|inset)/i,
        No = function (e, t, i, n) {
          if (e.parentNode !== t) {
            var s,
              r,
              o = e.style;
            if (t === Ls) {
              for (s in ((e._stOrig = o.cssText), (r = Ur(e))))
                +s ||
                  $o.test(s) ||
                  !r[s] ||
                  "string" != typeof o[s] ||
                  "0" === s ||
                  (o[s] = r[s]);
              ((o.top = i), (o.left = n));
            } else o.cssText = e._stOrig;
            ((Ps.core.getCache(e).uncache = 1), t.appendChild(e));
          }
        },
        Ho = function (e, t, i) {
          var n = t,
            s = n;
          return function (t) {
            var r = Math.round(e());
            return (
              r !== n &&
                r !== s &&
                Math.abs(r - n) > 3 &&
                Math.abs(r - s) > 3 &&
                ((t = r), i && i()),
              (s = n),
              (n = t),
              t
            );
          };
        },
        qo = function (e, t, i) {
          var n = {};
          ((n[t.p] = "+=" + i), Ps.set(e, n));
        },
        Wo = function (e, t) {
          var i = ws(e, t),
            n = "_scroll" + t.p2,
            s = function t(s, r, o, a, l) {
              var c = t.tween,
                u = r.onComplete,
                d = {};
              o = o || i();
              var h = Ho(i, o, function () {
                (c.kill(), (t.tween = 0));
              });
              return (
                (l = (a && l) || 0),
                (a = a || s - o),
                c && c.kill(),
                (r[n] = s),
                (r.modifiers = d),
                (d[n] = function () {
                  return h(o + a * c.ratio + l * c.ratio * c.ratio);
                }),
                (r.onUpdate = function () {
                  (rs.cache++, Ao());
                }),
                (r.onComplete = function () {
                  ((t.tween = 0), u && u.call(c));
                }),
                (c = t.tween = Ps.to(e, r))
              );
            };
          return (
            (e[n] = i),
            (i.wheelHandler = function () {
              return s.tween && s.tween.kill() && (s.tween = 0);
            }),
            io(e, "wheel", i.wheelHandler),
            Xo.isTouch && io(e, "touchmove", i.wheelHandler),
            s
          );
        },
        Xo = (function () {
          function e(t, i) {
            (Ms ||
              e.register(Ps) ||
              console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
              er(this),
              this.init(t, i));
          }
          return (
            (e.prototype.init = function (t, i) {
              if (
                ((this.progress = this.start = 0),
                this.vars && this.kill(!0, !0),
                pr)
              ) {
                var n,
                  s,
                  r,
                  o,
                  a,
                  l,
                  c,
                  u,
                  d,
                  h,
                  p,
                  f,
                  m,
                  g,
                  v,
                  b,
                  y,
                  w,
                  x,
                  S,
                  _,
                  T,
                  E,
                  C,
                  P,
                  M,
                  O,
                  k,
                  A,
                  L,
                  z,
                  D,
                  R,
                  I,
                  F,
                  j,
                  B,
                  $,
                  N,
                  H,
                  q,
                  W,
                  X = (t = Zr(
                    Mr(t) || kr(t) || t.nodeType ? { trigger: t } : t,
                    oo,
                  )),
                  Y = X.onUpdate,
                  V = X.toggleClass,
                  G = X.id,
                  U = X.onToggle,
                  Z = X.onRefresh,
                  K = X.scrub,
                  J = X.trigger,
                  Q = X.pin,
                  ee = X.pinSpacing,
                  te = X.invalidateOnRefresh,
                  ie = X.anticipatePin,
                  ne = X.onScrubComplete,
                  se = X.onSnapComplete,
                  re = X.once,
                  oe = X.snap,
                  ae = X.pinReparent,
                  le = X.pinSpacer,
                  ce = X.containerAnimation,
                  ue = X.fastScrollEnd,
                  de = X.preventOverlaps,
                  he =
                    t.horizontal ||
                    (t.containerAnimation && !1 !== t.horizontal)
                      ? vs
                      : bs,
                  pe = !K && 0 !== K,
                  fe = ys(t.scroller || Os),
                  me = Ps.core.getCache(fe),
                  ge = _r(fe),
                  ve =
                    "fixed" ===
                    ("pinType" in t
                      ? t.pinType
                      : cs(fe, "pinType") || (ge && "fixed")),
                  be = [t.onEnter, t.onLeave, t.onEnterBack, t.onLeaveBack],
                  ye = pe && t.toggleActions.split(" "),
                  we = "markers" in t ? t.markers : oo.markers,
                  xe = ge ? 0 : parseFloat(Ur(fe)["border" + he.p2 + Yr]) || 0,
                  Se = this,
                  _e =
                    t.onRefreshInit &&
                    function () {
                      return t.onRefreshInit(Se);
                    },
                  Te = (function (e, t, i) {
                    var n = i.d,
                      s = i.d2,
                      r = i.a;
                    return (r = cs(e, "getBoundingClientRect"))
                      ? function () {
                          return r()[n];
                        }
                      : function () {
                          return (t ? Tr(s) : e["client" + s]) || 0;
                        };
                  })(fe, ge, he),
                  Ee = (function (e, t) {
                    return !t || ~os.indexOf(e)
                      ? Er(e)
                      : function () {
                          return jo;
                        };
                  })(fe, ge),
                  Ce = 0,
                  Pe = 0,
                  Me = 0,
                  Oe = ws(fe, he);
                if (
                  ((Se._startClamp = Se._endClamp = !1),
                  (Se._dir = he),
                  (ie *= 45),
                  (Se.scroller = fe),
                  (Se.scroll = ce ? ce.time.bind(ce) : Oe),
                  (o = Oe()),
                  (Se.vars = t),
                  (i = i || t.animation),
                  "refreshPriority" in t &&
                    ((Ys = 1), -9999 === t.refreshPriority && (lr = Se)),
                  (me.tweenScroll = me.tweenScroll || {
                    top: Wo(fe, bs),
                    left: Wo(fe, vs),
                  }),
                  (Se.tweenTo = n = me.tweenScroll[he.p]),
                  (Se.scrubDuration = function (e) {
                    (R = kr(e) && e)
                      ? D
                        ? D.duration(e)
                        : (D = Ps.to(i, {
                            ease: "expo",
                            totalProgress: "+=0",
                            duration: R,
                            paused: !0,
                            onComplete: function () {
                              return ne && ne(Se);
                            },
                          }))
                      : (D && D.progress(1).kill(), (D = 0));
                  }),
                  i &&
                    ((i.vars.lazy = !1),
                    (i._initted && !Se.isReverted) ||
                      (!1 !== i.vars.immediateRender &&
                        !1 !== t.immediateRender &&
                        i.duration() &&
                        i.render(0, !0, !0)),
                    (Se.animation = i.pause()),
                    (i.scrollTrigger = Se),
                    Se.scrubDuration(K),
                    (L = 0),
                    G || (G = i.vars.id)),
                  oe &&
                    ((Ar(oe) && !oe.push) || (oe = { snapTo: oe }),
                    "scrollBehavior" in Ls.style &&
                      Ps.set(ge ? [Ls, As] : fe, { scrollBehavior: "auto" }),
                    rs.forEach(function (e) {
                      return (
                        Or(e) &&
                        e.target === (ge ? ks.scrollingElement || As : fe) &&
                        (e.smooth = !1)
                      );
                    }),
                    (r = Or(oe.snapTo)
                      ? oe.snapTo
                      : "labels" === oe.snapTo
                        ? (function (e) {
                            return function (t) {
                              return Ps.utils.snap(Qr(e), t);
                            };
                          })(i)
                        : "labelsDirectional" === oe.snapTo
                          ? ((H = i),
                            function (e, t) {
                              return eo(Qr(H))(e, t.direction);
                            })
                          : !1 !== oe.directional
                            ? function (e, t) {
                                return eo(oe.snapTo)(
                                  e,
                                  ur() - Pe < 500 ? 0 : t.direction,
                                );
                              }
                            : Ps.utils.snap(oe.snapTo)),
                    (I = oe.duration || { min: 0.1, max: 2 }),
                    (I = Ar(I) ? Is(I.min, I.max) : Is(I, I)),
                    (F = Ps.delayedCall(oe.delay || R / 2 || 0.1, function () {
                      var e = Oe(),
                        t = ur() - Pe < 500,
                        s = n.tween;
                      if (
                        !(t || Math.abs(Se.getVelocity()) < 10) ||
                        s ||
                        $s ||
                        Ce === e
                      )
                        Se.isActive && Ce !== e && F.restart(!0);
                      else {
                        var o = (e - l) / g,
                          a = i && !pe ? i.totalProgress() : o,
                          u = t ? 0 : ((a - z) / (ur() - Fs)) * 1e3 || 0,
                          d = Ps.utils.clamp(
                            -o,
                            1 - o,
                            (Dr(u / 2) * u) / 0.185,
                          ),
                          h = o + (!1 === oe.inertia ? 0 : d),
                          p = Is(0, 1, r(h, Se)),
                          f = Math.round(l + p * g),
                          m = oe,
                          v = m.onStart,
                          b = m.onInterrupt,
                          y = m.onComplete;
                        if (e <= c && e >= l && f !== e) {
                          if (s && !s._initted && s.data <= Dr(f - e)) return;
                          (!1 === oe.inertia && (d = p - o),
                            n(
                              f,
                              {
                                duration: I(
                                  Dr(
                                    (0.185 * Math.max(Dr(h - a), Dr(p - a))) /
                                      u /
                                      0.05 || 0,
                                  ),
                                ),
                                ease: oe.ease || "power3",
                                data: Dr(f - e),
                                onInterrupt: function () {
                                  return F.restart(!0) && b && b(Se);
                                },
                                onComplete: function () {
                                  (Se.update(),
                                    (Ce = Oe()),
                                    (L = z =
                                      i && !pe
                                        ? i.totalProgress()
                                        : Se.progress),
                                    se && se(Se),
                                    y && y(Se));
                                },
                              },
                              e,
                              d * g,
                              f - e - d * g,
                            ),
                            v && v(Se, n.tween));
                        }
                      }
                    }).pause())),
                  G && (po[G] = Se),
                  (N =
                    (J = Se.trigger = ys(J || (!0 !== Q && Q))) &&
                    J._gsap &&
                    J._gsap.stRevert) && (N = N(Se)),
                  (Q = !0 === Q ? J : ys(Q)),
                  Mr(V) && (V = { targets: J, className: V }),
                  Q &&
                    (!1 === ee ||
                      ee === Xr ||
                      (ee =
                        !(
                          !ee &&
                          Q.parentNode &&
                          Q.parentNode.style &&
                          "flex" === Ur(Q.parentNode).display
                        ) && Wr),
                    (Se.pin = Q),
                    (s = Ps.core.getCache(Q)).spacer
                      ? (v = s.pinState)
                      : (le &&
                          ((le = ys(le)) &&
                            !le.nodeType &&
                            (le = le.current || le.nativeElement),
                          (s.spacerIsNative = !!le),
                          le && (s.spacerState = Fo(le))),
                        (s.spacer = w = le || ks.createElement("div")),
                        w.classList.add("pin-spacer"),
                        G && w.classList.add("pin-spacer-" + G),
                        (s.pinState = v = Fo(Q))),
                    !1 !== t.force3D && Ps.set(Q, { force3D: !0 }),
                    (Se.spacer = w = s.spacer),
                    (A = Ur(Q)),
                    (C = A[ee + he.os2]),
                    (S = Ps.getProperty(Q)),
                    (_ = Ps.quickSetter(Q, he.a, Gr)),
                    Do(Q, w, A),
                    (y = Fo(Q))),
                  we)
                ) {
                  ((f = Ar(we) ? Zr(we, ro) : ro),
                    (h = co("scroller-start", G, fe, he, f, 0)),
                    (p = co("scroller-end", G, fe, he, f, 0, h)),
                    (x = h["offset" + he.op.d2]));
                  var ke = ys(cs(fe, "content") || fe);
                  ((u = this.markerStart = co("start", G, ke, he, f, x, 0, ce)),
                    (d = this.markerEnd = co("end", G, ke, he, f, x, 0, ce)),
                    ce && ($ = Ps.quickSetter([u, d], he.a, Gr)),
                    ve ||
                      (os.length && !0 === cs(fe, "fixedMarkers")) ||
                      ((W = Ur((q = ge ? Ls : fe)).position),
                      (q.style.position =
                        "absolute" === W || "fixed" === W ? W : "relative"),
                      Ps.set([h, p], { force3D: !0 }),
                      (M = Ps.quickSetter(h, he.a, Gr)),
                      (k = Ps.quickSetter(p, he.a, Gr))));
                }
                if (ce) {
                  var Ae = ce.vars.onUpdate,
                    Le = ce.vars.onUpdateParams;
                  ce.eventCallback("onUpdate", function () {
                    (Se.update(0, 0, 1), Ae && Ae.apply(ce, Le || []));
                  });
                }
                if (
                  ((Se.previous = function () {
                    return ho[ho.indexOf(Se) - 1];
                  }),
                  (Se.next = function () {
                    return ho[ho.indexOf(Se) + 1];
                  }),
                  (Se.revert = function (e, t) {
                    if (!t) return Se.kill(!0);
                    var n = !1 !== e || !Se.enabled,
                      s = Bs;
                    n !== Se.isReverted &&
                      (n &&
                        ((j = Math.max(Oe(), Se.scroll.rec || 0)),
                        (Me = Se.progress),
                        (B = i && i.progress())),
                      u &&
                        [u, d, h, p].forEach(function (e) {
                          return (e.style.display = n ? "none" : "block");
                        }),
                      n && ((Bs = Se), Se.update(n)),
                      !Q ||
                        (ae && Se.isActive) ||
                        (n
                          ? (function (e, t, i) {
                              Io(i);
                              var n = e._gsap;
                              if (n.spacerIsNative) Io(n.spacerState);
                              else if (e._gsap.swappedIn) {
                                var s = t.parentNode;
                                s && (s.insertBefore(e, t), s.removeChild(t));
                              }
                              e._gsap.swappedIn = !1;
                            })(Q, w, v)
                          : Do(Q, w, Ur(Q), P)),
                      n || Se.update(n),
                      (Bs = s),
                      (Se.isReverted = n));
                  }),
                  (Se.refresh = function (s, r, f, x) {
                    if ((!Bs && Se.enabled) || r)
                      if (Q && s && hr) io(e, "scrollEnd", wo);
                      else {
                        (!or && _e && _e(Se),
                          (Bs = Se),
                          n.tween && !f && (n.tween.kill(), (n.tween = 0)),
                          D && D.pause(),
                          te && i && i.revert({ kill: !1 }).invalidate(),
                          Se.isReverted || Se.revert(!0, !0),
                          (Se._subPinOffset = !1));
                        var _,
                          C,
                          M,
                          k,
                          A,
                          L,
                          z,
                          R,
                          I,
                          $,
                          N,
                          H,
                          q,
                          W = Te(),
                          X = Ee(),
                          Y = ce ? ce.duration() : Cr(fe, he),
                          V = g <= 0.01,
                          G = 0,
                          U = x || 0,
                          K = Ar(f) ? f.end : t.end,
                          ie = t.endTrigger || J,
                          ne = Ar(f)
                            ? f.start
                            : t.start ||
                              (0 !== t.start && J ? (Q ? "0 0" : "0 100%") : 0),
                          se = (Se.pinnedContainer =
                            t.pinnedContainer && ys(t.pinnedContainer, Se)),
                          re = (J && Math.max(0, ho.indexOf(Se))) || 0,
                          oe = re;
                        for (
                          we &&
                          Ar(f) &&
                          ((H = Ps.getProperty(h, he.p)),
                          (q = Ps.getProperty(p, he.p)));
                          oe--;
                        )
                          ((L = ho[oe]).end || L.refresh(0, 1) || (Bs = Se),
                            !(z = L.pin) ||
                              (z !== J && z !== Q && z !== se) ||
                              L.isReverted ||
                              ($ || ($ = []), $.unshift(L), L.revert(!0, !0)),
                            L !== ho[oe] && (re--, oe--));
                        for (
                          Or(ne) && (ne = ne(Se)),
                            ne = fr(ne, "start", Se),
                            l =
                              Bo(
                                ne,
                                J,
                                W,
                                he,
                                Oe(),
                                u,
                                h,
                                Se,
                                X,
                                xe,
                                ve,
                                Y,
                                ce,
                                Se._startClamp && "_startClamp",
                              ) || (Q ? -0.001 : 0),
                            Or(K) && (K = K(Se)),
                            Mr(K) &&
                              !K.indexOf("+=") &&
                              (~K.indexOf(" ")
                                ? (K = (Mr(ne) ? ne.split(" ")[0] : "") + K)
                                : ((G = lo(K.substr(2), W)),
                                  (K = Mr(ne)
                                    ? ne
                                    : (ce
                                        ? Ps.utils.mapRange(
                                            0,
                                            ce.duration(),
                                            ce.scrollTrigger.start,
                                            ce.scrollTrigger.end,
                                            l,
                                          )
                                        : l) + G),
                                  (ie = J))),
                            K = fr(K, "end", Se),
                            c =
                              Math.max(
                                l,
                                Bo(
                                  K || (ie ? "100% 0" : Y),
                                  ie,
                                  W,
                                  he,
                                  Oe() + G,
                                  d,
                                  p,
                                  Se,
                                  X,
                                  xe,
                                  ve,
                                  Y,
                                  ce,
                                  Se._endClamp && "_endClamp",
                                ),
                              ) || -0.001,
                            G = 0,
                            oe = re;
                          oe--;
                        )
                          (z = (L = ho[oe]).pin) &&
                            L.start - L._pinPush <= l &&
                            !ce &&
                            L.end > 0 &&
                            ((_ =
                              L.end -
                              (Se._startClamp
                                ? Math.max(0, L.start)
                                : L.start)),
                            ((z === J && L.start - L._pinPush < l) ||
                              z === se) &&
                              isNaN(ne) &&
                              (G += _ * (1 - L.progress)),
                            z === Q && (U += _));
                        if (
                          ((l += G),
                          (c += G),
                          Se._startClamp && (Se._startClamp += G),
                          Se._endClamp &&
                            !or &&
                            ((Se._endClamp = c || -0.001),
                            (c = Math.min(c, Cr(fe, he)))),
                          (g = c - l || ((l -= 0.01) && 0.001)),
                          V &&
                            (Me = Ps.utils.clamp(
                              0,
                              1,
                              Ps.utils.normalize(l, c, j),
                            )),
                          (Se._pinPush = U),
                          u &&
                            G &&
                            (((_ = {})[he.a] = "+=" + G),
                            se && (_[he.p] = "-=" + Oe()),
                            Ps.set([u, d], _)),
                          Q)
                        )
                          ((_ = Ur(Q)),
                            (k = he === bs),
                            (M = Oe()),
                            (T = parseFloat(S(he.a)) + U),
                            !Y &&
                              c > 1 &&
                              ((N = {
                                style: (N = (
                                  ge ? ks.scrollingElement || As : fe
                                ).style),
                                value: N["overflow" + he.a.toUpperCase()],
                              }),
                              ge &&
                                "scroll" !==
                                  Ur(Ls)["overflow" + he.a.toUpperCase()] &&
                                (N.style["overflow" + he.a.toUpperCase()] =
                                  "scroll")),
                            Do(Q, w, _),
                            (y = Fo(Q)),
                            (C = Kr(Q, !0)),
                            (R = ve && ws(fe, k ? vs : bs)()),
                            ee &&
                              (((P = [ee + he.os2, g + U + Gr]).t = w),
                              (oe = ee === Wr ? Jr(Q, he) + g + U : 0) &&
                                P.push(he.d, oe + Gr),
                              Io(P),
                              se &&
                                ho.forEach(function (e) {
                                  e.pin === se &&
                                    !1 !== e.vars.pinSpacing &&
                                    (e._subPinOffset = !0);
                                }),
                              ve && Oe(j)),
                            ve &&
                              (((A = {
                                top: C.top + (k ? M - l : R) + Gr,
                                left: C.left + (k ? R : M - l) + Gr,
                                boxSizing: "border-box",
                                position: "fixed",
                              })[jr] = A["max" + Yr] =
                                Math.ceil(C.width) + Gr),
                              (A[Br] = A["max" + Vr] =
                                Math.ceil(C.height) + Gr),
                              (A[Xr] =
                                A[Xr + Hr] =
                                A[Xr + $r] =
                                A[Xr + qr] =
                                A[Xr + Nr] =
                                  "0"),
                              (A[Wr] = _[Wr]),
                              (A[Wr + Hr] = _[Wr + Hr]),
                              (A[Wr + $r] = _[Wr + $r]),
                              (A[Wr + qr] = _[Wr + qr]),
                              (A[Wr + Nr] = _[Wr + Nr]),
                              (b = (function (e, t, i) {
                                for (
                                  var n, s = [], r = e.length, o = i ? 8 : 0;
                                  o < r;
                                  o += 2
                                )
                                  ((n = e[o]),
                                    s.push(n, n in t ? t[n] : e[o + 1]));
                                return ((s.t = e.t), s);
                              })(v, A, ae)),
                              or && Oe(0)),
                            i
                              ? ((I = i._initted),
                                Vs(1),
                                i.render(i.duration(), !0, !0),
                                (E = S(he.a) - T + g + U),
                                (O = Math.abs(g - E) > 1),
                                ve && O && b.splice(b.length - 2, 2),
                                i.render(0, !0, !0),
                                I || i.invalidate(!0),
                                i.parent || i.totalTime(i.totalTime()),
                                Vs(0))
                              : (E = g),
                            N &&
                              (N.value
                                ? (N.style["overflow" + he.a.toUpperCase()] =
                                    N.value)
                                : N.style.removeProperty("overflow-" + he.a)));
                        else if (J && Oe() && !ce)
                          for (C = J.parentNode; C && C !== Ls; )
                            (C._pinOffset &&
                              ((l -= C._pinOffset), (c -= C._pinOffset)),
                              (C = C.parentNode));
                        ($ &&
                          $.forEach(function (e) {
                            return e.revert(!1, !0);
                          }),
                          (Se.start = l),
                          (Se.end = c),
                          (o = a = or ? j : Oe()),
                          ce || or || (o < j && Oe(j), (Se.scroll.rec = 0)),
                          Se.revert(!1, !0),
                          (Pe = ur()),
                          F && ((Ce = -1), F.restart(!0)),
                          (Bs = 0),
                          i &&
                            pe &&
                            (i._initted || B) &&
                            i.progress() !== B &&
                            i.progress(B || 0, !0).render(i.time(), !0, !0),
                          (V || Me !== Se.progress || ce) &&
                            (i &&
                              !pe &&
                              i.totalProgress(
                                ce && l < -0.001 && !Me
                                  ? Ps.utils.normalize(l, c, 0)
                                  : Me,
                                !0,
                              ),
                            (Se.progress = V || (o - l) / g === Me ? 0 : Me)),
                          Q &&
                            ee &&
                            (w._pinOffset = Math.round(Se.progress * E)),
                          D && D.invalidate(),
                          isNaN(H) ||
                            ((H -= Ps.getProperty(h, he.p)),
                            (q -= Ps.getProperty(p, he.p)),
                            qo(h, he, H),
                            qo(u, he, H - (x || 0)),
                            qo(p, he, q),
                            qo(d, he, q - (x || 0))),
                          V && !or && Se.update(),
                          !Z || or || m || ((m = !0), Z(Se), (m = !1)));
                      }
                  }),
                  (Se.getVelocity = function () {
                    return ((Oe() - a) / (ur() - Fs)) * 1e3 || 0;
                  }),
                  (Se.endAnimation = function () {
                    (Lr(Se.callbackAnimation),
                      i &&
                        (D
                          ? D.progress(1)
                          : i.paused()
                            ? pe || Lr(i, Se.direction < 0, 1)
                            : Lr(i, i.reversed())));
                  }),
                  (Se.labelToScroll = function (e) {
                    return (
                      (i &&
                        i.labels &&
                        (l || Se.refresh() || l) +
                          (i.labels[e] / i.duration()) * g) ||
                      0
                    );
                  }),
                  (Se.getTrailing = function (e) {
                    var t = ho.indexOf(Se),
                      i =
                        Se.direction > 0
                          ? ho.slice(0, t).reverse()
                          : ho.slice(t + 1);
                    return (
                      Mr(e)
                        ? i.filter(function (t) {
                            return t.vars.preventOverlaps === e;
                          })
                        : i
                    ).filter(function (e) {
                      return Se.direction > 0 ? e.end <= l : e.start >= c;
                    });
                  }),
                  (Se.update = function (e, t, s) {
                    if (!ce || s || e) {
                      var r,
                        u,
                        d,
                        p,
                        f,
                        m,
                        v,
                        x = !0 === or ? j : Se.scroll(),
                        S = e ? 0 : (x - l) / g,
                        P = S < 0 ? 0 : S > 1 ? 1 : S || 0,
                        A = Se.progress;
                      if (
                        (t &&
                          ((a = o),
                          (o = ce ? Oe() : x),
                          oe &&
                            ((z = L), (L = i && !pe ? i.totalProgress() : P))),
                        ie &&
                          !P &&
                          Q &&
                          !Bs &&
                          !cr &&
                          hr &&
                          l < x + ((x - a) / (ur() - Fs)) * ie &&
                          (P = 1e-4),
                        P !== A && Se.enabled)
                      ) {
                        if (
                          ((p =
                            (f =
                              (r = Se.isActive = !!P && P < 1) !=
                              (!!A && A < 1)) || !!P != !!A),
                          (Se.direction = P > A ? 1 : -1),
                          (Se.progress = P),
                          p &&
                            !Bs &&
                            ((u = P && !A ? 0 : 1 === P ? 1 : 1 === A ? 2 : 3),
                            pe &&
                              ((d =
                                (!f && "none" !== ye[u + 1] && ye[u + 1]) ||
                                ye[u]),
                              (v =
                                i &&
                                ("complete" === d ||
                                  "reset" === d ||
                                  d in i)))),
                          de &&
                            (f || v) &&
                            (v || K || !i) &&
                            (Or(de)
                              ? de(Se)
                              : Se.getTrailing(de).forEach(function (e) {
                                  return e.endAnimation();
                                })),
                          pe ||
                            (!D || Bs || cr
                              ? i && i.totalProgress(P, !(!Bs || (!Pe && !e)))
                              : (D._dp._time - D._start !== D._time &&
                                  D.render(D._dp._time - D._start),
                                D.resetTo
                                  ? D.resetTo(
                                      "totalProgress",
                                      P,
                                      i._tTime / i._tDur,
                                    )
                                  : ((D.vars.totalProgress = P),
                                    D.invalidate().restart()))),
                          Q)
                        )
                          if ((e && ee && (w.style[ee + he.os2] = C), ve)) {
                            if (p) {
                              if (
                                ((m =
                                  !e &&
                                  P > A &&
                                  c + 1 > x &&
                                  x + 1 >= Cr(fe, he)),
                                ae)
                              )
                                if (e || (!r && !m)) No(Q, w);
                                else {
                                  var R = Kr(Q, !0),
                                    I = x - l;
                                  No(
                                    Q,
                                    Ls,
                                    R.top + (he === bs ? I : 0) + Gr,
                                    R.left + (he === bs ? 0 : I) + Gr,
                                  );
                                }
                              (Io(r || m ? b : y),
                                (O && P < 1 && r) ||
                                  _(T + (1 !== P || m ? 0 : E)));
                            }
                          } else _(wr(T + E * P));
                        (oe && !n.tween && !Bs && !cr && F.restart(!0),
                          V &&
                            (f || (re && P && (P < 1 || !sr))) &&
                            Rs(V.targets).forEach(function (e) {
                              return e.classList[r || re ? "add" : "remove"](
                                V.className,
                              );
                            }),
                          Y && !pe && !e && Y(Se),
                          p && !Bs
                            ? (pe &&
                                (v &&
                                  ("complete" === d
                                    ? i.pause().totalProgress(1)
                                    : "reset" === d
                                      ? i.restart(!0).pause()
                                      : "restart" === d
                                        ? i.restart(!0)
                                        : i[d]()),
                                Y && Y(Se)),
                              (!f && sr) ||
                                (U && f && zr(Se, U),
                                be[u] && zr(Se, be[u]),
                                re && (1 === P ? Se.kill(!1, 1) : (be[u] = 0)),
                                f ||
                                  (be[(u = 1 === P ? 1 : 3)] && zr(Se, be[u]))),
                              ue &&
                                !r &&
                                Math.abs(Se.getVelocity()) >
                                  (kr(ue) ? ue : 2500) &&
                                (Lr(Se.callbackAnimation),
                                D
                                  ? D.progress(1)
                                  : Lr(i, "reverse" === d ? 1 : !P, 1)))
                            : pe && Y && !Bs && Y(Se));
                      }
                      if (k) {
                        var B = ce
                          ? (x / ce.duration()) * (ce._caScrollDist || 0)
                          : x;
                        (M(B + (h._isFlipped ? 1 : 0)), k(B));
                      }
                      $ && $((-x / ce.duration()) * (ce._caScrollDist || 0));
                    }
                  }),
                  (Se.enable = function (t, i) {
                    Se.enabled ||
                      ((Se.enabled = !0),
                      io(fe, "resize", vo),
                      ge || io(fe, "scroll", mo),
                      _e && io(e, "refreshInit", _e),
                      !1 !== t && ((Se.progress = Me = 0), (o = a = Ce = Oe())),
                      !1 !== i && Se.refresh());
                  }),
                  (Se.getTween = function (e) {
                    return e && n ? n.tween : D;
                  }),
                  (Se.setPositions = function (e, t, i, n) {
                    if (ce) {
                      var s = ce.scrollTrigger,
                        r = ce.duration(),
                        o = s.end - s.start;
                      ((e = s.start + (o * e) / r),
                        (t = s.start + (o * t) / r));
                    }
                    (Se.refresh(
                      !1,
                      !1,
                      {
                        start: mr(e, i && !!Se._startClamp),
                        end: mr(t, i && !!Se._endClamp),
                      },
                      n,
                    ),
                      Se.update());
                  }),
                  (Se.adjustPinSpacing = function (e) {
                    if (P && e) {
                      var t = P.indexOf(he.d) + 1;
                      ((P[t] = parseFloat(P[t]) + e + Gr),
                        (P[1] = parseFloat(P[1]) + e + Gr),
                        Io(P));
                    }
                  }),
                  (Se.disable = function (t, i) {
                    if (
                      Se.enabled &&
                      (!1 !== t && Se.revert(!0, !0),
                      (Se.enabled = Se.isActive = !1),
                      i || (D && D.pause()),
                      (j = 0),
                      s && (s.uncache = 1),
                      _e && no(e, "refreshInit", _e),
                      F &&
                        (F.pause(), n.tween && n.tween.kill() && (n.tween = 0)),
                      !ge)
                    ) {
                      for (var r = ho.length; r--; )
                        if (ho[r].scroller === fe && ho[r] !== Se) return;
                      (no(fe, "resize", vo), ge || no(fe, "scroll", mo));
                    }
                  }),
                  (Se.kill = function (e, n) {
                    (Se.disable(e, n), D && !n && D.kill(), G && delete po[G]);
                    var r = ho.indexOf(Se);
                    (r >= 0 && ho.splice(r, 1),
                      r === Hs && ko > 0 && Hs--,
                      (r = 0),
                      ho.forEach(function (e) {
                        return e.scroller === Se.scroller && (r = 1);
                      }),
                      r || or || (Se.scroll.rec = 0),
                      i &&
                        ((i.scrollTrigger = null),
                        e && i.revert({ kill: !1 }),
                        n || i.kill()),
                      u &&
                        [u, d, h, p].forEach(function (e) {
                          return e.parentNode && e.parentNode.removeChild(e);
                        }),
                      lr === Se && (lr = 0),
                      Q &&
                        (s && (s.uncache = 1),
                        (r = 0),
                        ho.forEach(function (e) {
                          return e.pin === Q && r++;
                        }),
                        r || (s.spacer = 0)),
                      t.onKill && t.onKill(Se));
                  }),
                  ho.push(Se),
                  Se.enable(!1, !1),
                  N && N(Se),
                  i && i.add && !g)
                ) {
                  var ze = Se.update;
                  ((Se.update = function () {
                    ((Se.update = ze), l || c || Se.refresh());
                  }),
                    Ps.delayedCall(0.01, Se.update),
                    (g = 0.01),
                    (l = c = 0));
                } else Se.refresh();
                Q &&
                  (function () {
                    if (ar !== Co) {
                      var e = (ar = Co);
                      requestAnimationFrame(function () {
                        return e === Co && Mo(!0);
                      });
                    }
                  })();
              } else this.update = this.refresh = this.kill = yr;
            }),
            (e.register = function (t) {
              return (
                Ms ||
                  ((Ps = t || Sr()),
                  xr() && window.document && e.enable(),
                  (Ms = pr)),
                Ms
              );
            }),
            (e.defaults = function (e) {
              if (e) for (var t in e) oo[t] = e[t];
              return oo;
            }),
            (e.disable = function (e, t) {
              ((pr = 0),
                ho.forEach(function (i) {
                  return i[t ? "kill" : "disable"](e);
                }),
                no(Os, "wheel", mo),
                no(ks, "scroll", mo),
                clearInterval(js),
                no(ks, "touchcancel", yr),
                no(Ls, "touchstart", yr),
                to(no, ks, "pointerdown,touchstart,mousedown", vr),
                to(no, ks, "pointerup,touchend,mouseup", br),
                Ds.kill(),
                Pr(no));
              for (var i = 0; i < rs.length; i += 3)
                (so(no, rs[i], rs[i + 1]), so(no, rs[i], rs[i + 2]));
            }),
            (e.enable = function () {
              if (
                ((Os = window),
                (ks = document),
                (As = ks.documentElement),
                (Ls = ks.body),
                Ps &&
                  ((Rs = Ps.utils.toArray),
                  (Is = Ps.utils.clamp),
                  (er = Ps.core.context || yr),
                  (Vs = Ps.core.suppressOverwrites || yr),
                  (tr = Os.history.scrollRestoration || "auto"),
                  (Oo = Os.pageYOffset),
                  Ps.core.globals("ScrollTrigger", e),
                  Ls))
              ) {
                ((pr = 1),
                  ((ir = document.createElement("div")).style.height = "100vh"),
                  (ir.style.position = "absolute"),
                  Po(),
                  gr(),
                  Cs.register(Ps),
                  (e.isTouch = Cs.isTouch),
                  (Qs =
                    Cs.isTouch &&
                    /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
                  io(Os, "wheel", mo),
                  (zs = [Os, ks, As, Ls]),
                  Ps.matchMedia
                    ? ((e.matchMedia = function (e) {
                        var t,
                          i = Ps.matchMedia();
                        for (t in e) i.add(t, e[t]);
                        return i;
                      }),
                      Ps.addEventListener("matchMediaInit", function () {
                        return To();
                      }),
                      Ps.addEventListener("matchMediaRevert", function () {
                        return _o();
                      }),
                      Ps.addEventListener("matchMedia", function () {
                        (Mo(0, 1), xo("matchMedia"));
                      }),
                      Ps.matchMedia("(orientation: portrait)", function () {
                        return (go(), go);
                      }))
                    : console.warn("Requires GSAP 3.11.0 or later"),
                  go(),
                  io(ks, "scroll", mo));
                var t,
                  i,
                  n = Ls.style,
                  s = n.borderTopStyle,
                  r = Ps.core.Animation.prototype;
                for (
                  r.revert ||
                    Object.defineProperty(r, "revert", {
                      value: function () {
                        return this.time(-0.01, !0);
                      },
                    }),
                    n.borderTopStyle = "solid",
                    t = Kr(Ls),
                    bs.m = Math.round(t.top + bs.sc()) || 0,
                    vs.m = Math.round(t.left + vs.sc()) || 0,
                    s
                      ? (n.borderTopStyle = s)
                      : n.removeProperty("border-top-style"),
                    js = setInterval(fo, 250),
                    Ps.delayedCall(0.5, function () {
                      return (cr = 0);
                    }),
                    io(ks, "touchcancel", yr),
                    io(Ls, "touchstart", yr),
                    to(io, ks, "pointerdown,touchstart,mousedown", vr),
                    to(io, ks, "pointerup,touchend,mouseup", br),
                    Ns = Ps.utils.checkPrefix("transform"),
                    zo.push(Ns),
                    Ms = ur(),
                    Ds = Ps.delayedCall(0.2, Mo).pause(),
                    Xs = [
                      ks,
                      "visibilitychange",
                      function () {
                        var e = Os.innerWidth,
                          t = Os.innerHeight;
                        ks.hidden
                          ? ((qs = e), (Ws = t))
                          : (qs === e && Ws === t) || vo();
                      },
                      ks,
                      "DOMContentLoaded",
                      Mo,
                      Os,
                      "load",
                      Mo,
                      Os,
                      "resize",
                      vo,
                    ],
                    Pr(io),
                    ho.forEach(function (e) {
                      return e.enable(0, 1);
                    }),
                    i = 0;
                  i < rs.length;
                  i += 3
                )
                  (so(no, rs[i], rs[i + 1]), so(no, rs[i], rs[i + 2]));
              }
            }),
            (e.config = function (t) {
              "limitCallbacks" in t && (sr = !!t.limitCallbacks);
              var i = t.syncInterval;
              ((i && clearInterval(js)) || ((js = i) && setInterval(fo, i)),
                "ignoreMobileResize" in t &&
                  (Zs = 1 === e.isTouch && t.ignoreMobileResize),
                "autoRefreshEvents" in t &&
                  (Pr(no) || Pr(io, t.autoRefreshEvents || "none"),
                  (Gs = -1 === (t.autoRefreshEvents + "").indexOf("resize"))));
            }),
            (e.scrollerProxy = function (e, t) {
              var i = ys(e),
                n = rs.indexOf(i),
                s = _r(i);
              (~n && rs.splice(n, s ? 6 : 2),
                t && (s ? os.unshift(Os, t, Ls, t, As, t) : os.unshift(i, t)));
            }),
            (e.clearMatchMedia = function (e) {
              ho.forEach(function (t) {
                return t._ctx && t._ctx.query === e && t._ctx.kill(!0, !0);
              });
            }),
            (e.isInViewport = function (e, t, i) {
              var n = (Mr(e) ? ys(e) : e).getBoundingClientRect(),
                s = n[i ? jr : Br] * t || 0;
              return i
                ? n.right - s > 0 && n.left + s < Os.innerWidth
                : n.bottom - s > 0 && n.top + s < Os.innerHeight;
            }),
            (e.positionInViewport = function (e, t, i) {
              Mr(e) && (e = ys(e));
              var n = e.getBoundingClientRect(),
                s = n[i ? jr : Br],
                r =
                  null == t
                    ? s / 2
                    : t in ao
                      ? ao[t] * s
                      : ~t.indexOf("%")
                        ? (parseFloat(t) * s) / 100
                        : parseFloat(t) || 0;
              return i
                ? (n.left + r) / Os.innerWidth
                : (n.top + r) / Os.innerHeight;
            }),
            (e.killAll = function (e) {
              if (
                (ho.slice(0).forEach(function (e) {
                  return "ScrollSmoother" !== e.vars.id && e.kill();
                }),
                !0 !== e)
              ) {
                var t = bo.killAll || [];
                ((bo = {}),
                  t.forEach(function (e) {
                    return e();
                  }));
              }
            }),
            e
          );
        })();
      ((Xo.version = "3.12.2"),
        (Xo.saveStyles = function (e) {
          return e
            ? Rs(e).forEach(function (e) {
                if (e && e.style) {
                  var t = So.indexOf(e);
                  (t >= 0 && So.splice(t, 5),
                    So.push(
                      e,
                      e.style.cssText,
                      e.getBBox && e.getAttribute("transform"),
                      Ps.core.getCache(e),
                      er(),
                    ));
                }
              })
            : So;
        }),
        (Xo.revert = function (e, t) {
          return To(!e, t);
        }),
        (Xo.create = function (e, t) {
          return new Xo(e, t);
        }),
        (Xo.refresh = function (e) {
          return e ? vo() : (Ms || Xo.register()) && Mo(!0);
        }),
        (Xo.update = function (e) {
          return ++rs.cache && Ao(!0 === e ? 2 : 0);
        }),
        (Xo.clearScrollMemory = Eo),
        (Xo.maxScroll = function (e, t) {
          return Cr(e, t ? vs : bs);
        }),
        (Xo.getScrollFunc = function (e, t) {
          return ws(ys(e), t ? vs : bs);
        }),
        (Xo.getById = function (e) {
          return po[e];
        }),
        (Xo.getAll = function () {
          return ho.filter(function (e) {
            return "ScrollSmoother" !== e.vars.id;
          });
        }),
        (Xo.isScrolling = function () {
          return !!hr;
        }),
        (Xo.snapDirectional = eo),
        (Xo.addEventListener = function (e, t) {
          var i = bo[e] || (bo[e] = []);
          ~i.indexOf(t) || i.push(t);
        }),
        (Xo.removeEventListener = function (e, t) {
          var i = bo[e],
            n = i && i.indexOf(t);
          n >= 0 && i.splice(n, 1);
        }),
        (Xo.batch = function (e, t) {
          var i,
            n = [],
            s = {},
            r = t.interval || 0.016,
            o = t.batchMax || 1e9,
            a = function (e, t) {
              var i = [],
                n = [],
                s = Ps.delayedCall(r, function () {
                  (t(i, n), (i = []), (n = []));
                }).pause();
              return function (e) {
                (i.length || s.restart(!0),
                  i.push(e.trigger),
                  n.push(e),
                  o <= i.length && s.progress(1));
              };
            };
          for (i in t)
            s[i] =
              "on" === i.substr(0, 2) && Or(t[i]) && "onRefreshInit" !== i
                ? a(0, t[i])
                : t[i];
          return (
            Or(o) &&
              ((o = o()),
              io(Xo, "refresh", function () {
                return (o = t.batchMax());
              })),
            Rs(e).forEach(function (e) {
              var t = {};
              for (i in s) t[i] = s[i];
              ((t.trigger = e), n.push(Xo.create(t)));
            }),
            n
          );
        }));
      var Yo,
        Vo = function (e, t, i, n) {
          return (
            t > n ? e(n) : t < 0 && e(0),
            i > n ? (n - t) / (i - t) : i < 0 ? t / (t - i) : 1
          );
        },
        Go = function e(t, i) {
          (!0 === i
            ? t.style.removeProperty("touch-action")
            : (t.style.touchAction =
                !0 === i
                  ? "auto"
                  : i
                    ? "pan-" + i + (Cs.isTouch ? " pinch-zoom" : "")
                    : "none"),
            t === As && e(Ls, i));
        },
        Uo = { auto: 1, scroll: 1 },
        Zo = function (e) {
          var t,
            i = e.event,
            n = e.target,
            s = e.axis,
            r = (i.changedTouches ? i.changedTouches[0] : i).target,
            o = r._gsap || Ps.core.getCache(r),
            a = ur();
          if (!o._isScrollT || a - o._isScrollT > 2e3) {
            for (
              ;
              r &&
              r !== Ls &&
              ((r.scrollHeight <= r.clientHeight &&
                r.scrollWidth <= r.clientWidth) ||
                (!Uo[(t = Ur(r)).overflowY] && !Uo[t.overflowX]));
            )
              r = r.parentNode;
            ((o._isScroll =
              r &&
              r !== n &&
              !_r(r) &&
              (Uo[(t = Ur(r)).overflowY] || Uo[t.overflowX])),
              (o._isScrollT = a));
          }
          (o._isScroll || "x" === s) &&
            (i.stopPropagation(), (i._gsapAllow = !0));
        },
        Ko = function (e, t, i, n) {
          return Cs.create({
            target: e,
            capture: !0,
            debounce: !1,
            lockAxis: !0,
            type: t,
            onWheel: (n = n && Zo),
            onPress: n,
            onDrag: n,
            onScroll: n,
            onEnable: function () {
              return i && io(ks, Cs.eventTypes[0], Qo, !1, !0);
            },
            onDisable: function () {
              return no(ks, Cs.eventTypes[0], Qo, !0);
            },
          });
        },
        Jo = /(input|label|select|textarea)/i,
        Qo = function (e) {
          var t = Jo.test(e.target.tagName);
          (t || Yo) && ((e._gsapAllow = !0), (Yo = t));
        };
      function ea(e, t) {
        var i = 0,
          n = 100 * (t = t || 1);
        (e.classList.contains("triggered--from-left")
          ? ((i = -200), (n = 0))
          : e.classList.contains("triggered--from-right") &&
            ((i = 200), (n = 0)),
          (e.style.transform = "translate(".concat(i, "px, ").concat(n, "px)")),
          (e.style.opacity = "0"),
          Nn.fromTo(
            e,
            { x: i, y: n, autoAlpha: 0 },
            {
              duration: 2,
              delay: 0.2,
              x: 0,
              y: 0,
              autoAlpha: 1,
              ease: "expo",
              overwrite: "auto",
            },
          ));
      }
      function ta(e) {
        Nn.set(e, { autoAlpha: 0 });
      }
      ((Xo.sort = function (e) {
        return ho.sort(
          e ||
            function (e, t) {
              return (
                -1e6 * (e.vars.refreshPriority || 0) +
                e.start -
                (t.start + -1e6 * (t.vars.refreshPriority || 0))
              );
            },
        );
      }),
        (Xo.observe = function (e) {
          return new Cs(e);
        }),
        (Xo.normalizeScroll = function (e) {
          if (void 0 === e) return Us;
          if (!0 === e && Us) return Us.enable();
          if (!1 === e) return Us && Us.kill();
          var t =
            e instanceof Cs
              ? e
              : (function (e) {
                  (Ar(e) || (e = {}),
                    (e.preventDefault = e.isNormalizer = e.allowClicks = !0),
                    e.type || (e.type = "wheel,touch"),
                    (e.debounce = !!e.debounce),
                    (e.id = e.id || "normalizer"));
                  var t,
                    i,
                    n,
                    s,
                    r,
                    o,
                    a,
                    l,
                    c = e,
                    u = c.normalizeScrollX,
                    d = c.momentum,
                    h = c.allowNestedScroll,
                    p = c.onRelease,
                    f = ys(e.target) || As,
                    m = Ps.core.globals().ScrollSmoother,
                    g = m && m.get(),
                    v =
                      Qs &&
                      ((e.content && ys(e.content)) ||
                        (g && !1 !== e.content && !g.smooth() && g.content())),
                    b = ws(f, bs),
                    y = ws(f, vs),
                    w = 1,
                    x =
                      (Cs.isTouch && Os.visualViewport
                        ? Os.visualViewport.scale * Os.visualViewport.width
                        : Os.outerWidth) / Os.innerWidth,
                    S = 0,
                    _ = Or(d)
                      ? function () {
                          return d(t);
                        }
                      : function () {
                          return d || 2.8;
                        },
                    T = Ko(f, e.type, !0, h),
                    E = function () {
                      return (s = !1);
                    },
                    C = yr,
                    P = yr,
                    M = function () {
                      ((i = Cr(f, bs)),
                        (P = Is(Qs ? 1 : 0, i)),
                        u && (C = Is(0, Cr(f, vs))),
                        (n = Co));
                    },
                    O = function () {
                      ((v._gsap.y =
                        wr(parseFloat(v._gsap.y) + b.offset) + "px"),
                        (v.style.transform =
                          "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
                          parseFloat(v._gsap.y) +
                          ", 0, 1)"),
                        (b.offset = b.cacheID = 0));
                    },
                    k = function () {
                      (M(),
                        r.isActive() &&
                          r.vars.scrollY > i &&
                          (b() > i
                            ? r.progress(1) && b(i)
                            : r.resetTo("scrollY", i)));
                    };
                  return (
                    v && Ps.set(v, { y: "+=0" }),
                    (e.ignoreCheck = function (e) {
                      return (
                        (Qs &&
                          "touchmove" === e.type &&
                          (function () {
                            if (s) {
                              requestAnimationFrame(E);
                              var e = wr(t.deltaY / 2),
                                i = P(b.v - e);
                              if (v && i !== b.v + b.offset) {
                                b.offset = i - b.v;
                                var n = wr(
                                  (parseFloat(v && v._gsap.y) || 0) - b.offset,
                                );
                                ((v.style.transform =
                                  "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
                                  n +
                                  ", 0, 1)"),
                                  (v._gsap.y = n + "px"),
                                  (b.cacheID = rs.cache),
                                  Ao());
                              }
                              return !0;
                            }
                            (b.offset && O(), (s = !0));
                          })()) ||
                        (w > 1.05 && "touchstart" !== e.type) ||
                        t.isGesturing ||
                        (e.touches && e.touches.length > 1)
                      );
                    }),
                    (e.onPress = function () {
                      s = !1;
                      var e = w;
                      ((w = wr(
                        ((Os.visualViewport && Os.visualViewport.scale) || 1) /
                          x,
                      )),
                        r.pause(),
                        e !== w && Go(f, w > 1.01 || (!u && "x")),
                        (o = y()),
                        (a = b()),
                        M(),
                        (n = Co));
                    }),
                    (e.onRelease = e.onGestureStart =
                      function (e, t) {
                        if ((b.offset && O(), t)) {
                          rs.cache++;
                          var n,
                            s,
                            o = _();
                          (u &&
                            ((s =
                              (n = y()) + (0.05 * o * -e.velocityX) / 0.227),
                            (o *= Vo(y, n, s, Cr(f, vs))),
                            (r.vars.scrollX = C(s))),
                            (s = (n = b()) + (0.05 * o * -e.velocityY) / 0.227),
                            (o *= Vo(b, n, s, Cr(f, bs))),
                            (r.vars.scrollY = P(s)),
                            r.invalidate().duration(o).play(0.01),
                            ((Qs && r.vars.scrollY >= i) || n >= i - 1) &&
                              Ps.to({}, { onUpdate: k, duration: o }));
                        } else l.restart(!0);
                        p && p(e);
                      }),
                    (e.onWheel = function () {
                      (r._ts && r.pause(),
                        ur() - S > 1e3 && ((n = 0), (S = ur())));
                    }),
                    (e.onChange = function (e, t, i, s, r) {
                      if (
                        (Co !== n && M(),
                        t &&
                          u &&
                          y(
                            C(
                              s[2] === t
                                ? o + (e.startX - e.x)
                                : y() + t - s[1],
                            ),
                          ),
                        i)
                      ) {
                        b.offset && O();
                        var l = r[2] === i,
                          c = l ? a + e.startY - e.y : b() + i - r[1],
                          d = P(c);
                        (l && c !== d && (a += d - c), b(d));
                      }
                      (i || t) && Ao();
                    }),
                    (e.onEnable = function () {
                      (Go(f, !u && "x"),
                        Xo.addEventListener("refresh", k),
                        io(Os, "resize", k),
                        b.smooth &&
                          ((b.target.style.scrollBehavior = "auto"),
                          (b.smooth = y.smooth = !1)),
                        T.enable());
                    }),
                    (e.onDisable = function () {
                      (Go(f, !0),
                        no(Os, "resize", k),
                        Xo.removeEventListener("refresh", k),
                        T.kill());
                    }),
                    (e.lockAxis = !1 !== e.lockAxis),
                    ((t = new Cs(e)).iOS = Qs),
                    Qs && !b() && b(1),
                    Qs && Ps.ticker.add(yr),
                    (l = t._dc),
                    (r = Ps.to(t, {
                      ease: "power4",
                      paused: !0,
                      scrollX: u ? "+=0.1" : "+=0",
                      scrollY: "+=0.1",
                      modifiers: {
                        scrollY: Ho(b, b(), function () {
                          return r.pause();
                        }),
                      },
                      onUpdate: Ao,
                      onComplete: l.vars.onComplete,
                    })),
                    t
                  );
                })(e);
          return (
            Us && Us.target === t.target && Us.kill(),
            _r(t.target) && (Us = t),
            t
          );
        }),
        (Xo.core = {
          _getVelocityProp: xs,
          _inputObserver: Ko,
          _scrollers: rs,
          _proxies: os,
          bridge: {
            ss: function () {
              (hr || xo("scrollStart"), (hr = ur()));
            },
            ref: function () {
              return Bs;
            },
          },
        }),
        Sr() && Ps.registerPlugin(Xo),
        Nn.registerPlugin(Xo),
        document.addEventListener("DOMContentLoaded", function () {
          var e = document.querySelector(".header"),
            t = Nn.from(e, {
              yPercent: -100,
              paused: !0,
              duration: 0.4,
            }).progress(1);
          Xo.create({
            start: "100vh top",
            end: 99999,
            onUpdate: function (e) {
              -1 === e.direction ? t.play() : t.reverse();
            },
          });
        }),
        document.addEventListener("DOMContentLoaded", function () {
          (Nn.registerPlugin(Xo),
            Nn.utils.toArray(".triggered").forEach(function (e) {
              (ta(e),
                Xo.create({
                  trigger: e,
                  onEnter: function () {
                    ea(e);
                  },
                  onEnterBack: function () {
                    ea(e, -1);
                  },
                  onLeave: function () {
                    ta(e);
                  },
                }));
            }));
        }),
        i(274),
        i(115),
        i(976),
        i(466));
      var ia = i(669),
        na = i.n(ia);
      const sa = (e, t = 1e4) => (
          (e = parseFloat(e + "") || 0),
          Math.round((e + Number.EPSILON) * t) / t
        ),
        ra = function (e) {
          if (!(e && e instanceof Element && e.offsetParent)) return !1;
          const t = e.scrollHeight > e.clientHeight,
            i = window.getComputedStyle(e).overflowY,
            n = -1 !== i.indexOf("hidden"),
            s = -1 !== i.indexOf("visible");
          return t && !n && !s;
        },
        oa = function (e, t) {
          return (
            !(!e || e === document.body || (t && e === t)) &&
            (ra(e) ? e : oa(e.parentElement, t))
          );
        },
        aa = function (e) {
          var t = new DOMParser().parseFromString(e, "text/html").body;
          if (t.childElementCount > 1) {
            for (var i = document.createElement("div"); t.firstChild; )
              i.appendChild(t.firstChild);
            return i;
          }
          return t.firstChild;
        },
        la = (e) => `${e || ""}`.split(" ").filter((e) => !!e),
        ca = (e, t, i) => {
          la(t).forEach((t) => {
            e && e.classList.toggle(t, i || !1);
          });
        };
      class ua {
        constructor(e) {
          (Object.defineProperty(this, "pageX", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
            Object.defineProperty(this, "pageY", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "clientX", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "clientY", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "id", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "time", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "nativePointer", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.nativePointer = e),
            (this.pageX = e.pageX),
            (this.pageY = e.pageY),
            (this.clientX = e.clientX),
            (this.clientY = e.clientY),
            (this.id = self.Touch && e instanceof Touch ? e.identifier : -1),
            (this.time = Date.now()));
        }
      }
      const da = { passive: !1 };
      class ha {
        constructor(
          e,
          { start: t = () => !0, move: i = () => {}, end: n = () => {} },
        ) {
          (Object.defineProperty(this, "element", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: void 0,
          }),
            Object.defineProperty(this, "startCallback", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "moveCallback", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "endCallback", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "currentPointers", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: [],
            }),
            Object.defineProperty(this, "startPointers", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: [],
            }),
            (this.element = e),
            (this.startCallback = t),
            (this.moveCallback = i),
            (this.endCallback = n));
          for (const e of [
            "onPointerStart",
            "onTouchStart",
            "onMove",
            "onTouchEnd",
            "onPointerEnd",
            "onWindowBlur",
          ])
            this[e] = this[e].bind(this);
          (this.element.addEventListener("mousedown", this.onPointerStart, da),
            this.element.addEventListener("touchstart", this.onTouchStart, da),
            this.element.addEventListener("touchmove", this.onMove, da),
            this.element.addEventListener("touchend", this.onTouchEnd),
            this.element.addEventListener("touchcancel", this.onTouchEnd));
        }
        onPointerStart(e) {
          if (!e.buttons || 0 !== e.button) return;
          const t = new ua(e);
          this.currentPointers.some((e) => e.id === t.id) ||
            (this.triggerPointerStart(t, e) &&
              (window.addEventListener("mousemove", this.onMove),
              window.addEventListener("mouseup", this.onPointerEnd),
              window.addEventListener("blur", this.onWindowBlur)));
        }
        onTouchStart(e) {
          for (const t of Array.from(e.changedTouches || []))
            this.triggerPointerStart(new ua(t), e);
          window.addEventListener("blur", this.onWindowBlur);
        }
        onMove(e) {
          const t = this.currentPointers.slice(),
            i =
              "changedTouches" in e
                ? Array.from(e.changedTouches || []).map((e) => new ua(e))
                : [new ua(e)],
            n = [];
          for (const e of i) {
            const t = this.currentPointers.findIndex((t) => t.id === e.id);
            t < 0 || (n.push(e), (this.currentPointers[t] = e));
          }
          n.length && this.moveCallback(e, this.currentPointers.slice(), t);
        }
        onPointerEnd(e) {
          (e.buttons > 0 && 0 !== e.button) ||
            (this.triggerPointerEnd(e, new ua(e)),
            window.removeEventListener("mousemove", this.onMove),
            window.removeEventListener("mouseup", this.onPointerEnd),
            window.removeEventListener("blur", this.onWindowBlur));
        }
        onTouchEnd(e) {
          for (const t of Array.from(e.changedTouches || []))
            this.triggerPointerEnd(e, new ua(t));
        }
        triggerPointerStart(e, t) {
          return (
            !!this.startCallback(t, e, this.currentPointers.slice()) &&
            (this.currentPointers.push(e), this.startPointers.push(e), !0)
          );
        }
        triggerPointerEnd(e, t) {
          const i = this.currentPointers.findIndex((e) => e.id === t.id);
          i < 0 ||
            (this.currentPointers.splice(i, 1),
            this.startPointers.splice(i, 1),
            this.endCallback(e, t, this.currentPointers.slice()));
        }
        onWindowBlur() {
          this.clear();
        }
        clear() {
          for (; this.currentPointers.length; ) {
            const e = this.currentPointers[this.currentPointers.length - 1];
            (this.currentPointers.splice(this.currentPointers.length - 1, 1),
              this.startPointers.splice(this.currentPointers.length - 1, 1),
              this.endCallback(
                new Event("touchend", {
                  bubbles: !0,
                  cancelable: !0,
                  clientX: e.clientX,
                  clientY: e.clientY,
                }),
                e,
                this.currentPointers.slice(),
              ));
          }
        }
        stop() {
          (this.element.removeEventListener(
            "mousedown",
            this.onPointerStart,
            da,
          ),
            this.element.removeEventListener(
              "touchstart",
              this.onTouchStart,
              da,
            ),
            this.element.removeEventListener("touchmove", this.onMove, da),
            this.element.removeEventListener("touchend", this.onTouchEnd),
            this.element.removeEventListener("touchcancel", this.onTouchEnd),
            window.removeEventListener("mousemove", this.onMove),
            window.removeEventListener("mouseup", this.onPointerEnd),
            window.removeEventListener("blur", this.onWindowBlur));
        }
      }
      function pa(e, t) {
        return t
          ? Math.sqrt(
              Math.pow(t.clientX - e.clientX, 2) +
                Math.pow(t.clientY - e.clientY, 2),
            )
          : 0;
      }
      function fa(e, t) {
        return t
          ? {
              clientX: (e.clientX + t.clientX) / 2,
              clientY: (e.clientY + t.clientY) / 2,
            }
          : e;
      }
      const ma = (e) =>
          "object" == typeof e &&
          null !== e &&
          e.constructor === Object &&
          "[object Object]" === Object.prototype.toString.call(e),
        ga = (e, ...t) => {
          const i = t.length;
          for (let n = 0; n < i; n++) {
            const i = t[n] || {};
            Object.entries(i).forEach(([t, i]) => {
              const n = Array.isArray(i) ? [] : {};
              (e[t] || Object.assign(e, { [t]: n }),
                ma(i)
                  ? Object.assign(e[t], ga(n, i))
                  : Array.isArray(i)
                    ? Object.assign(e, { [t]: [...i] })
                    : Object.assign(e, { [t]: i }));
            });
          }
          return e;
        },
        va = function (e, t) {
          return e
            .split(".")
            .reduce((e, t) => ("object" == typeof e ? e[t] : void 0), t);
        };
      class ba {
        constructor(e = {}) {
          (Object.defineProperty(this, "options", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: e,
          }),
            Object.defineProperty(this, "events", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: new Map(),
            }),
            this.setOptions(e));
          for (const e of Object.getOwnPropertyNames(
            Object.getPrototypeOf(this),
          ))
            e.startsWith("on") &&
              "function" == typeof this[e] &&
              (this[e] = this[e].bind(this));
        }
        setOptions(e) {
          this.options = e ? ga({}, this.constructor.defaults, e) : {};
          for (const [e, t] of Object.entries(this.option("on") || {}))
            this.on(e, t);
        }
        option(e, ...t) {
          let i = va(e, this.options);
          return (
            i && "function" == typeof i && (i = i.call(this, this, ...t)),
            i
          );
        }
        optionFor(e, t, i, ...n) {
          let s = va(t, e);
          var r;
          ("string" != typeof (r = s) ||
            isNaN(r) ||
            isNaN(parseFloat(r)) ||
            (s = parseFloat(s)),
            "true" === s && (s = !0),
            "false" === s && (s = !1),
            s && "function" == typeof s && (s = s.call(this, this, e, ...n)));
          let o = va(t, this.options);
          return (
            o && "function" == typeof o
              ? (s = o.call(this, this, e, ...n, s))
              : void 0 === s && (s = o),
            void 0 === s ? i : s
          );
        }
        cn(e) {
          const t = this.options.classes;
          return (t && t[e]) || "";
        }
        localize(e, t = []) {
          e = String(e).replace(/\{\{(\w+).?(\w+)?\}\}/g, (e, t, i) => {
            let n = "";
            return (
              i
                ? (n = this.option(
                    `${t[0] + t.toLowerCase().substring(1)}.l10n.${i}`,
                  ))
                : t && (n = this.option(`l10n.${t}`)),
              n || (n = e),
              n
            );
          });
          for (let i = 0; i < t.length; i++) e = e.split(t[i][0]).join(t[i][1]);
          return e.replace(/\{\{(.*?)\}\}/g, (e, t) => t);
        }
        on(e, t) {
          let i = [];
          ("string" == typeof e
            ? (i = e.split(" "))
            : Array.isArray(e) && (i = e),
            this.events || (this.events = new Map()),
            i.forEach((e) => {
              let i = this.events.get(e);
              (i || (this.events.set(e, []), (i = [])),
                i.includes(t) || i.push(t),
                this.events.set(e, i));
            }));
        }
        off(e, t) {
          let i = [];
          ("string" == typeof e
            ? (i = e.split(" "))
            : Array.isArray(e) && (i = e),
            i.forEach((e) => {
              const i = this.events.get(e);
              if (Array.isArray(i)) {
                const e = i.indexOf(t);
                e > -1 && i.splice(e, 1);
              }
            }));
        }
        emit(e, ...t) {
          ([...(this.events.get(e) || [])].forEach((e) => e(this, ...t)),
            "*" !== e && this.emit("*", e, ...t));
        }
      }
      (Object.defineProperty(ba, "version", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: "5.0.17",
      }),
        Object.defineProperty(ba, "defaults", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: {},
        }));
      class ya extends ba {
        constructor(e = {}) {
          (super(e),
            Object.defineProperty(this, "plugins", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: {},
            }));
        }
        attachPlugins(e = {}) {
          const t = new Map();
          for (const [i, n] of Object.entries(e)) {
            const e = this.option(i),
              s = this.plugins[i];
            s || !1 === e
              ? s && !1 === e && (s.detach(), delete this.plugins[i])
              : t.set(i, new n(this, e || {}));
          }
          for (const [e, i] of t) ((this.plugins[e] = i), i.attach());
          this.emit("attachPlugins");
        }
        detachPlugins(e) {
          e = e || Object.keys(this.plugins);
          for (const t of e) {
            const e = this.plugins[t];
            (e && e.detach(), delete this.plugins[t]);
          }
          return (this.emit("detachPlugins"), this);
        }
      }
      var wa;
      !(function (e) {
        ((e[(e.Init = 0)] = "Init"),
          (e[(e.Error = 1)] = "Error"),
          (e[(e.Ready = 2)] = "Ready"),
          (e[(e.Panning = 3)] = "Panning"),
          (e[(e.Mousemove = 4)] = "Mousemove"),
          (e[(e.Destroy = 5)] = "Destroy"));
      })(wa || (wa = {}));
      const xa = ["a", "b", "c", "d", "e", "f"],
        Sa = {
          PANUP: "Move up",
          PANDOWN: "Move down",
          PANLEFT: "Move left",
          PANRIGHT: "Move right",
          ZOOMIN: "Zoom in",
          ZOOMOUT: "Zoom out",
          TOGGLEZOOM: "Toggle zoom level",
          TOGGLE1TO1: "Toggle zoom level",
          ITERATEZOOM: "Toggle zoom level",
          ROTATECCW: "Rotate counterclockwise",
          ROTATECW: "Rotate clockwise",
          FLIPX: "Flip horizontally",
          FLIPY: "Flip vertically",
          FITX: "Fit horizontally",
          FITY: "Fit vertically",
          RESET: "Reset",
          TOGGLEFS: "Toggle fullscreen",
        },
        _a = {
          content: null,
          width: "auto",
          height: "auto",
          panMode: "drag",
          touch: !0,
          dragMinThreshold: 3,
          lockAxis: !1,
          mouseMoveFactor: 1,
          mouseMoveFriction: 0.12,
          zoom: !0,
          pinchToZoom: !0,
          panOnlyZoomed: "auto",
          minScale: 1,
          maxScale: 2,
          friction: 0.25,
          dragFriction: 0.35,
          decelFriction: 0.05,
          click: "toggleZoom",
          dblClick: !1,
          wheel: "zoom",
          wheelLimit: 7,
          spinner: !0,
          bounds: "auto",
          infinite: !1,
          rubberband: !0,
          bounce: !0,
          maxVelocity: 75,
          transformParent: !1,
          classes: {
            content: "f-panzoom__content",
            isLoading: "is-loading",
            canZoomIn: "can-zoom_in",
            canZoomOut: "can-zoom_out",
            isDraggable: "is-draggable",
            isDragging: "is-dragging",
            inFullscreen: "in-fullscreen",
            htmlHasFullscreen: "with-panzoom-in-fullscreen",
          },
          l10n: Sa,
        },
        Ta =
          '<div class="f-spinner"><svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="20"></circle><circle cx="25" cy="25" r="20"></circle></svg></div>',
        Ea = (e) => e && null !== e && e instanceof Element && "nodeType" in e,
        Ca = (e, t) => {
          e &&
            la(t).forEach((t) => {
              e.classList.remove(t);
            });
        },
        Pa = (e, t) => {
          e &&
            la(t).forEach((t) => {
              e.classList.add(t);
            });
        },
        Ma = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
      let Oa = null,
        ka = null;
      class Aa extends ya {
        get isTouchDevice() {
          return (
            null === ka && (ka = window.matchMedia("(hover: none)").matches),
            ka
          );
        }
        get isMobile() {
          return (
            null === Oa &&
              (Oa = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)),
            Oa
          );
        }
        get panMode() {
          return "mousemove" !== this.options.panMode || this.isTouchDevice
            ? "drag"
            : "mousemove";
        }
        get panOnlyZoomed() {
          const e = this.options.panOnlyZoomed;
          return "auto" === e ? this.isTouchDevice : e;
        }
        get isInfinite() {
          return this.option("infinite");
        }
        get angle() {
          return (
            (180 * Math.atan2(this.current.b, this.current.a)) / Math.PI || 0
          );
        }
        get targetAngle() {
          return (
            (180 * Math.atan2(this.target.b, this.target.a)) / Math.PI || 0
          );
        }
        get scale() {
          const { a: e, b: t } = this.current;
          return Math.sqrt(e * e + t * t) || 1;
        }
        get targetScale() {
          const { a: e, b: t } = this.target;
          return Math.sqrt(e * e + t * t) || 1;
        }
        get minScale() {
          return this.option("minScale") || 1;
        }
        get fullScale() {
          const { contentRect: e } = this;
          return e.fullWidth / e.fitWidth || 1;
        }
        get maxScale() {
          return this.fullScale * (this.option("maxScale") || 1) || 1;
        }
        get coverScale() {
          const { containerRect: e, contentRect: t } = this,
            i = Math.max(e.height / t.fitHeight, e.width / t.fitWidth) || 1;
          return Math.min(this.fullScale, i);
        }
        get isScaling() {
          return (
            Math.abs(this.targetScale - this.scale) > 1e-5 && !this.isResting
          );
        }
        get isContentLoading() {
          const e = this.content;
          return !!(e && e instanceof HTMLImageElement) && !e.complete;
        }
        get isResting() {
          if (this.isBouncingX || this.isBouncingY) return !1;
          for (const e of xa) {
            const t = "e" == e || "f" === e ? 0.001 : 1e-5;
            if (Math.abs(this.target[e] - this.current[e]) > t) return !1;
          }
          return !(!this.ignoreBounds && !this.checkBounds().inBounds);
        }
        constructor(e, t = {}, i = {}) {
          var n;
          if (
            (super(t),
            Object.defineProperty(this, "pointerTracker", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "resizeObserver", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "updateTimer", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "clickTimer", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "rAF", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "isTicking", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "friction", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "ignoreBounds", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "isBouncingX", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "isBouncingY", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "clicks", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "trackingPoints", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: [],
            }),
            Object.defineProperty(this, "pwt", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "cwd", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "pmme", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "state", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: wa.Init,
            }),
            Object.defineProperty(this, "isDragging", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "container", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "content", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "spinner", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "containerRect", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: { width: 0, height: 0, innerWidth: 0, innerHeight: 0 },
            }),
            Object.defineProperty(this, "contentRect", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                fullWidth: 0,
                fullHeight: 0,
                fitWidth: 0,
                fitHeight: 0,
                width: 0,
                height: 0,
              },
            }),
            Object.defineProperty(this, "dragStart", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: { x: 0, y: 0, top: 0, left: 0, time: 0 },
            }),
            Object.defineProperty(this, "dragOffset", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: { x: 0, y: 0, time: 0 },
            }),
            Object.defineProperty(this, "current", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: Object.assign({}, Ma),
            }),
            Object.defineProperty(this, "target", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: Object.assign({}, Ma),
            }),
            Object.defineProperty(this, "velocity", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 },
            }),
            Object.defineProperty(this, "lockedAxis", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            !e)
          )
            throw new Error("Container Element Not Found");
          ((this.container = e),
            this.initContent(),
            this.attachPlugins(Object.assign(Object.assign({}, Aa.Plugins), i)),
            this.emit("init"));
          const s = this.content;
          if (
            (s.addEventListener("load", this.onLoad),
            s.addEventListener("error", this.onError),
            this.isContentLoading)
          ) {
            if (this.option("spinner")) {
              e.classList.add(this.cn("isLoading"));
              const t = aa(Ta);
              !e.contains(s) || s.parentElement instanceof HTMLPictureElement
                ? (this.spinner = e.appendChild(t))
                : (this.spinner =
                    (null === (n = s.parentElement) || void 0 === n
                      ? void 0
                      : n.insertBefore(t, s)) || null);
            }
            this.emit("beforeLoad");
          } else
            queueMicrotask(() => {
              this.enable();
            });
        }
        initContent() {
          const { container: e } = this,
            t = this.cn("content");
          let i = this.option("content") || e.querySelector(`.${t}`);
          if (
            (i ||
              ((i = e.querySelector("img,picture") || e.firstElementChild),
              i && Pa(i, t)),
            i instanceof HTMLPictureElement && (i = i.querySelector("img")),
            !i)
          )
            throw new Error("No content found");
          this.content = i;
        }
        onLoad() {
          (this.spinner && (this.spinner.remove(), (this.spinner = null)),
            this.option("spinner") &&
              this.container.classList.remove(this.cn("isLoading")),
            this.emit("afterLoad"),
            this.state === wa.Init ? this.enable() : this.updateMetrics());
        }
        onError() {
          this.state !== wa.Destroy &&
            (this.spinner && (this.spinner.remove(), (this.spinner = null)),
            this.stop(),
            this.detachEvents(),
            (this.state = wa.Error),
            this.emit("error"));
        }
        attachObserver() {
          var e;
          const t = () =>
            Math.abs(
              this.containerRect.width -
                this.container.getBoundingClientRect().width,
            ) > 0.1 ||
            Math.abs(
              this.containerRect.height -
                this.container.getBoundingClientRect().height,
            ) > 0.1;
          (this.resizeObserver ||
            void 0 === window.ResizeObserver ||
            (this.resizeObserver = new ResizeObserver(() => {
              this.updateTimer ||
                (t()
                  ? (this.onResize(),
                    this.isMobile &&
                      (this.updateTimer = setTimeout(() => {
                        (t() && this.onResize(), (this.updateTimer = null));
                      }, 500)))
                  : this.updateTimer &&
                    (clearTimeout(this.updateTimer),
                    (this.updateTimer = null)));
            })),
            null === (e = this.resizeObserver) ||
              void 0 === e ||
              e.observe(this.container));
        }
        detachObserver() {
          var e;
          null === (e = this.resizeObserver) || void 0 === e || e.disconnect();
        }
        attachEvents() {
          const { container: e } = this;
          (e.addEventListener("click", this.onClick, {
            passive: !1,
            capture: !1,
          }),
            e.addEventListener("wheel", this.onWheel, { passive: !1 }),
            (this.pointerTracker = new ha(e, {
              start: this.onPointerDown,
              move: this.onPointerMove,
              end: this.onPointerUp,
            })),
            document.addEventListener("mousemove", this.onMouseMove));
        }
        detachEvents() {
          var e;
          const { container: t } = this;
          (t.removeEventListener("click", this.onClick, {
            passive: !1,
            capture: !1,
          }),
            t.removeEventListener("wheel", this.onWheel, { passive: !1 }),
            null === (e = this.pointerTracker) || void 0 === e || e.stop(),
            (this.pointerTracker = null),
            document.removeEventListener("mousemove", this.onMouseMove),
            document.removeEventListener("keydown", this.onKeydown, !0),
            this.clickTimer &&
              (clearTimeout(this.clickTimer), (this.clickTimer = null)),
            this.updateTimer &&
              (clearTimeout(this.updateTimer), (this.updateTimer = null)));
        }
        animate() {
          const e = this.friction;
          this.setTargetForce();
          const t = this.option("maxVelocity");
          for (const i of xa)
            e
              ? ((this.velocity[i] *= 1 - e),
                t &&
                  !this.isScaling &&
                  (this.velocity[i] = Math.max(
                    Math.min(this.velocity[i], t),
                    -1 * t,
                  )),
                (this.current[i] += this.velocity[i]))
              : (this.current[i] = this.target[i]);
          (this.setTransform(),
            this.setEdgeForce(),
            !this.isResting || this.isDragging
              ? (this.rAF = requestAnimationFrame(() => this.animate()))
              : this.stop("current"));
        }
        setTargetForce() {
          for (const e of xa)
            ("e" === e && this.isBouncingX) ||
              ("f" === e && this.isBouncingY) ||
              (this.velocity[e] =
                (1 / (1 - this.friction) - 1) *
                (this.target[e] - this.current[e]));
        }
        checkBounds(e = 0, t = 0) {
          const { current: i } = this,
            n = i.e + e,
            s = i.f + t,
            r = this.getBounds(),
            { x: o, y: a } = r,
            l = o.min,
            c = o.max,
            u = a.min,
            d = a.max;
          let h = 0,
            p = 0;
          return (
            l !== 1 / 0 && n < l
              ? (h = l - n)
              : c !== 1 / 0 && n > c && (h = c - n),
            u !== 1 / 0 && s < u
              ? (p = u - s)
              : d !== 1 / 0 && s > d && (p = d - s),
            Math.abs(h) < 0.001 && (h = 0),
            Math.abs(p) < 0.001 && (p = 0),
            Object.assign(Object.assign({}, r), {
              xDiff: h,
              yDiff: p,
              inBounds: !h && !p,
            })
          );
        }
        clampTargetBounds() {
          const { target: e } = this,
            { x: t, y: i } = this.getBounds();
          (t.min !== 1 / 0 && (e.e = Math.max(e.e, t.min)),
            t.max !== 1 / 0 && (e.e = Math.min(e.e, t.max)),
            i.min !== 1 / 0 && (e.f = Math.max(e.f, i.min)),
            i.max !== 1 / 0 && (e.f = Math.min(e.f, i.max)));
        }
        calculateContentDim(e = this.current) {
          const { content: t, contentRect: i } = this,
            { fitWidth: n, fitHeight: s, fullWidth: r, fullHeight: o } = i;
          let a = r,
            l = o;
          if (this.option("zoom") || 0 !== this.angle) {
            const i = !(
                t instanceof HTMLImageElement ||
                ("none" !== window.getComputedStyle(t).maxWidth &&
                  "none" !== window.getComputedStyle(t).maxHeight)
              ),
              c = i ? r : n,
              u = i ? o : s,
              d = this.getMatrix(e),
              h = new DOMPoint(0, 0).matrixTransform(d),
              p = new DOMPoint(0 + c, 0).matrixTransform(d),
              f = new DOMPoint(0 + c, 0 + u).matrixTransform(d),
              m = new DOMPoint(0, 0 + u).matrixTransform(d),
              g = Math.abs(f.x - h.x),
              v = Math.abs(f.y - h.y),
              b = Math.abs(m.x - p.x),
              y = Math.abs(m.y - p.y);
            ((a = Math.max(g, b)), (l = Math.max(v, y)));
          }
          return { contentWidth: a, contentHeight: l };
        }
        setEdgeForce() {
          if (
            this.ignoreBounds ||
            this.isDragging ||
            "mousemove" === this.panMode ||
            this.targetScale < this.scale
          )
            return ((this.isBouncingX = !1), void (this.isBouncingY = !1));
          const { target: e } = this,
            { x: t, y: i, xDiff: n, yDiff: s } = this.checkBounds(),
            r = this.option("maxVelocity");
          let o = this.velocity.e,
            a = this.velocity.f;
          (0 !== n
            ? ((this.isBouncingX = !0),
              n * o <= 0
                ? (o += 0.14 * n)
                : ((o = 0.14 * n),
                  t.min !== 1 / 0 && (this.target.e = Math.max(e.e, t.min)),
                  t.max !== 1 / 0 && (this.target.e = Math.min(e.e, t.max))),
              r && (o = Math.max(Math.min(o, r), -1 * r)))
            : (this.isBouncingX = !1),
            0 !== s
              ? ((this.isBouncingY = !0),
                s * a <= 0
                  ? (a += 0.14 * s)
                  : ((a = 0.14 * s),
                    i.min !== 1 / 0 && (this.target.f = Math.max(e.f, i.min)),
                    i.max !== 1 / 0 && (this.target.f = Math.min(e.f, i.max))),
                r && (a = Math.max(Math.min(a, r), -1 * r)))
              : (this.isBouncingY = !1),
            this.isBouncingX && (this.velocity.e = o),
            this.isBouncingY && (this.velocity.f = a));
        }
        enable() {
          const { content: e } = this,
            t = new DOMMatrixReadOnly(window.getComputedStyle(e).transform);
          for (const e of xa) this.current[e] = this.target[e] = t[e];
          (this.updateMetrics(),
            this.attachObserver(),
            this.attachEvents(),
            (this.state = wa.Ready),
            this.emit("ready"));
        }
        onClick(e) {
          var t;
          this.isDragging &&
            (null === (t = this.pointerTracker) || void 0 === t || t.clear(),
            (this.trackingPoints = []),
            this.startDecelAnim());
          const i = e.target;
          if (!i || e.defaultPrevented) return;
          if (i && i.hasAttribute("disabled"))
            return (e.preventDefault(), void e.stopPropagation());
          if (
            (() => {
              const e = window.getSelection();
              return e && "Range" === e.type;
            })() &&
            !i.closest("button")
          )
            return;
          const n = i.closest("[data-panzoom-action]"),
            s = i.closest("[data-panzoom-change]"),
            r = n || s,
            o = r && Ea(r) ? r.dataset : null;
          if (o) {
            const t = o.panzoomChange,
              i = o.panzoomAction;
            if (((t || i) && e.preventDefault(), t)) {
              let i = {};
              try {
                i = JSON.parse(t);
              } catch (e) {
                console && console.warn("The given data was not valid JSON");
              }
              return void this.applyChange(i);
            }
            if (i) return void (this[i] && this[i]());
          }
          if (
            Math.abs(this.dragOffset.x) > 3 ||
            Math.abs(this.dragOffset.y) > 3
          )
            return (e.preventDefault(), void e.stopPropagation());
          const a = this.content.getBoundingClientRect();
          if (
            this.dragStart.time &&
            !this.canZoomOut() &&
            (Math.abs(a.x - this.dragStart.x) > 2 ||
              Math.abs(a.y - this.dragStart.y) > 2)
          )
            return;
          this.dragStart.time = 0;
          const l = (t) => {
              this.option("zoom") &&
                t &&
                "string" == typeof t &&
                /(iterateZoom)|(toggle(Zoom|Full|Cover|Max)|(zoomTo(Fit|Cover|Max)))/.test(
                  t,
                ) &&
                "function" == typeof this[t] &&
                (e.preventDefault(), this[t]({ event: e }));
            },
            c = this.option("click", e),
            u = this.option("dblClick", e);
          u
            ? (this.clicks++,
              1 == this.clicks &&
                (this.clickTimer = setTimeout(() => {
                  (1 === this.clicks
                    ? (this.emit("click", e), !e.defaultPrevented && c && l(c))
                    : (this.emit("dblClick", e), e.defaultPrevented || l(u)),
                    (this.clicks = 0),
                    (this.clickTimer = null));
                }, 350)))
            : (this.emit("click", e), !e.defaultPrevented && c && l(c));
        }
        addTrackingPoint(e) {
          const t = this.trackingPoints.filter(
            (e) => e.time > Date.now() - 100,
          );
          (t.push(e), (this.trackingPoints = t));
        }
        onPointerDown(e, t, i) {
          var n;
          ((this.pwt = 0),
            (this.dragOffset = { x: 0, y: 0, time: 0 }),
            (this.trackingPoints = []));
          const s = this.content.getBoundingClientRect();
          if (
            ((this.dragStart = {
              x: s.x,
              y: s.y,
              top: s.top,
              left: s.left,
              time: Date.now(),
            }),
            this.clickTimer)
          )
            return !1;
          if ("mousemove" === this.panMode && this.targetScale > 1)
            return (e.preventDefault(), e.stopPropagation(), !1);
          if (!i.length) {
            const t = e.composedPath()[0];
            if (
              ["A", "TEXTAREA", "OPTION", "INPUT", "SELECT", "VIDEO"].includes(
                t.nodeName,
              ) ||
              t.closest("[contenteditable]") ||
              t.closest("[data-selectable]") ||
              t.closest("[data-panzoom-change]") ||
              t.closest("[data-panzoom-action]")
            )
              return !1;
            null === (n = window.getSelection()) ||
              void 0 === n ||
              n.removeAllRanges();
          }
          if ("mousedown" === e.type) e.preventDefault();
          else if (Math.abs(this.velocity.a) > 0.3) return !1;
          return (
            (this.target.e = this.current.e),
            (this.target.f = this.current.f),
            this.stop(),
            this.isDragging ||
              ((this.isDragging = !0),
              this.addTrackingPoint(t),
              this.emit("touchStart", e)),
            !0
          );
        }
        onPointerMove(e, t, i) {
          if (!1 === this.option("touch", e)) return;
          if (!this.isDragging) return;
          if (
            t.length < 2 &&
            this.panOnlyZoomed &&
            sa(this.targetScale) <= sa(this.minScale)
          )
            return;
          if ((this.emit("touchMove", e), e.defaultPrevented)) return;
          this.addTrackingPoint(t[0]);
          const { content: n } = this,
            s = fa(i[0], i[1]),
            r = fa(t[0], t[1]);
          let o = 0,
            a = 0;
          if (t.length > 1) {
            const e = n.getBoundingClientRect();
            ((o = s.clientX - e.left - 0.5 * e.width),
              (a = s.clientY - e.top - 0.5 * e.height));
          }
          const l = pa(i[0], i[1]),
            c = pa(t[0], t[1]);
          let u = l ? c / l : 1,
            d = r.clientX - s.clientX,
            h = r.clientY - s.clientY;
          ((this.dragOffset.x += d),
            (this.dragOffset.y += h),
            (this.dragOffset.time = Date.now() - this.dragStart.time));
          let p =
            sa(this.targetScale) === sa(this.minScale) &&
            this.option("lockAxis");
          if (p && !this.lockedAxis)
            if ("xy" === p || "y" === p || "touchmove" === e.type) {
              if (
                Math.abs(this.dragOffset.x) < 6 &&
                Math.abs(this.dragOffset.y) < 6
              )
                return void e.preventDefault();
              const t = Math.abs(
                (180 * Math.atan2(this.dragOffset.y, this.dragOffset.x)) /
                  Math.PI,
              );
              ((this.lockedAxis = t > 45 && t < 135 ? "y" : "x"),
                (this.dragOffset.x = 0),
                (this.dragOffset.y = 0),
                (d = 0),
                (h = 0));
            } else this.lockedAxis = p;
          if (
            (oa(e.target, this.content) && ((p = "x"), (this.dragOffset.y = 0)),
            p &&
              "xy" !== p &&
              this.lockedAxis !== p &&
              sa(this.targetScale) === sa(this.minScale))
          )
            return;
          (e.cancelable && e.preventDefault(),
            this.container.classList.add(this.cn("isDragging")));
          const f = this.checkBounds(d, h);
          this.option("rubberband")
            ? ("x" !== this.isInfinite &&
                ((f.xDiff > 0 && d < 0) || (f.xDiff < 0 && d > 0)) &&
                (d *= Math.max(
                  0,
                  0.5 - Math.abs((0.75 / this.contentRect.fitWidth) * f.xDiff),
                )),
              "y" !== this.isInfinite &&
                ((f.yDiff > 0 && h < 0) || (f.yDiff < 0 && h > 0)) &&
                (h *= Math.max(
                  0,
                  0.5 - Math.abs((0.75 / this.contentRect.fitHeight) * f.yDiff),
                )))
            : (f.xDiff && (d = 0), f.yDiff && (h = 0));
          const m = this.targetScale,
            g = this.minScale,
            v = this.maxScale;
          (m < 0.5 * g && (u = Math.max(u, g)),
            m > 1.5 * v && (u = Math.min(u, v)),
            "y" === this.lockedAxis && sa(m) === sa(g) && (d = 0),
            "x" === this.lockedAxis && sa(m) === sa(g) && (h = 0),
            this.applyChange({
              originX: o,
              originY: a,
              panX: d,
              panY: h,
              scale: u,
              friction: this.option("dragFriction"),
              ignoreBounds: !0,
            }));
        }
        onPointerUp(e, t, i) {
          if (i.length)
            return (
              (this.dragOffset.x = 0),
              (this.dragOffset.y = 0),
              void (this.trackingPoints = [])
            );
          (this.container.classList.remove(this.cn("isDragging")),
            this.isDragging &&
              (this.addTrackingPoint(t),
              this.panOnlyZoomed &&
                this.contentRect.width - this.contentRect.fitWidth < 1 &&
                this.contentRect.height - this.contentRect.fitHeight < 1 &&
                (this.trackingPoints = []),
              oa(e.target, this.content) &&
                "y" === this.lockedAxis &&
                (this.trackingPoints = []),
              this.emit("touchEnd", e),
              (this.isDragging = !1),
              (this.lockedAxis = !1),
              this.state !== wa.Destroy &&
                (e.defaultPrevented || this.startDecelAnim())));
        }
        startDecelAnim() {
          var e;
          const t = this.isScaling;
          (this.rAF && (cancelAnimationFrame(this.rAF), (this.rAF = null)),
            (this.isBouncingX = !1),
            (this.isBouncingY = !1));
          for (const e of xa) this.velocity[e] = 0;
          ((this.target.e = this.current.e),
            (this.target.f = this.current.f),
            Ca(this.container, "is-scaling"),
            Ca(this.container, "is-animating"),
            (this.isTicking = !1));
          const { trackingPoints: i } = this,
            n = i[0],
            s = i[i.length - 1];
          let r = 0,
            o = 0,
            a = 0;
          s &&
            n &&
            ((r = s.clientX - n.clientX),
            (o = s.clientY - n.clientY),
            (a = s.time - n.time));
          const l =
            (null === (e = window.visualViewport) || void 0 === e
              ? void 0
              : e.scale) || 1;
          1 !== l && ((r *= l), (o *= l));
          let c = 0,
            u = 0,
            d = 0,
            h = 0,
            p = this.option("decelFriction");
          const f = this.targetScale;
          if (a > 0) {
            ((d = Math.abs(r) > 3 ? r / (a / 30) : 0),
              (h = Math.abs(o) > 3 ? o / (a / 30) : 0));
            const e = this.option("maxVelocity");
            e &&
              ((d = Math.max(Math.min(d, e), -1 * e)),
              (h = Math.max(Math.min(h, e), -1 * e)));
          }
          (d && (c = d / (1 / (1 - p) - 1)),
            h && (u = h / (1 / (1 - p) - 1)),
            ("y" === this.option("lockAxis") ||
              ("xy" === this.option("lockAxis") &&
                "y" === this.lockedAxis &&
                sa(f) === this.minScale)) &&
              (c = d = 0),
            ("x" === this.option("lockAxis") ||
              ("xy" === this.option("lockAxis") &&
                "x" === this.lockedAxis &&
                sa(f) === this.minScale)) &&
              (u = h = 0));
          const m = this.dragOffset.x,
            g = this.dragOffset.y,
            v = this.option("dragMinThreshold") || 0;
          (Math.abs(m) < v && Math.abs(g) < v && ((c = u = 0), (d = h = 0)),
            (f < this.minScale - 1e-5 ||
              f > this.maxScale + 1e-5 ||
              (t && !c && !u)) &&
              (p = 0.35),
            this.applyChange({ panX: c, panY: u, friction: p }),
            this.emit("decel", d, h, m, g));
        }
        onWheel(e) {
          var t = [-e.deltaX || 0, -e.deltaY || 0, -e.detail || 0].reduce(
            function (e, t) {
              return Math.abs(t) > Math.abs(e) ? t : e;
            },
          );
          const i = Math.max(-1, Math.min(1, t));
          if ((this.emit("wheel", e, i), "mousemove" === this.panMode)) return;
          if (e.defaultPrevented) return;
          const n = this.option("wheel");
          "pan" === n
            ? (e.preventDefault(),
              (this.panOnlyZoomed && !this.canZoomOut()) ||
                this.applyChange({
                  panX: 2 * -e.deltaX,
                  panY: 2 * -e.deltaY,
                  bounce: !1,
                }))
            : "zoom" === n &&
              !1 !== this.option("zoom") &&
              this.zoomWithWheel(e);
        }
        onMouseMove(e) {
          this.panWithMouse(e);
        }
        onKeydown(e) {
          "Escape" === e.key && this.toggleFS();
        }
        onResize() {
          (this.updateMetrics(),
            this.checkBounds().inBounds || this.requestTick());
        }
        setTransform() {
          this.emit("beforeTransform");
          const { current: e, target: t, content: i, contentRect: n } = this,
            s = Object.assign({}, Ma);
          for (const i of xa) {
            const n = "e" == i || "f" === i ? 1e3 : 1e5;
            ((s[i] = sa(e[i], n)),
              Math.abs(t[i] - e[i]) < ("e" == i || "f" === i ? 0.51 : 0.001) &&
                (e[i] = t[i]));
          }
          let { a: r, b: o, c: a, d: l, e: c, f: u } = s,
            d = `matrix(${r}, ${o}, ${a}, ${l}, ${c}, ${u})`,
            h =
              i.parentElement instanceof HTMLPictureElement
                ? i.parentElement
                : i;
          if (
            (this.option("transformParent") && (h = h.parentElement || h),
            h.style.transform === d)
          )
            return;
          h.style.transform = d;
          const { contentWidth: p, contentHeight: f } =
            this.calculateContentDim();
          ((n.width = p), (n.height = f), this.emit("afterTransform"));
        }
        updateMetrics(e = !1) {
          var t;
          if (!this || this.state === wa.Destroy) return;
          if (this.isContentLoading) return;
          const i = Math.max(
              1,
              (null === (t = window.visualViewport) || void 0 === t
                ? void 0
                : t.scale) || 1,
            ),
            { container: n, content: s } = this,
            r = s instanceof HTMLImageElement,
            o = n.getBoundingClientRect(),
            a = getComputedStyle(this.container);
          let l = o.width * i,
            c = o.height * i;
          const u = parseFloat(a.paddingTop) + parseFloat(a.paddingBottom),
            d = l - (parseFloat(a.paddingLeft) + parseFloat(a.paddingRight)),
            h = c - u;
          this.containerRect = {
            width: l,
            height: c,
            innerWidth: d,
            innerHeight: h,
          };
          let p = this.option("width") || "auto",
            f = this.option("height") || "auto";
          ("auto" === p &&
            (p =
              parseFloat(s.dataset.width || "") ||
              ((e) => {
                let t = 0;
                return (
                  (t =
                    e instanceof HTMLImageElement
                      ? e.naturalWidth
                      : e instanceof SVGElement
                        ? e.width.baseVal.value
                        : Math.max(e.offsetWidth, e.scrollWidth)),
                  t || 0
                );
              })(s)),
            "auto" === f &&
              (f =
                parseFloat(s.dataset.height || "") ||
                ((e) => {
                  let t = 0;
                  return (
                    (t =
                      e instanceof HTMLImageElement
                        ? e.naturalHeight
                        : e instanceof SVGElement
                          ? e.height.baseVal.value
                          : Math.max(e.offsetHeight, e.scrollHeight)),
                    t || 0
                  );
                })(s)));
          let m =
            s.parentElement instanceof HTMLPictureElement ? s.parentElement : s;
          this.option("transformParent") && (m = m.parentElement || m);
          const g = m.getAttribute("style") || "";
          (m.style.setProperty("transform", "none", "important"),
            r && ((m.style.width = ""), (m.style.height = "")),
            m.offsetHeight);
          const v = s.getBoundingClientRect();
          let b = v.width * i,
            y = v.height * i,
            w = 0,
            x = 0;
          (r &&
            (Math.abs(p - b) > 1 || Math.abs(f - y) > 1) &&
            ({
              width: b,
              height: y,
              top: w,
              left: x,
            } = ((e, t, i, n) => {
              const s = i / n;
              return (
                s > e / t ? ((i = e), (n = e / s)) : ((i = t * s), (n = t)),
                { width: i, height: n, top: 0.5 * (t - n), left: 0.5 * (e - i) }
              );
            })(b, y, p, f)),
            (this.contentRect = Object.assign(
              Object.assign({}, this.contentRect),
              {
                top: v.top - o.top + w,
                bottom: o.bottom - v.bottom + w,
                left: v.left - o.left + x,
                right: o.right - v.right + x,
                fitWidth: b,
                fitHeight: y,
                width: b,
                height: y,
                fullWidth: p,
                fullHeight: f,
              },
            )),
            (m.style.cssText = g),
            r && ((m.style.width = `${b}px`), (m.style.height = `${y}px`)),
            this.setTransform(),
            !0 !== e && this.emit("refresh"),
            this.ignoreBounds ||
              (sa(this.targetScale) < sa(this.minScale)
                ? this.zoomTo(this.minScale, { friction: 0 })
                : this.targetScale > this.maxScale
                  ? this.zoomTo(this.maxScale, { friction: 0 })
                  : this.state === wa.Init ||
                    this.checkBounds().inBounds ||
                    this.requestTick()),
            this.updateControls());
        }
        getBounds() {
          const e = this.option("bounds");
          if ("auto" !== e) return e;
          const { contentWidth: t, contentHeight: i } =
            this.calculateContentDim(this.target);
          let n = 0,
            s = 0,
            r = 0,
            o = 0;
          const a = this.option("infinite");
          if (!0 === a || (this.lockedAxis && a === this.lockedAxis))
            ((n = -1 / 0), (r = 1 / 0), (s = -1 / 0), (o = 1 / 0));
          else {
            let { containerRect: e, contentRect: a } = this,
              l = sa(this.contentRect.fitWidth * this.targetScale, 1e3),
              c = sa(this.contentRect.fitHeight * this.targetScale, 1e3),
              { innerWidth: u, innerHeight: d } = e;
            if (
              (this.containerRect.width === l && (u = e.width),
              this.containerRect.width === c && (d = e.height),
              t > u)
            ) {
              ((r = 0.5 * (t - u)), (n = -1 * r));
              let e = 0.5 * (a.right - a.left);
              ((n += e), (r += e));
            }
            if (
              (this.contentRect.fitWidth > u &&
                t < u &&
                ((n -= 0.5 * (this.contentRect.fitWidth - u)),
                (r -= 0.5 * (this.contentRect.fitWidth - u))),
              i > d)
            ) {
              ((o = 0.5 * (i - d)), (s = -1 * o));
              let e = 0.5 * (a.bottom - a.top);
              ((s += e), (o += e));
            }
            this.contentRect.fitHeight > d &&
              i < d &&
              ((n -= 0.5 * (this.contentRect.fitHeight - d)),
              (r -= 0.5 * (this.contentRect.fitHeight - d)));
          }
          return { x: { min: n, max: r }, y: { min: s, max: o } };
        }
        updateControls() {
          const e = this,
            t = e.container,
            {
              panMode: i,
              contentRect: n,
              fullScale: s,
              targetScale: r,
              coverScale: o,
              maxScale: a,
              minScale: l,
            } = e;
          let c =
              {
                toggleMax: r - l < 0.5 * (a - l) ? a : l,
                toggleCover: r - l < 0.5 * (o - l) ? o : l,
                toggleZoom: r - l < 0.5 * (s - l) ? s : l,
              }[e.option("click") || ""] || l,
            u = e.canZoomIn(),
            d = e.canZoomOut(),
            h = d && "drag" === i;
          (sa(r) < sa(l) && !this.panOnlyZoomed && (h = !0),
            (sa(n.width, 1) > sa(n.fitWidth, 1) ||
              sa(n.height, 1) > sa(n.fitHeight, 1)) &&
              (h = !0),
            sa(n.width * r, 1) < sa(n.fitWidth, 1) && (h = !1),
            "mousemove" === i && (h = !1));
          let p = u && sa(c) > sa(r),
            f = !p && !h && d && sa(c) < sa(r);
          (ca(t, this.cn("canZoomIn"), p),
            ca(t, this.cn("canZoomOut"), f),
            ca(t, this.cn("isDraggable"), h));
          for (const e of t.querySelectorAll('[data-panzoom-action="zoomIn"]'))
            u
              ? (e.removeAttribute("disabled"), e.removeAttribute("tabindex"))
              : (e.setAttribute("disabled", ""),
                e.setAttribute("tabindex", "-1"));
          for (const e of t.querySelectorAll('[data-panzoom-action="zoomOut"]'))
            d
              ? (e.removeAttribute("disabled"), e.removeAttribute("tabindex"))
              : (e.setAttribute("disabled", ""),
                e.setAttribute("tabindex", "-1"));
          for (const e of t.querySelectorAll(
            '[data-panzoom-action="toggleZoom"],[data-panzoom-action="iterateZoom"]',
          )) {
            u || d
              ? (e.removeAttribute("disabled"), e.removeAttribute("tabindex"))
              : (e.setAttribute("disabled", ""),
                e.setAttribute("tabindex", "-1"));
            const t = e.querySelector("g");
            t && (t.style.display = u ? "" : "none");
          }
        }
        panTo({
          x: e = this.target.e,
          y: t = this.target.f,
          scale: i = this.targetScale,
          friction: n = this.option("friction"),
          angle: s = 0,
          originX: r = 0,
          originY: o = 0,
          flipX: a = !1,
          flipY: l = !1,
          ignoreBounds: c = !1,
        }) {
          this.state !== wa.Destroy &&
            this.applyChange({
              panX: e - this.target.e,
              panY: t - this.target.f,
              scale: i / this.targetScale,
              angle: s,
              originX: r,
              originY: o,
              friction: n,
              flipX: a,
              flipY: l,
              ignoreBounds: c,
            });
        }
        applyChange({
          panX: e = 0,
          panY: t = 0,
          scale: i = 1,
          angle: n = 0,
          originX: s = -this.current.e,
          originY: r = -this.current.f,
          friction: o = this.option("friction"),
          flipX: a = !1,
          flipY: l = !1,
          ignoreBounds: c = !1,
          bounce: u = this.option("bounce"),
        }) {
          if (this.state === wa.Destroy) return;
          (this.rAF && (cancelAnimationFrame(this.rAF), (this.rAF = null)),
            (this.friction = o || 0),
            (this.ignoreBounds = c));
          const { current: d } = this,
            h = d.e,
            p = d.f,
            f = this.getMatrix(this.target);
          let m = new DOMMatrix()
            .translate(h, p)
            .translate(s, r)
            .translate(e, t);
          if (this.option("zoom")) {
            if (!c) {
              const e = this.targetScale,
                t = this.minScale,
                n = this.maxScale;
              (e * i < t && (i = t / e), e * i > n && (i = n / e));
            }
            m = m.scale(i);
          }
          ((m = m.translate(-s, -r).translate(-h, -p).multiply(f)),
            n && (m = m.rotate(n)),
            a && (m = m.scale(-1, 1)),
            l && (m = m.scale(1, -1)));
          for (const e of xa)
            "e" !== e &&
            "f" !== e &&
            (m[e] > this.minScale + 1e-5 || m[e] < this.minScale - 1e-5)
              ? (this.target[e] = m[e])
              : (this.target[e] = sa(m[e], 1e3));
          ((this.targetScale < this.scale ||
            Math.abs(i - 1) > 0.1 ||
            "mousemove" === this.panMode ||
            !1 === u) &&
            !c &&
            this.clampTargetBounds(),
            this.isResting || ((this.state = wa.Panning), this.requestTick()));
        }
        stop(e = !1) {
          if (this.state === wa.Init || this.state === wa.Destroy) return;
          const t = this.isTicking;
          (this.rAF && (cancelAnimationFrame(this.rAF), (this.rAF = null)),
            (this.isBouncingX = !1),
            (this.isBouncingY = !1));
          for (const t of xa)
            ((this.velocity[t] = 0),
              "current" === e
                ? (this.current[t] = this.target[t])
                : "target" === e && (this.target[t] = this.current[t]));
          (this.setTransform(),
            Ca(this.container, "is-scaling"),
            Ca(this.container, "is-animating"),
            (this.isTicking = !1),
            (this.state = wa.Ready),
            t && (this.emit("endAnimation"), this.updateControls()));
        }
        requestTick() {
          (this.isTicking ||
            (this.emit("startAnimation"),
            this.updateControls(),
            Pa(this.container, "is-animating"),
            this.isScaling && Pa(this.container, "is-scaling")),
            (this.isTicking = !0),
            this.rAF ||
              (this.rAF = requestAnimationFrame(() => this.animate())));
        }
        panWithMouse(e, t = this.option("mouseMoveFriction")) {
          if (((this.pmme = e), "mousemove" !== this.panMode || !e)) return;
          if (sa(this.targetScale) <= sa(this.minScale)) return;
          this.emit("mouseMove", e);
          const { container: i, containerRect: n, contentRect: s } = this,
            r = n.width,
            o = n.height,
            a = i.getBoundingClientRect(),
            l = (e.clientX || 0) - a.left,
            c = (e.clientY || 0) - a.top;
          let { contentWidth: u, contentHeight: d } = this.calculateContentDim(
            this.target,
          );
          const h = this.option("mouseMoveFactor");
          h > 1 && (u !== r && (u *= h), d !== o && (d *= h));
          let p = 0.5 * (u - r) - (((l / r) * 100) / 100) * (u - r);
          p += 0.5 * (s.right - s.left);
          let f = 0.5 * (d - o) - (((c / o) * 100) / 100) * (d - o);
          ((f += 0.5 * (s.bottom - s.top)),
            this.applyChange({
              panX: p - this.target.e,
              panY: f - this.target.f,
              friction: t,
            }));
        }
        zoomWithWheel(e) {
          if (this.state === wa.Destroy || this.state === wa.Init) return;
          const t = Date.now();
          if (t - this.pwt < 45) return void e.preventDefault();
          this.pwt = t;
          var i = [-e.deltaX || 0, -e.deltaY || 0, -e.detail || 0].reduce(
            function (e, t) {
              return Math.abs(t) > Math.abs(e) ? t : e;
            },
          );
          const n = Math.max(-1, Math.min(1, i)),
            { targetScale: s, maxScale: r, minScale: o } = this;
          let a = (s * (100 + 45 * n)) / 100;
          (sa(a) < sa(o) && sa(s) <= sa(o)
            ? ((this.cwd += Math.abs(n)), (a = o))
            : sa(a) > sa(r) && sa(s) >= sa(r)
              ? ((this.cwd += Math.abs(n)), (a = r))
              : ((this.cwd = 0), (a = Math.max(Math.min(a, r), o))),
            this.cwd > this.option("wheelLimit") ||
              (e.preventDefault(),
              sa(a) !== sa(s) && this.zoomTo(a, { event: e })));
        }
        canZoomIn() {
          return (
            this.option("zoom") &&
            (sa(this.contentRect.width, 1) < sa(this.contentRect.fitWidth, 1) ||
              sa(this.targetScale) < sa(this.maxScale))
          );
        }
        canZoomOut() {
          return (
            this.option("zoom") && sa(this.targetScale) > sa(this.minScale)
          );
        }
        zoomIn(e = 1.25, t) {
          this.zoomTo(this.targetScale * e, t);
        }
        zoomOut(e = 0.8, t) {
          this.zoomTo(this.targetScale * e, t);
        }
        zoomToFit(e) {
          this.zoomTo("fit", e);
        }
        zoomToCover(e) {
          this.zoomTo("cover", e);
        }
        zoomToFull(e) {
          this.zoomTo("full", e);
        }
        zoomToMax(e) {
          this.zoomTo("max", e);
        }
        toggleZoom(e) {
          this.zoomTo(
            this.targetScale - this.minScale <
              0.5 * (this.fullScale - this.minScale)
              ? "full"
              : "fit",
            e,
          );
        }
        toggleMax(e) {
          this.zoomTo(
            this.targetScale - this.minScale <
              0.5 * (this.maxScale - this.minScale)
              ? "max"
              : "fit",
            e,
          );
        }
        toggleCover(e) {
          this.zoomTo(
            this.targetScale - this.minScale <
              0.5 * (this.coverScale - this.minScale)
              ? "cover"
              : "fit",
            e,
          );
        }
        iterateZoom(e) {
          this.zoomTo("next", e);
        }
        zoomTo(
          e = 1,
          {
            friction: t = "auto",
            originX: i = 0,
            originY: n = 0,
            event: s,
          } = {},
        ) {
          if (this.isContentLoading || this.state === wa.Destroy) return;
          const { targetScale: r } = this;
          this.stop();
          let o = 1;
          if (("mousemove" === this.panMode && (s = this.pmme || s), s)) {
            const e = this.content.getBoundingClientRect(),
              t = s.clientX || 0,
              r = s.clientY || 0;
            ((i = t - e.left - 0.5 * e.width),
              (n = r - e.top - 0.5 * e.height));
          }
          const a = this.fullScale,
            l = this.maxScale;
          let c = this.coverScale;
          ("number" == typeof e
            ? (o = e / r)
            : ("next" === e &&
                (a - c < 0.2 && (c = a),
                (e = r < a - 1e-5 ? "full" : r < l - 1e-5 ? "max" : "fit")),
              (o =
                "full" === e
                  ? a / r || 1
                  : "cover" === e
                    ? c / r || 1
                    : "max" === e
                      ? l / r || 1
                      : 1 / r || 1)),
            (t = "auto" === t ? (o > 1 ? 0.15 : 0.25) : t),
            this.applyChange({ scale: o, originX: i, originY: n, friction: t }),
            s && "mousemove" === this.panMode && this.panWithMouse(s, t));
        }
        rotateCCW() {
          this.applyChange({ angle: -90 });
        }
        rotateCW() {
          this.applyChange({ angle: 90 });
        }
        flipX() {
          this.applyChange({ flipX: !0 });
        }
        flipY() {
          this.applyChange({ flipY: !0 });
        }
        fitX() {
          this.stop("target");
          const { containerRect: e, contentRect: t, target: i } = this;
          this.applyChange({
            panX: 0.5 * e.width - (t.left + 0.5 * t.fitWidth) - i.e,
            panY: 0.5 * e.height - (t.top + 0.5 * t.fitHeight) - i.f,
            scale: e.width / t.fitWidth / this.targetScale,
            originX: 0,
            originY: 0,
            ignoreBounds: !0,
          });
        }
        fitY() {
          this.stop("target");
          const { containerRect: e, contentRect: t, target: i } = this;
          this.applyChange({
            panX: 0.5 * e.width - (t.left + 0.5 * t.fitWidth) - i.e,
            panY: 0.5 * e.innerHeight - (t.top + 0.5 * t.fitHeight) - i.f,
            scale: e.height / t.fitHeight / this.targetScale,
            originX: 0,
            originY: 0,
            ignoreBounds: !0,
          });
        }
        toggleFS() {
          const { container: e } = this,
            t = this.cn("inFullscreen"),
            i = this.cn("htmlHasFullscreen");
          e.classList.toggle(t);
          const n = e.classList.contains(t);
          (n
            ? (document.documentElement.classList.add(i),
              document.addEventListener("keydown", this.onKeydown, !0))
            : (document.documentElement.classList.remove(i),
              document.removeEventListener("keydown", this.onKeydown, !0)),
            this.updateMetrics(),
            this.emit(n ? "enterFS" : "exitFS"));
        }
        getMatrix(e = this.current) {
          const { a: t, b: i, c: n, d: s, e: r, f: o } = e;
          return new DOMMatrix([t, i, n, s, r, o]);
        }
        reset(e) {
          if (this.state !== wa.Init && this.state !== wa.Destroy) {
            this.stop("current");
            for (const e of xa) this.target[e] = Ma[e];
            ((this.target.a = this.minScale),
              (this.target.d = this.minScale),
              this.clampTargetBounds(),
              this.isResting ||
                ((this.friction = void 0 === e ? this.option("friction") : e),
                (this.state = wa.Panning),
                this.requestTick()));
          }
        }
        destroy() {
          (this.stop(),
            (this.state = wa.Destroy),
            this.detachEvents(),
            this.detachObserver());
          const { container: e, content: t } = this,
            i = this.option("classes") || {};
          for (const t of Object.values(i)) e.classList.remove(t + "");
          (t &&
            (t.removeEventListener("load", this.onLoad),
            t.removeEventListener("error", this.onError)),
            this.detachPlugins());
        }
      }
      (Object.defineProperty(Aa, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: _a,
      }),
        Object.defineProperty(Aa, "Plugins", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: {},
        }));
      const La = function (e, t) {
          let i = !0;
          return (...n) => {
            i &&
              ((i = !1),
              e(...n),
              setTimeout(() => {
                i = !0;
              }, t));
          };
        },
        za = (e, t) => {
          let i = [];
          return (
            e.childNodes.forEach((e) => {
              e.nodeType !== Node.ELEMENT_NODE ||
                (t && !e.matches(t)) ||
                i.push(e);
            }),
            i
          );
        };
      var Da;
      !(function (e) {
        ((e[(e.Init = 0)] = "Init"),
          (e[(e.Ready = 1)] = "Ready"),
          (e[(e.Destroy = 2)] = "Destroy"));
      })(Da || (Da = {}));
      const Ra = (e) => {
          if (
            ("string" == typeof e && (e = { html: e }),
            !(e instanceof String || e instanceof HTMLElement))
          ) {
            const t = e.thumb;
            void 0 !== t &&
              ("string" == typeof t && (e.thumbSrc = t),
              t instanceof HTMLImageElement &&
                ((e.thumbEl = t), (e.thumbElSrc = t.src), (e.thumbSrc = t.src)),
              delete e.thumb);
          }
          return Object.assign(
            {
              html: "",
              el: null,
              isDom: !1,
              class: "",
              index: -1,
              dim: 0,
              gap: 0,
              pos: 0,
              transition: !1,
            },
            e,
          );
        },
        Ia = (e = {}) =>
          Object.assign({ index: -1, slides: [], dim: 0, pos: -1 }, e);
      class Fa extends ba {
        constructor(e, t) {
          (super(t),
            Object.defineProperty(this, "instance", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: e,
            }));
        }
        attach() {}
        detach() {}
      }
      class ja extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "isDynamic", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "list", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }));
        }
        onRefresh() {
          this.refresh();
        }
        build() {
          let e = this.list;
          return (
            e ||
              ((e = document.createElement("ul")),
              Pa(e, this.cn("list")),
              e.setAttribute("role", "tablist"),
              this.instance.container.appendChild(e),
              Pa(this.instance.container, this.cn("hasDots")),
              (this.list = e)),
            e
          );
        }
        refresh() {
          var e;
          const t = this.instance.pages.length,
            i = Math.min(2, this.option("minCount")),
            n = Math.max(2e3, this.option("maxCount")),
            s = this.option("dynamicFrom");
          if (t < i || t > n) return void this.cleanup();
          const r = "number" == typeof s && t > 5 && t >= s,
            o =
              !this.list ||
              this.isDynamic !== r ||
              this.list.children.length !== t;
          o && this.cleanup();
          const a = this.build();
          if ((ca(a, this.cn("isDynamic"), !!r), o))
            for (let e = 0; e < t; e++) a.append(this.createItem(e));
          let l,
            c = 0;
          for (const t of [...a.children]) {
            const i = c === this.instance.page;
            (i && (l = t),
              ca(t, this.cn("isCurrent"), i),
              null === (e = t.children[0]) ||
                void 0 === e ||
                e.setAttribute("aria-selected", i ? "true" : "false"));
            for (const e of ["isBeforePrev", "isPrev", "isNext", "isAfterNext"])
              Ca(t, this.cn(e));
            c++;
          }
          if (((l = l || a.firstChild), r && l)) {
            const e = l.previousElementSibling,
              t = e && e.previousElementSibling;
            (Pa(e, this.cn("isPrev")), Pa(t, this.cn("isBeforePrev")));
            const i = l.nextElementSibling,
              n = i && i.nextElementSibling;
            (Pa(i, this.cn("isNext")), Pa(n, this.cn("isAfterNext")));
          }
          this.isDynamic = r;
        }
        createItem(e = 0) {
          var t;
          const i = document.createElement("li");
          i.setAttribute("role", "presentation");
          const n = aa(
            this.instance
              .localize(this.option("dotTpl"), [["%d", e + 1]])
              .replace(/\%i/g, e + ""),
          );
          return (
            i.appendChild(n),
            null === (t = i.children[0]) ||
              void 0 === t ||
              t.setAttribute("role", "tab"),
            i
          );
        }
        cleanup() {
          (this.list && (this.list.remove(), (this.list = null)),
            (this.isDynamic = !1),
            Ca(this.instance.container, this.cn("hasDots")));
        }
        attach() {
          this.instance.on(["refresh", "change"], this.onRefresh);
        }
        detach() {
          (this.instance.off(["refresh", "change"], this.onRefresh),
            this.cleanup());
        }
      }
      Object.defineProperty(ja, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
          classes: {
            list: "f-carousel__dots",
            isDynamic: "is-dynamic",
            hasDots: "has-dots",
            dot: "f-carousel__dot",
            isBeforePrev: "is-before-prev",
            isPrev: "is-prev",
            isCurrent: "is-current",
            isNext: "is-next",
            isAfterNext: "is-after-next",
          },
          dotTpl:
            '<button type="button" data-carousel-page="%i" aria-label="{{GOTO}}"><span class="f-carousel__dot" aria-hidden="true"></span></button>',
          dynamicFrom: 11,
          maxCount: 1 / 0,
          minCount: 2,
        },
      });
      class Ba extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "container", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "prev", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "next", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }));
        }
        onRefresh() {
          const e = this.instance,
            t = e.pages.length,
            i = e.page;
          if (t < 2) return void this.cleanup();
          this.build();
          let n = this.prev,
            s = this.next;
          n &&
            s &&
            (n.removeAttribute("disabled"),
            s.removeAttribute("disabled"),
            e.isInfinite ||
              (i <= 0 && n.setAttribute("disabled", ""),
              i >= t - 1 && s.setAttribute("disabled", "")));
        }
        createButton(e) {
          const t = this.instance,
            i = document.createElement("button");
          (i.setAttribute("tabindex", "0"),
            i.setAttribute("title", t.localize(`{{${e.toUpperCase()}}}`)),
            Pa(
              i,
              this.cn("button") +
                " " +
                this.cn("next" === e ? "isNext" : "isPrev"),
            ));
          const n = t.isRTL ? ("next" === e ? "prev" : "next") : e;
          var s;
          return (
            (i.innerHTML = t.localize(this.option(`${n}Tpl`))),
            (i.dataset[
              `carousel${((s = e), s ? (s.match("^[a-z]") ? s.charAt(0).toUpperCase() + s.substring(1) : s) : "")}`
            ] = "true"),
            i
          );
        }
        build() {
          let e = this.container;
          (e ||
            ((this.container = e = document.createElement("div")),
            Pa(e, this.cn("container")),
            this.instance.container.appendChild(e)),
            this.next || (this.next = e.appendChild(this.createButton("next"))),
            this.prev ||
              (this.prev = e.appendChild(this.createButton("prev"))));
        }
        cleanup() {
          (this.prev && this.prev.remove(),
            this.next && this.next.remove(),
            this.container && this.container.remove(),
            (this.prev = null),
            (this.next = null),
            (this.container = null));
        }
        attach() {
          this.instance.on(["refresh", "change"], this.onRefresh);
        }
        detach() {
          (this.instance.off(["refresh", "change"], this.onRefresh),
            this.cleanup());
        }
      }
      Object.defineProperty(Ba, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
          classes: {
            container: "f-carousel__nav",
            button: "f-button",
            isNext: "is-next",
            isPrev: "is-prev",
          },
          nextTpl:
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" tabindex="-1"><path d="M9 3l9 9-9 9"/></svg>',
          prevTpl:
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" tabindex="-1"><path d="M15 3l-9 9 9 9"/></svg>',
        },
      });
      class $a extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "selectedIndex", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "target", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "nav", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }));
        }
        addAsTargetFor(e) {
          ((this.target = this.instance), (this.nav = e), this.attachEvents());
        }
        addAsNavFor(e) {
          ((this.nav = this.instance), (this.target = e), this.attachEvents());
        }
        attachEvents() {
          this.nav &&
            this.target &&
            ((this.nav.options.initialSlide = this.target.options.initialPage),
            this.nav.on("ready", this.onNavReady),
            this.nav.state === Da.Ready && this.onNavReady(this.nav),
            this.target.on("ready", this.onTargetReady),
            this.target.state === Da.Ready && this.onTargetReady(this.target));
        }
        onNavReady(e) {
          (e.on("createSlide", this.onNavCreateSlide),
            e.on("Panzoom.click", this.onNavClick),
            e.on("Panzoom.touchEnd", this.onNavTouch),
            this.onTargetChange());
        }
        onTargetReady(e) {
          (e.on("change", this.onTargetChange),
            e.on("Panzoom.refresh", this.onTargetChange),
            this.onTargetChange());
        }
        onNavClick(e, t, i) {
          i.pointerType || this.onNavTouch(e, e.panzoom, i);
        }
        onNavTouch(e, t, i) {
          var n, s;
          if (Math.abs(t.dragOffset.x) > 3 || Math.abs(t.dragOffset.y) > 3)
            return;
          const r = i.target,
            { nav: o, target: a } = this;
          if (!o || !a || !r) return;
          const l = r.closest("[data-index]");
          if ((i.stopPropagation(), i.preventDefault(), !l)) return;
          const c = parseInt(l.dataset.index || "", 10) || 0,
            u = a.getPageForSlide(c),
            d = o.getPageForSlide(c);
          (o.slideTo(d),
            a.slideTo(u, {
              friction:
                null ===
                  (s =
                    null === (n = this.nav) || void 0 === n
                      ? void 0
                      : n.plugins) || void 0 === s
                  ? void 0
                  : s.Sync.option("friction"),
            }),
            this.markSelectedSlide(c));
        }
        onNavCreateSlide(e, t) {
          t.index === this.selectedIndex && this.markSelectedSlide(t.index);
        }
        onTargetChange() {
          const { target: e, nav: t } = this;
          if (!e || !t) return;
          if (t.state !== Da.Ready || e.state !== Da.Ready) return;
          const i = e.pages[e.page].slides[0].index,
            n = t.getPageForSlide(i);
          (this.markSelectedSlide(i), t.slideTo(n));
        }
        markSelectedSlide(e) {
          const { nav: t } = this;
          t &&
            t.state === Da.Ready &&
            ((this.selectedIndex = e),
            [...t.slides].map((t) => {
              t.el &&
                t.el.classList[t.index === e ? "add" : "remove"](
                  "is-nav-selected",
                );
            }));
        }
        attach() {
          let e = this.options.target,
            t = this.options.nav;
          e ? this.addAsNavFor(e) : t && this.addAsTargetFor(t);
        }
        detach() {
          const e = this,
            t = e.nav,
            i = e.target;
          (t &&
            (t.off("ready", e.onNavReady),
            t.off("createSlide", e.onNavCreateSlide),
            t.off("Panzoom.click", e.onNavClick),
            t.off("Panzoom.touchEnd", e.onNavTouch)),
            (this.nav = null),
            i &&
              (i.off("ready", e.onTargetReady),
              i.off("refresh", e.onTargetChange),
              i.off("change", e.onTargetChange)),
            (this.target = null));
        }
      }
      Object.defineProperty($a, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: { friction: 0.35 },
      });
      const Na = { Navigation: Ba, Dots: ja, Sync: $a };
      class Ha extends ya {
        get axis() {
          return this.isHorizontal ? "e" : "f";
        }
        get isEnabled() {
          return this.state === Da.Ready;
        }
        get isInfinite() {
          let e = !1;
          const { contentDim: t, viewportDim: i, pages: n, slides: s } = this;
          return (
            n.length >= 2 && t + s[0].dim >= i && (e = this.option("infinite")),
            e
          );
        }
        get isRTL() {
          return "rtl" === this.option("direction");
        }
        get isHorizontal() {
          return "x" === this.option("axis");
        }
        constructor(e, t = {}, i = {}) {
          if (
            (super(),
            Object.defineProperty(this, "userOptions", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: {},
            }),
            Object.defineProperty(this, "userPlugins", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: {},
            }),
            Object.defineProperty(this, "bp", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "",
            }),
            Object.defineProperty(this, "lp", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "state", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: Da.Init,
            }),
            Object.defineProperty(this, "page", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "prevPage", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "container", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "viewport", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "track", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "slides", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: [],
            }),
            Object.defineProperty(this, "pages", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: [],
            }),
            Object.defineProperty(this, "panzoom", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "inTransition", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: new Set(),
            }),
            Object.defineProperty(this, "contentDim", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "viewportDim", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            "string" == typeof e && (e = document.querySelector(e)),
            !e || !Ea(e))
          )
            throw new Error("No Element found");
          ((this.container = e),
            (this.slideNext = La(this.slideNext.bind(this), 150)),
            (this.slidePrev = La(this.slidePrev.bind(this), 150)),
            (this.userOptions = t),
            (this.userPlugins = i),
            queueMicrotask(() => {
              this.processOptions();
            }));
        }
        processOptions() {
          const e = ga({}, Ha.defaults, this.userOptions);
          let t = "";
          const i = e.breakpoints;
          if (i && ma(i))
            for (const [n, s] of Object.entries(i))
              window.matchMedia(n).matches && ma(s) && ((t += n), ga(e, s));
          (t === this.bp && this.state !== Da.Init) ||
            ((this.bp = t),
            this.state === Da.Ready &&
              (e.initialSlide = this.pages[this.page].slides[0].index),
            this.state !== Da.Init && this.destroy(),
            super.setOptions(e),
            !1 === this.option("enabled")
              ? this.attachEvents()
              : setTimeout(() => {
                  this.init();
                }, 0));
        }
        init() {
          ((this.state = Da.Init),
            this.emit("init"),
            this.attachPlugins(
              Object.assign(Object.assign({}, Ha.Plugins), this.userPlugins),
            ),
            this.initLayout(),
            this.initSlides(),
            this.updateMetrics(),
            this.setInitialPosition(),
            this.initPanzoom(),
            this.attachEvents(),
            (this.state = Da.Ready),
            this.emit("ready"));
        }
        initLayout() {
          const { container: e } = this,
            t = this.option("classes");
          (Pa(e, this.cn("container")),
            ca(e, t.isLTR, !this.isRTL),
            ca(e, t.isRTL, this.isRTL),
            ca(e, t.isVertical, !this.isHorizontal),
            ca(e, t.isHorizontal, this.isHorizontal));
          let i = this.option("viewport") || e.querySelector(`.${t.viewport}`);
          i ||
            ((i = document.createElement("div")),
            Pa(i, t.viewport),
            i.append(...za(e, `.${t.slide}`)),
            e.prepend(i));
          let n = this.option("track") || e.querySelector(`.${t.track}`);
          (n ||
            ((n = document.createElement("div")),
            Pa(n, t.track),
            n.append(...Array.from(i.childNodes))),
            n.setAttribute("aria-live", "polite"),
            i.contains(n) || i.prepend(n),
            (this.viewport = i),
            (this.track = n),
            this.emit("initLayout"));
        }
        initSlides() {
          const { track: e } = this;
          if (e) {
            ((this.slides = []),
              [...za(e, `.${this.cn("slide")}`)].forEach((e) => {
                if (Ea(e)) {
                  const t = Ra({ el: e, isDom: !0, index: this.slides.length });
                  (this.slides.push(t),
                    this.emit("initSlide", t, this.slides.length));
                }
              }));
            for (let e of this.option("slides", [])) {
              const t = Ra(e);
              ((t.index = this.slides.length),
                this.slides.push(t),
                this.emit("initSlide", t, this.slides.length));
            }
            this.emit("initSlides");
          }
        }
        setInitialPage() {
          let e = 0;
          const t = this.option("initialSlide");
          ((e =
            "number" == typeof t
              ? this.getPageForSlide(t)
              : parseInt(this.option("initialPage", 0) + "", 10) || 0),
            (this.page = e));
        }
        setInitialPosition() {
          if (!this.track || !this.pages.length) return;
          const e = this.isHorizontal;
          let t = this.page;
          this.pages[t] || (this.page = t = 0);
          const i = this.pages[t].pos * (this.isRTL && e ? 1 : -1),
            n = e ? `${i}px` : "0",
            s = e ? "0" : `${i}px`;
          ((this.track.style.transform = `translate3d(${n}, ${s}, 0) scale(1)`),
            this.option("adaptiveHeight") && this.setViewportHeight());
        }
        initPanzoom() {
          this.panzoom && (this.panzoom.destroy(), (this.panzoom = null));
          const e = this.option("Panzoom") || {};
          ((this.panzoom = new Aa(
            this.viewport,
            ga(
              {},
              {
                content: this.track,
                zoom: !1,
                panOnlyZoomed: !1,
                lockAxis: this.isHorizontal ? "x" : "y",
                infinite: this.isInfinite,
                click: !1,
                dblClick: !1,
                touch: (e) => !(this.pages.length < 2 && !e.options.infinite),
                bounds: () => this.getBounds(),
                maxVelocity: (e) =>
                  Math.abs(e.target[this.axis] - e.current[this.axis]) <
                  2 * this.viewportDim
                    ? 100
                    : 0,
              },
              e,
            ),
          )),
            this.panzoom.on("*", (e, t, ...i) => {
              this.emit(`Panzoom.${t}`, e, ...i);
            }),
            this.panzoom.on("decel", this.onDecel),
            this.panzoom.on("refresh", this.onRefresh),
            this.panzoom.on("beforeTransform", this.onBeforeTransform),
            this.panzoom.on("endAnimation", this.onEndAnimation));
        }
        attachEvents() {
          const e = this.container;
          (e &&
            (e.addEventListener("click", this.onClick, {
              passive: !1,
              capture: !1,
            }),
            e.addEventListener("slideTo", this.onSlideTo)),
            window.addEventListener("resize", this.onResize));
        }
        createPages() {
          let e = [];
          const { contentDim: t, viewportDim: i } = this;
          let n = this.option("slidesPerPage");
          ("number" != typeof n || t <= i) && (n = 1 / 0);
          let s = 0,
            r = 0,
            o = 0;
          for (const t of this.slides)
            ((!e.length || r + t.dim > i || o === n) &&
              (e.push(Ia()), (s = e.length - 1), (r = 0), (o = 0)),
              e[s].slides.push(t),
              (r += t.dim + t.gap),
              o++);
          return e;
        }
        processPages() {
          const e = this.pages,
            { contentDim: t, viewportDim: i } = this,
            n = this.option("center"),
            s = this.option("fill"),
            r = s && n && t > i && !this.isInfinite;
          if (
            (e.forEach((e, s) => {
              ((e.index = s), (e.pos = e.slides[0].pos), (e.dim = 0));
              for (const [t, i] of e.slides.entries())
                ((e.dim += i.dim), t < e.slides.length - 1 && (e.dim += i.gap));
              r && e.pos + 0.5 * e.dim < 0.5 * i
                ? (e.pos = 0)
                : r && e.pos + 0.5 * e.dim >= t - 0.5 * i
                  ? (e.pos = t - i)
                  : n && (e.pos += -0.5 * (i - e.dim));
            }),
            e.forEach((e, n) => {
              (s &&
                !this.isInfinite &&
                t > i &&
                ((e.pos = Math.max(e.pos, 0)),
                (e.pos = Math.min(e.pos, t - i))),
                (e.pos = sa(e.pos, 1e3)),
                (e.dim = sa(e.dim, 1e3)),
                e.pos < 0.1 && e.pos > -0.1 && (e.pos = 0));
            }),
            this.isInfinite)
          )
            return e;
          const o = [];
          let a;
          return (
            e.forEach((e) => {
              const t = Object.assign({}, e);
              a && t.pos === a.pos
                ? ((a.dim += t.dim), (a.slides = [...a.slides, ...t.slides]))
                : ((t.index = o.length), (a = t), o.push(t));
            }),
            o
          );
        }
        getPageFromIndex(e = 0) {
          const t = this.pages.length;
          let i;
          return (
            (e = parseInt((e || 0).toString()) || 0),
            (i = this.isInfinite
              ? ((e % t) + t) % t
              : Math.max(Math.min(e, t - 1), 0)),
            i
          );
        }
        getSlideMetrics(e) {
          var t;
          const i = this.isHorizontal ? "width" : "height";
          let n = 0,
            s = 0,
            r = e.el;
          if (
            (r
              ? (n = parseFloat(r.dataset[i] || "") || 0)
              : ((r = document.createElement("div")),
                (r.style.visibility = "hidden"),
                Pa(r, this.cn("slide") + " " + e.class),
                (this.track || document.body).prepend(r)),
            n)
          )
            ((r.style[i] = `${n}px`),
              (r.style["width" === i ? "height" : "width"] = ""));
          else {
            const e = Math.max(
              1,
              (null === (t = window.visualViewport) || void 0 === t
                ? void 0
                : t.scale) || 1,
            );
            n = r.getBoundingClientRect()[i] * e;
          }
          const o = getComputedStyle(r);
          return (
            "content-box" === o.boxSizing &&
              (this.isHorizontal
                ? ((n += parseFloat(o.paddingLeft) || 0),
                  (n += parseFloat(o.paddingRight) || 0))
                : ((n += parseFloat(o.paddingTop) || 0),
                  (n += parseFloat(o.paddingBottom) || 0))),
            (s =
              parseFloat(
                o[this.isHorizontal ? "marginRight" : "marginBottom"],
              ) || 0),
            e.el || r.remove(),
            { dim: sa(n, 1e3), gap: sa(s, 1e3) }
          );
        }
        getBounds() {
          const { isInfinite: e, isRTL: t, isHorizontal: i, pages: n } = this;
          let s = { min: 0, max: 0 };
          if (e) s = { min: -1 / 0, max: 1 / 0 };
          else if (n.length) {
            const e = n[0].pos,
              r = n[n.length - 1].pos;
            s = t && i ? { min: e, max: r } : { min: -1 * r, max: -1 * e };
          }
          return {
            x: i ? s : { min: 0, max: 0 },
            y: i ? { min: 0, max: 0 } : s,
          };
        }
        repositionSlides() {
          let e,
            {
              isHorizontal: t,
              isRTL: i,
              isInfinite: n,
              viewport: s,
              viewportDim: r,
              contentDim: o,
              page: a,
              pages: l,
              slides: c,
              panzoom: u,
            } = this,
            d = 0,
            h = 0,
            p = 0,
            f = 0;
          (u ? (f = -1 * u.current[this.axis]) : l[a] && (f = l[a].pos || 0),
            (e = t ? (i ? "right" : "left") : "top"),
            i && t && (f *= -1));
          for (const t of c)
            t.el
              ? ("top" === e
                  ? ((t.el.style.right = ""), (t.el.style.left = ""))
                  : (t.el.style.top = ""),
                t.index !== d
                  ? (t.el.style[e] = 0 === h ? "" : `${sa(h, 1e3)}px`)
                  : (t.el.style[e] = ""),
                (p += t.dim + t.gap),
                d++)
              : (h += t.dim + t.gap);
          if (n && p && s) {
            let i = getComputedStyle(s),
              n = "padding",
              a = t ? "Right" : "Bottom",
              l = parseFloat(i[n + (t ? "Left" : "Top")]);
            ((f -= l), (r += l), (r += parseFloat(i[n + a])));
            for (const t of c)
              t.el &&
                (sa(t.pos) < sa(r) &&
                  sa(t.pos + t.dim + t.gap) < sa(f) &&
                  sa(f) > sa(o - r) &&
                  (t.el.style[e] = `${sa(h + p, 1e3)}px`),
                sa(t.pos + t.gap) >= sa(o - r) &&
                  sa(t.pos) > sa(f + r) &&
                  sa(f) < sa(r) &&
                  (t.el.style[e] = `-${sa(p, 1e3)}px`));
          }
          let m,
            g,
            v = [...this.inTransition];
          if ((v.length > 1 && ((m = l[v[0]]), (g = l[v[1]])), m && g)) {
            let t = 0;
            for (const i of c)
              i.el
                ? this.inTransition.has(i.index) &&
                  m.slides.indexOf(i) < 0 &&
                  (i.el.style[e] = `${sa(t + (m.pos - g.pos), 1e3)}px`)
                : (t += i.dim + i.gap);
          }
        }
        createSlideEl(e) {
          const { track: t, slides: i } = this;
          if (!t || !e) return;
          if (e.el) return;
          const n = document.createElement("div");
          (Pa(n, this.cn("slide")),
            Pa(n, e.class),
            Pa(n, e.customClass),
            e.html && (n.innerHTML = e.html));
          const s = [];
          i.forEach((e, t) => {
            e.el && s.push(t);
          });
          const r = e.index;
          let o = null;
          s.length &&
            (o =
              i[
                s.reduce((e, t) => (Math.abs(t - r) < Math.abs(e - r) ? t : e))
              ]);
          const a =
            o && o.el ? (o.index < e.index ? o.el.nextSibling : o.el) : null;
          (t.insertBefore(n, t.contains(a) ? a : null),
            (e.el = n),
            this.emit("createSlide", e));
        }
        removeSlideEl(e, t = !1) {
          const i = e.el;
          if (!i) return;
          if ((Ca(i, this.cn("isSelected")), e.isDom && !t))
            return (
              i.removeAttribute("aria-hidden"),
              i.removeAttribute("data-index"),
              Ca(i, this.cn("isSelected")),
              void (i.style.left = "")
            );
          this.emit("removeSlide", e);
          const n = new CustomEvent("animationend");
          (i.dispatchEvent(n), e.el && e.el.remove(), (e.el = null));
        }
        transitionTo(e = 0, t = this.option("transition")) {
          if (!t) return !1;
          const { pages: i, panzoom: n } = this;
          e = parseInt((e || 0).toString()) || 0;
          const s = this.getPageFromIndex(e);
          if (
            !n ||
            !i[s] ||
            i.length < 2 ||
            Math.abs(i[this.page].slides[0].dim - this.viewportDim) > 1
          )
            return !1;
          const r = e > this.page ? 1 : -1,
            o = this.pages[s].pos * (this.isRTL ? 1 : -1);
          if (this.page === s && sa(o, 1e3) === sa(n.target[this.axis], 1e3))
            return !1;
          this.clearTransitions();
          const a = n.isResting;
          Pa(this.container, this.cn("inTransition"));
          const l = this.pages[this.page].slides[0],
            c = this.pages[s].slides[0];
          (this.inTransition.add(c.index), this.createSlideEl(c));
          let u = l.el,
            d = c.el;
          a || "slide" === t || ((t = "fadeFast"), (u = null));
          const h = this.isRTL ? "next" : "prev",
            p = this.isRTL ? "prev" : "next";
          return (
            u &&
              (this.inTransition.add(l.index),
              (l.transition = t),
              u.addEventListener("animationend", this.onAnimationEnd),
              u.classList.add(`f-${t}Out`, `to-${r > 0 ? p : h}`)),
            d &&
              ((c.transition = t),
              d.addEventListener("animationend", this.onAnimationEnd),
              d.classList.add(`f-${t}In`, `from-${r > 0 ? h : p}`)),
            n.panTo({
              x: this.isHorizontal ? o : 0,
              y: this.isHorizontal ? 0 : o,
              friction: 0,
            }),
            this.onChange(s),
            !0
          );
        }
        manageSlideVisiblity() {
          const e = new Set(),
            t = new Set(),
            i = this.getVisibleSlides(
              parseFloat(this.option("preload", 0) + "") || 0,
            );
          for (const n of this.slides) i.has(n) ? e.add(n) : t.add(n);
          for (const t of this.inTransition) e.add(this.slides[t]);
          for (const t of e) (this.createSlideEl(t), this.lazyLoadSlide(t));
          for (const i of t) e.has(i) || this.removeSlideEl(i);
          (this.markSelectedSlides(), this.repositionSlides());
        }
        markSelectedSlides() {
          if (!this.pages[this.page] || !this.pages[this.page].slides) return;
          const e = "aria-hidden";
          let t = this.cn("isSelected");
          if (t)
            for (const i of this.slides)
              i.el &&
                ((i.el.dataset.index = `${i.index}`),
                this.pages[this.page].slides.includes(i)
                  ? (i.el.classList.contains(t) ||
                      (Pa(i.el, t), this.emit("selectSlide", i)),
                    i.el.removeAttribute(e))
                  : (i.el.classList.contains(t) &&
                      (Ca(i.el, t), this.emit("unselectSlide", i)),
                    i.el.setAttribute(e, "true")));
        }
        flipInfiniteTrack() {
          const e = this.panzoom;
          if (!e || !this.isInfinite) return;
          const t = "x" === this.option("axis") ? "e" : "f",
            { viewportDim: i, contentDim: n } = this;
          let s = e.current[t],
            r = e.target[t] - s,
            o = 0,
            a = 0.5 * i,
            l = n;
          (this.isRTL && this.isHorizontal
            ? (s < -a && ((o = -1), (s += l)), s > l - a && ((o = 1), (s -= l)))
            : (s > a && ((o = 1), (s -= l)),
              s < -l + a && ((o = -1), (s += l))),
            o && ((e.current[t] = s), (e.target[t] = s + r)));
        }
        lazyLoadSlide(e) {
          const t = this,
            i = e && e.el;
          if (!i) return;
          const n = new Set(),
            s = "f-fadeIn";
          i.querySelectorAll("[data-lazy-srcset]").forEach((e) => {
            e instanceof HTMLImageElement && n.add(e);
          });
          let r = Array.from(i.querySelectorAll("[data-lazy-src]"));
          (i.dataset.lazySrc && r.push(i),
            r.map((e) => {
              e instanceof HTMLImageElement
                ? n.add(e)
                : Ea(e) &&
                  ((e.style.backgroundImage = `url('${e.dataset.lazySrc || ""}')`),
                  delete e.dataset.lazySrc);
            }));
          const o = (e, i, n) => {
            (n && (n.remove(), (n = null)),
              i.complete &&
                (i.classList.add(s),
                setTimeout(() => {
                  i.classList.remove(s);
                }, 350),
                (i.style.display = "")),
              this.option("adaptiveHeight") &&
                e.el &&
                this.pages[this.page].slides.indexOf(e) > -1 &&
                (t.updateMetrics(), t.setViewportHeight()),
              this.emit("load", e));
          };
          for (const t of n) {
            let i = null;
            ((t.src = t.dataset.lazySrcset || t.dataset.lazySrc || ""),
              delete t.dataset.lazySrc,
              delete t.dataset.lazySrcset,
              (t.style.display = "none"),
              t.addEventListener("error", () => {
                o(e, t, i);
              }),
              t.addEventListener("load", () => {
                o(e, t, i);
              }),
              setTimeout(() => {
                t.parentNode &&
                  e.el &&
                  (t.complete
                    ? o(e, t, i)
                    : ((i = aa(Ta)), t.parentNode.insertBefore(i, t)));
              }, 300));
          }
        }
        onAnimationEnd(e) {
          var t;
          const i = e.target,
            n = i ? parseInt(i.dataset.index || "", 10) || 0 : -1,
            s = this.slides[n],
            r = e.animationName;
          if (!i || !s || !r) return;
          const o = !!this.inTransition.has(n) && s.transition;
          (o &&
            r.substring(0, o.length + 2) === `f-${o}` &&
            this.inTransition.delete(n),
            this.inTransition.size || this.clearTransitions(),
            n === this.page &&
              (null === (t = this.panzoom) || void 0 === t
                ? void 0
                : t.isResting) &&
              this.emit("settle"));
        }
        onDecel(e, t = 0, i = 0) {
          const { isRTL: n, isHorizontal: s, axis: r, pages: o } = this,
            a = o.length,
            l = Math.abs(Math.atan2(i, t) / (Math.PI / 180));
          let c = 0;
          if (((c = l > 45 && l < 135 ? (s ? 0 : i) : s ? t : 0), !a)) return;
          const u = this.option("dragFree");
          let d = this.page,
            h = n && s ? 1 : -1;
          const p = e.target[r] * h,
            f = e.current[r] * h;
          let { pageIndex: m } = this.getPageFromPosition(p),
            { pageIndex: g } = this.getPageFromPosition(f);
          u
            ? this.onChange(m)
            : (Math.abs(c) > 5
                ? (o[d].dim <
                    document.documentElement[
                      "client" + (this.isHorizontal ? "Width" : "Height")
                    ] -
                      1 && (d = g),
                  (d =
                    n && s ? (c < 0 ? d - 1 : d + 1) : c < 0 ? d + 1 : d - 1))
                : (d = g),
              this.slideTo(d, {
                transition: !1,
                friction: e.option("decelFriction"),
              }));
        }
        onClick(e) {
          const t = e.target,
            i = t && Ea(t) ? t.dataset : null;
          let n, s;
          (i &&
            (void 0 !== i.carouselPage
              ? ((s = "slideTo"), (n = i.carouselPage))
              : void 0 !== i.carouselNext
                ? (s = "slideNext")
                : void 0 !== i.carouselPrev && (s = "slidePrev")),
            s
              ? (e.preventDefault(),
                e.stopPropagation(),
                t && !t.hasAttribute("disabled") && this[s](n))
              : this.emit("click", e));
        }
        onSlideTo(e) {
          const t = e.detail || 0;
          this.slideTo(this.getPageForSlide(t), { friction: 0 });
        }
        onChange(e, t = 0) {
          const i = this.page;
          ((this.prevPage = i),
            (this.page = e),
            this.option("adaptiveHeight") && this.setViewportHeight(),
            e !== i &&
              (this.markSelectedSlides(), this.emit("change", e, i, t)));
        }
        onRefresh() {
          let e = this.contentDim,
            t = this.viewportDim;
          (this.updateMetrics(),
            (this.contentDim === e && this.viewportDim === t) ||
              this.slideTo(this.page, { friction: 0, transition: !1 }));
        }
        onResize() {
          this.option("breakpoints") && this.processOptions();
        }
        onBeforeTransform(e) {
          (this.lp !== e.current[this.axis] &&
            (this.flipInfiniteTrack(), this.manageSlideVisiblity()),
            (this.lp = e.current.e));
        }
        onEndAnimation() {
          this.inTransition.size || this.emit("settle");
        }
        reInit(e = null, t = null) {
          (this.destroy(),
            (this.state = Da.Init),
            (this.userOptions = e || this.userOptions),
            (this.userPlugins = t || this.userPlugins),
            this.processOptions());
        }
        slideTo(
          e = 0,
          {
            friction: t = this.option("friction"),
            transition: i = this.option("transition"),
          } = {},
        ) {
          if (this.state === Da.Destroy) return;
          const {
              axis: n,
              isHorizontal: s,
              isRTL: r,
              pages: o,
              panzoom: a,
            } = this,
            l = o.length,
            c = r && s ? 1 : -1;
          if (!a || !l) return;
          if (this.transitionTo(e, i)) return;
          const u = this.getPageFromIndex(e);
          let d = o[u].pos;
          if (this.isInfinite) {
            const t = this.contentDim,
              i = a.target[n] * c;
            if (2 === l) d += t * Math.floor(parseFloat(e + "") / 2);
            else {
              const e = i;
              d = [d, d - t, d + t].reduce(function (t, i) {
                return Math.abs(i - e) < Math.abs(t - e) ? i : t;
              });
            }
          }
          ((d *= c),
            Math.abs(a.target[n] - d) < 0.1 ||
              (a.panTo({ x: s ? d : 0, y: s ? 0 : d, friction: t }),
              this.onChange(u)));
        }
        slideToClosest(e) {
          if (this.panzoom) {
            const { pageIndex: t } = this.getPageFromPosition(
              this.panzoom.current[this.isHorizontal ? "e" : "f"],
            );
            this.slideTo(t, e);
          }
        }
        slideNext() {
          this.slideTo(this.page + 1);
        }
        slidePrev() {
          this.slideTo(this.page - 1);
        }
        clearTransitions() {
          (this.inTransition.clear(),
            Ca(this.container, this.cn("inTransition")));
          const e = ["to-prev", "to-next", "from-prev", "from-next"];
          for (const t of this.slides) {
            const i = t.el;
            if (i) {
              (i.removeEventListener("animationend", this.onAnimationEnd),
                i.classList.remove(...e));
              const n = t.transition;
              n && i.classList.remove(`f-${n}Out`, `f-${n}In`);
            }
          }
          this.manageSlideVisiblity();
        }
        prependSlide(e) {
          var t, i;
          let n = Array.isArray(e) ? e : [e];
          for (const e of n.reverse()) this.slides.unshift(Ra(e));
          for (let e = 0; e < this.slides.length; e++) this.slides[e].index = e;
          const s =
            (null === (t = this.pages[this.page]) || void 0 === t
              ? void 0
              : t.pos) || 0;
          ((this.page += n.length), this.updateMetrics());
          const r =
            (null === (i = this.pages[this.page]) || void 0 === i
              ? void 0
              : i.pos) || 0;
          if (this.panzoom) {
            const e = this.isRTL ? s - r : r - s;
            ((this.panzoom.target.e -= e),
              (this.panzoom.current.e -= e),
              this.panzoom.requestTick());
          }
        }
        appendSlide(e) {
          let t = Array.isArray(e) ? e : [e];
          for (const e of t) {
            const t = Ra(e);
            ((t.index = this.slides.length),
              this.slides.push(t),
              this.emit("initSlide", e, this.slides.length));
          }
          this.updateMetrics();
        }
        removeSlide(e) {
          const t = this.slides.length;
          ((e = ((e % t) + t) % t),
            this.removeSlideEl(this.slides[e], !0),
            this.slides.splice(e, 1));
          for (let e = 0; e < this.slides.length; e++) this.slides[e].index = e;
          (this.updateMetrics(),
            this.slideTo(this.page, { friction: 0, transition: !1 }));
        }
        updateMetrics() {
          const { panzoom: e, viewport: t, track: i, isHorizontal: n } = this;
          if (!i) return;
          const s = n ? "width" : "height",
            r = n ? "offsetWidth" : "offsetHeight";
          if (t) {
            let e = Math.max(t[r], sa(t.getBoundingClientRect()[s], 1e3)),
              i = getComputedStyle(t),
              o = "padding",
              a = n ? "Right" : "Bottom";
            ((e -=
              parseFloat(i[o + (n ? "Left" : "Top")]) + parseFloat(i[o + a])),
              (this.viewportDim = e));
          }
          let o,
            a = this.pages.length,
            l = 0;
          for (const [e, t] of this.slides.entries()) {
            let i = 0,
              n = 0;
            (!t.el && o
              ? ((i = o.dim), (n = o.gap))
              : (({ dim: i, gap: n } = this.getSlideMetrics(t)), (o = t)),
              (i = sa(i, 1e3)),
              (n = sa(n, 1e3)),
              (t.dim = i),
              (t.gap = n),
              (t.pos = l),
              (l += i),
              (this.isInfinite || e < this.slides.length - 1) && (l += n));
          }
          const c = this.contentDim;
          ((l = sa(l, 1e3)),
            (this.contentDim = l),
            e &&
              ((e.contentRect[s] = l),
              (e.contentRect["e" === this.axis ? "fullWidth" : "fullHeight"] =
                l)),
            (this.pages = this.createPages()),
            (this.pages = this.processPages()),
            this.state === Da.Init && this.setInitialPage(),
            (this.page = Math.max(
              0,
              Math.min(this.page, this.pages.length - 1),
            )),
            e &&
              a === this.pages.length &&
              Math.abs(l - c) > 0.5 &&
              ((e.target[this.axis] = -1 * this.pages[this.page].pos),
              (e.current[this.axis] = -1 * this.pages[this.page].pos),
              e.stop()),
            this.manageSlideVisiblity(),
            this.emit("refresh"));
        }
        getProgress(e, t = !1) {
          void 0 === e && (e = this.page);
          const i = this,
            n = i.panzoom,
            s = i.pages[e] || 0;
          if (!s || !n) return 0;
          let r = -1 * n.current.e,
            o = i.contentDim;
          var a = [
            sa((r - s.pos) / (1 * s.dim), 1e3),
            sa((r + o - s.pos) / (1 * s.dim), 1e3),
            sa((r - o - s.pos) / (1 * s.dim), 1e3),
          ].reduce(function (e, t) {
            return Math.abs(t) < Math.abs(e) ? t : e;
          });
          return t ? a : Math.max(-1, Math.min(1, a));
        }
        setViewportHeight() {
          const { page: e, pages: t, viewport: i, isHorizontal: n } = this;
          if (!i || !t[e]) return;
          let s = 0;
          (n &&
            this.track &&
            ((this.track.style.height = "auto"),
            t[e].slides.forEach((e) => {
              e.el && (s = Math.max(s, e.el.offsetHeight));
            })),
            (i.style.height = s ? `${s}px` : ""));
        }
        getPageForSlide(e) {
          for (const t of this.pages)
            for (const i of t.slides) if (i.index === e) return t.index;
          return -1;
        }
        getVisibleSlides(e = 0) {
          var t;
          const i = new Set();
          let { contentDim: n, viewportDim: s, pages: r, page: o } = this;
          n =
            n +
              (null === (t = this.slides[this.slides.length - 1]) ||
              void 0 === t
                ? void 0
                : t.gap) || 0;
          let a = 0;
          ((a = this.panzoom
            ? -1 * this.panzoom.current[this.axis]
            : (r[o] && r[o].pos) || 0),
            this.isInfinite && (a -= Math.floor(a / n) * n),
            this.isRTL && this.isHorizontal && (a *= -1));
          const l = a - s * e,
            c = a + s * (e + 1),
            u = this.isInfinite ? [-1, 0, 1] : [0];
          for (const e of this.slides)
            for (const t of u) {
              const s = e.pos + t * n,
                r = e.pos + e.dim + e.gap + t * n;
              s < c && r > l && i.add(e);
            }
          return i;
        }
        getPageFromPosition(e) {
          const { viewportDim: t, contentDim: i } = this,
            n = this.pages.length,
            s = this.slides.length,
            r = this.slides[s - 1];
          let o = 0,
            a = 0,
            l = 0;
          const c = this.option("center");
          (c && (e += 0.5 * t),
            this.isInfinite ||
              (e = Math.max(this.slides[0].pos, Math.min(e, r.pos))));
          const u = i + r.gap;
          ((l = Math.floor(e / u) || 0), (e -= l * u));
          let d = r,
            h = this.slides.find((t) => {
              const i = e + (d && !c ? 0.5 * d.dim : 0);
              return ((d = t), t.pos <= i && t.pos + t.dim + t.gap > i);
            });
          return (
            h || (h = r),
            (a = this.getPageForSlide(h.index)),
            (o = a + l * n),
            { page: o, pageIndex: a }
          );
        }
        destroy() {
          if ([Da.Destroy].includes(this.state)) return;
          this.state = Da.Destroy;
          const {
              container: e,
              viewport: t,
              track: i,
              slides: n,
              panzoom: s,
            } = this,
            r = this.option("classes");
          (e.removeEventListener("click", this.onClick, {
            passive: !1,
            capture: !1,
          }),
            e.removeEventListener("slideTo", this.onSlideTo),
            window.removeEventListener("resize", this.onResize),
            s && (s.destroy(), (this.panzoom = null)),
            n &&
              n.forEach((e) => {
                this.removeSlideEl(e);
              }),
            this.detachPlugins(),
            t &&
              t.offsetParent &&
              i &&
              i.offsetParent &&
              t.replaceWith(...i.childNodes));
          for (const [t, i] of Object.entries(r))
            "container" !== t && i && e.classList.remove(i);
          ((this.track = null),
            (this.viewport = null),
            (this.page = 0),
            (this.slides = []));
          const o = this.events.get("ready");
          ((this.events = new Map()), o && this.events.set("ready", o));
        }
      }
      (Object.defineProperty(Ha, "Panzoom", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Aa,
      }),
        Object.defineProperty(Ha, "defaults", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: {
            viewport: null,
            track: null,
            enabled: !0,
            slides: [],
            axis: "x",
            transition: "fade",
            preload: 1,
            slidesPerPage: "auto",
            initialPage: 0,
            friction: 0.12,
            Panzoom: { decelFriction: 0.12 },
            center: !0,
            infinite: !0,
            fill: !0,
            dragFree: !1,
            adaptiveHeight: !1,
            direction: "ltr",
            classes: {
              container: "f-carousel",
              viewport: "f-carousel__viewport",
              track: "f-carousel__track",
              slide: "f-carousel__slide",
              isLTR: "is-ltr",
              isRTL: "is-rtl",
              isHorizontal: "is-horizontal",
              isVertical: "is-vertical",
              inTransition: "in-transition",
              isSelected: "is-selected",
            },
            l10n: {
              NEXT: "Next slide",
              PREV: "Previous slide",
              GOTO: "Go to slide #%d",
            },
          },
        }),
        Object.defineProperty(Ha, "Plugins", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Na,
        }));
      const qa = function (e) {
          const t = window.pageYOffset,
            i = window.pageYOffset + window.innerHeight;
          if (!Ea(e)) return 0;
          const n = e.getBoundingClientRect(),
            s = n.y + window.pageYOffset,
            r = n.y + n.height + window.pageYOffset;
          if (t > r || i < s) return 0;
          if (t < s && i > r) return 100;
          if (s < t && r > i) return 100;
          let o = n.height;
          (s < t && (o -= window.pageYOffset - s), r > i && (o -= r - i));
          const a = (o / window.innerHeight) * 100;
          return Math.round(a);
        },
        Wa = !(
          "undefined" == typeof window ||
          !window.document ||
          !window.document.createElement
        );
      let Xa;
      const Ya = [
          "a[href]",
          "area[href]",
          'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',
          "select:not([disabled]):not([aria-hidden])",
          "textarea:not([disabled]):not([aria-hidden])",
          "button:not([disabled]):not([aria-hidden]):not(.fancybox-focus-guard)",
          "iframe",
          "object",
          "embed",
          "video",
          "audio",
          "[contenteditable]",
          '[tabindex]:not([tabindex^="-"]):not([disabled]):not([aria-hidden])',
        ].join(","),
        Va = (e) => {
          if (e && Wa) {
            void 0 === Xa &&
              document.createElement("div").focus({
                get preventScroll() {
                  return ((Xa = !0), !1);
                },
              });
            try {
              if (Xa) e.focus({ preventScroll: !0 });
              else {
                const t = window.pageXOffset || document.body.scrollTop,
                  i = window.pageYOffset || document.body.scrollLeft;
                (e.focus(),
                  document.body.scrollTo({
                    top: t,
                    left: i,
                    behavior: "auto",
                  }));
              }
            } catch (e) {}
          }
        },
        Ga = {
          dragToClose: !0,
          hideScrollbar: !0,
          Carousel: {
            classes: {
              container: "fancybox__carousel",
              viewport: "fancybox__viewport",
              track: "fancybox__track",
              slide: "fancybox__slide",
            },
          },
          contentClick: "toggleZoom",
          contentDblClick: !1,
          backdropClick: "close",
          animated: !0,
          idle: 3500,
          showClass: "f-zoomInUp",
          hideClass: "f-fadeOut",
          commonCaption: !1,
          parentEl: null,
          startIndex: 0,
          l10n: Object.assign(Object.assign({}, Sa), {
            CLOSE: "Close",
            NEXT: "Next",
            PREV: "Previous",
            MODAL: "You can close this modal content with the ESC key",
            ERROR: "Something Went Wrong, Please Try Again Later",
            IMAGE_ERROR: "Image Not Found",
            ELEMENT_NOT_FOUND: "HTML Element Not Found",
            AJAX_NOT_FOUND: "Error Loading AJAX : Not Found",
            AJAX_FORBIDDEN: "Error Loading AJAX : Forbidden",
            IFRAME_ERROR: "Error Loading Page",
            TOGGLE_ZOOM: "Toggle zoom level",
            TOGGLE_THUMBS: "Toggle thumbnails",
            TOGGLE_SLIDESHOW: "Toggle slideshow",
            TOGGLE_FULLSCREEN: "Toggle full-screen mode",
            DOWNLOAD: "Download",
          }),
          tpl: {
            closeButton:
              '<button data-fancybox-close class="f-button is-close-btn" title="{{CLOSE}}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" tabindex="-1"><path d="M20 20L4 4m16 0L4 20"/></svg></button>',
            main: '<div class="fancybox__container" role="dialog" aria-modal="true" aria-label="{{MODAL}}" tabindex="-1">\n    <div class="fancybox__backdrop"></div>\n    <div class="fancybox__carousel"></div>\n    <div class="fancybox__footer"></div>\n  </div>',
          },
          groupAll: !1,
          groupAttr: "data-fancybox",
          defaultType: "image",
          defaultDisplay: "block",
          autoFocus: !0,
          trapFocus: !0,
          placeFocusBack: !0,
          closeButton: "auto",
          keyboard: {
            Escape: "close",
            Delete: "close",
            Backspace: "close",
            PageUp: "next",
            PageDown: "prev",
            ArrowUp: "prev",
            ArrowDown: "next",
            ArrowRight: "next",
            ArrowLeft: "prev",
          },
          Fullscreen: { autoStart: !1 },
          compact: () =>
            window.matchMedia("(max-width: 578px), (max-height: 578px)")
              .matches,
          wheel: "zoom",
        };
      var Ua, Za;
      (!(function (e) {
        ((e[(e.Init = 0)] = "Init"),
          (e[(e.Ready = 1)] = "Ready"),
          (e[(e.Closing = 2)] = "Closing"),
          (e[(e.CustomClosing = 3)] = "CustomClosing"),
          (e[(e.Destroy = 4)] = "Destroy"));
      })(Ua || (Ua = {})),
        (function (e) {
          ((e[(e.Loading = 0)] = "Loading"),
            (e[(e.Opening = 1)] = "Opening"),
            (e[(e.Ready = 2)] = "Ready"),
            (e[(e.Closing = 3)] = "Closing"));
        })(Za || (Za = {})));
      const Ka = () => {
        queueMicrotask(() => {
          (() => {
            const { slug: e, index: t } = Ja.parseURL(),
              i = xl.getInstance();
            if (i && !1 !== i.option("Hash")) {
              const n = i.carousel;
              if (e && n) {
                for (let t of n.slides)
                  if (t.slug && t.slug === e) return n.slideTo(t.index);
                if (e === i.option("slug")) return n.slideTo(t - 1);
                const s = i.getSlide(),
                  r = s && s.triggerEl && s.triggerEl.dataset;
                if (r && r.fancybox === e) return n.slideTo(t - 1);
              }
              ((Ja.hasSilentClose = !0), i.close());
            }
            Ja.startFromUrl();
          })();
        });
      };
      class Ja extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "origHash", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "",
            }),
            Object.defineProperty(this, "timer", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }));
        }
        onChange() {
          const e = this.instance,
            t = e.carousel;
          this.timer && clearTimeout(this.timer);
          const i = e.getSlide();
          if (!t || !i) return;
          const n = e.isOpeningSlide(i),
            s = new URL(document.URL).hash;
          let r,
            o = i.slug || void 0,
            a = i.triggerEl || void 0;
          ((r = o || this.instance.option("slug")),
            !r && a && a.dataset && (r = a.dataset.fancybox));
          let l = "";
          (r &&
            "true" !== r &&
            (l =
              "#" + r + (!o && t.slides.length > 1 ? "-" + (i.index + 1) : "")),
            n && (this.origHash = s !== l ? s : ""),
            l &&
              s !== l &&
              (this.timer = setTimeout(() => {
                try {
                  e.state === Ua.Ready &&
                    window.history[n ? "pushState" : "replaceState"](
                      {},
                      document.title,
                      window.location.pathname + window.location.search + l,
                    );
                } catch (e) {}
              }, 300)));
        }
        onClose() {
          if (
            (this.timer && clearTimeout(this.timer), !0 !== Ja.hasSilentClose)
          )
            try {
              window.history.replaceState(
                {},
                document.title,
                window.location.pathname +
                  window.location.search +
                  (this.origHash || ""),
              );
            } catch (e) {}
        }
        attach() {
          const e = this.instance;
          (e.on("Carousel.ready", this.onChange),
            e.on("Carousel.change", this.onChange),
            e.on("close", this.onClose));
        }
        detach() {
          const e = this.instance;
          (e.off("Carousel.ready", this.onChange),
            e.off("Carousel.change", this.onChange),
            e.off("close", this.onClose));
        }
        static parseURL() {
          const e = window.location.hash.slice(1),
            t = e.split("-"),
            i = t[t.length - 1],
            n = (i && /^\+?\d+$/.test(i) && parseInt(t.pop() || "1", 10)) || 1;
          return { hash: e, slug: t.join("-"), index: n };
        }
        static startFromUrl() {
          if (
            ((Ja.hasSilentClose = !1),
            xl.getInstance() || !1 === xl.defaults.Hash)
          )
            return;
          const { hash: e, slug: t, index: i } = Ja.parseURL();
          if (!t) return;
          let n = document.querySelector(`[data-slug="${e}"]`);
          if (
            (n &&
              n.dispatchEvent(
                new CustomEvent("click", { bubbles: !0, cancelable: !0 }),
              ),
            xl.getInstance())
          )
            return;
          const s = document.querySelectorAll(`[data-fancybox="${t}"]`);
          s.length &&
            ((n = s[i - 1]),
            n &&
              n.dispatchEvent(
                new CustomEvent("click", { bubbles: !0, cancelable: !0 }),
              ));
        }
        static destroy() {
          window.removeEventListener("hashchange", Ka, !1);
        }
      }
      function Qa() {
        (window.addEventListener("hashchange", Ka, !1),
          setTimeout(() => {
            Ja.startFromUrl();
          }, 500));
      }
      (Object.defineProperty(Ja, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {},
      }),
        Object.defineProperty(Ja, "hasSilentClose", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: !1,
        }),
        Wa &&
          (/complete|interactive|loaded/.test(document.readyState)
            ? Qa()
            : document.addEventListener("DOMContentLoaded", Qa)));
      class el extends Fa {
        onCreateSlide(e, t, i) {
          const n = this.instance,
            s = n.optionFor(i, "src") || "",
            { el: r, type: o } = i;
          r &&
            "image" === o &&
            "string" == typeof s &&
            this.setContent(i, s).then(
              (e) => {
                const t = i.contentEl,
                  s = i.imageEl,
                  o = i.thumbElSrc;
                if (n.isClosing() || !t || !s) return;
                t.offsetHeight;
                const a = !!n.isOpeningSlide(i) && this.getZoomInfo(i);
                if (this.option("protected")) {
                  r.addEventListener("contextmenu", (e) => {
                    e.preventDefault();
                  });
                  const e = document.createElement("div");
                  (Pa(e, "fancybox-protected"), t.appendChild(e));
                }
                if (o && a) {
                  const s = e.contentRect,
                    r = Math.max(s.fullWidth, s.fullHeight);
                  let c = null;
                  !a.opacity &&
                    r > 1200 &&
                    ((c = document.createElement("img")),
                    Pa(c, "fancybox-ghost"),
                    (c.src = o),
                    t.appendChild(c));
                  const u = () => {
                    c &&
                      (Pa(c, "f-fadeFastOut"),
                      setTimeout(() => {
                        c && (c.remove(), (c = null));
                      }, 200));
                  };
                  ((l = o),
                  new Promise((e, t) => {
                    const i = new Image();
                    ((i.onload = e), (i.onerror = t), (i.src = l));
                  })).then(
                    () => {
                      ((i.state = Za.Opening),
                        this.instance.emit("reveal", i),
                        this.zoomIn(i).then(
                          () => {
                            (u(), this.instance.done(i));
                          },
                          () => {
                            n.hideLoading(i);
                          },
                        ),
                        c &&
                          setTimeout(
                            () => {
                              u();
                            },
                            r > 2500 ? 800 : 200,
                          ));
                    },
                    () => {
                      (n.hideLoading(i), n.revealContent(i));
                    },
                  );
                } else {
                  const t = this.optionFor(i, "initialSize"),
                    s = this.optionFor(i, "zoom"),
                    r = {
                      event: n.prevMouseMoveEvent || n.options.event,
                      friction: s ? 0.12 : 0,
                    };
                  let o = n.optionFor(i, "showClass") || void 0,
                    a = !0;
                  (n.isOpeningSlide(i) &&
                    ("full" === t
                      ? e.zoomToFull(r)
                      : "cover" === t
                        ? e.zoomToCover(r)
                        : "max" === t
                          ? e.zoomToMax(r)
                          : (a = !1),
                    e.stop("current")),
                    a && o && (o = e.isDragging ? "f-fadeIn" : ""),
                    n.revealContent(i, o));
                }
                var l;
              },
              () => {
                n.setError(i, "{{IMAGE_ERROR}}");
              },
            );
        }
        onRemoveSlide(e, t, i) {
          (i.panzoom && i.panzoom.destroy(),
            (i.panzoom = void 0),
            (i.imageEl = void 0));
        }
        onChange(e, t, i, n) {
          for (const e of t.slides) {
            const t = e.panzoom;
            t && e.index !== i && t.reset(0.35);
          }
        }
        onClose() {
          var e;
          const t = this.instance,
            i = t.container,
            n = t.getSlide();
          if (!i || !i.parentElement || !n) return;
          const { el: s, contentEl: r, panzoom: o } = n,
            a = n.thumbElSrc;
          if (
            !s ||
            !a ||
            !r ||
            !o ||
            o.isContentLoading ||
            o.state === wa.Init ||
            o.state === wa.Destroy
          )
            return;
          o.updateMetrics();
          let l = this.getZoomInfo(n);
          if (!l) return;
          ((this.instance.state = Ua.CustomClosing),
            i.classList.remove("is-zooming-in"),
            i.classList.add("is-zooming-out"),
            (r.style.backgroundImage = `url('${a}')`));
          const c = i.getBoundingClientRect();
          1 ===
            ((null === (e = window.visualViewport) || void 0 === e
              ? void 0
              : e.scale) || 1) &&
            Object.assign(i.style, {
              position: "absolute",
              top: `${window.pageYOffset}px`,
              left: `${window.pageXOffset}px`,
              bottom: "auto",
              right: "auto",
              width: `${c.width}px`,
              height: `${c.height}px`,
              overflow: "hidden",
            });
          const { x: u, y: d, scale: h, opacity: p } = l;
          if (p) {
            const e = ((e, t, i, n) => {
              const s = t - e;
              return (t) => 1 + (((t - e) / s) * -1 || 0);
            })(o.scale, h);
            o.on("afterTransform", () => {
              r.style.opacity = e(o.scale) + "";
            });
          }
          (o.on("endAnimation", () => {
            t.destroy();
          }),
            (o.target.a = h),
            (o.target.b = 0),
            (o.target.c = 0),
            (o.target.d = h),
            o.panTo({
              x: u,
              y: d,
              scale: h,
              friction: p ? 0.2 : 0.33,
              ignoreBounds: !0,
            }),
            o.isResting && t.destroy());
        }
        setContent(e, t) {
          return new Promise((i, n) => {
            var s, r;
            const o = this.instance,
              a = e.el;
            if (!a) return void n();
            o.showLoading(e);
            let l = this.optionFor(e, "content");
            ("string" == typeof l && (l = aa(l)),
              (l && Ea(l)) ||
                ((l = document.createElement("img")),
                l instanceof HTMLImageElement &&
                  ((l.src = t || ""),
                  (l.alt =
                    (null === (s = e.caption) || void 0 === s
                      ? void 0
                      : s.replace(/<[^>]+>/gi, "").substring(0, 1e3)) ||
                    `Image ${e.index + 1} of ${null === (r = o.carousel) || void 0 === r ? void 0 : r.pages.length}`),
                  (l.draggable = !1),
                  e.srcset && l.setAttribute("srcset", e.srcset)),
                e.sizes && l.setAttribute("sizes", e.sizes)),
              l.classList.add("fancybox-image"),
              (e.imageEl = l),
              o.setContent(e, l, !1),
              (e.panzoom = new Aa(
                a,
                ga({}, this.option("Panzoom") || {}, {
                  content: l,
                  width: o.optionFor(e, "width", "auto"),
                  height: o.optionFor(e, "height", "auto"),
                  wheel: () => {
                    const e = o.option("wheel");
                    return ("zoom" === e || "pan" == e) && e;
                  },
                  click: (t, i) => {
                    var n, s;
                    if (o.isCompact || o.isClosing()) return !1;
                    if (
                      e.index !==
                      (null === (n = o.getSlide()) || void 0 === n
                        ? void 0
                        : n.index)
                    )
                      return !1;
                    let r =
                      !i ||
                      (i.target &&
                        (null === (s = e.contentEl) || void 0 === s
                          ? void 0
                          : s.contains(i.target)));
                    return o.option(r ? "contentClick" : "backdropClick") || !1;
                  },
                  dblClick: () =>
                    o.isCompact
                      ? "toggleZoom"
                      : o.option("contentDblClick") || !1,
                  spinner: !1,
                  panOnlyZoomed: !0,
                  wheelLimit: 1 / 0,
                  transformParent: !0,
                  on: {
                    ready: (e) => {
                      i(e);
                    },
                    error: () => {
                      n();
                    },
                    destroy: () => {
                      n();
                    },
                  },
                }),
              )));
          });
        }
        zoomIn(e) {
          return new Promise((t, i) => {
            const n = this.instance,
              s = n.container,
              { panzoom: r, contentEl: o, el: a } = e;
            r && r.updateMetrics();
            const l = this.getZoomInfo(e);
            if (!(l && a && o && r && s)) return void i();
            const { x: c, y: u, scale: d, opacity: h } = l,
              p = () => {
                e.state !== Za.Closing &&
                  (h &&
                    (o.style.opacity =
                      Math.max(Math.min(1, 1 - (1 - r.scale) / (1 - d)), 0) +
                      ""),
                  r.scale >= 1 && r.scale > r.targetScale - 0.1 && t(r));
              },
              f = (e) => {
                (Ca(s, "is-zooming-in"),
                  e.scale < 0.99 ||
                    e.scale > 1.01 ||
                    ((o.style.opacity = ""),
                    e.off("endAnimation", f),
                    e.off("touchStart", f),
                    e.off("afterTransform", p),
                    t(e)));
              };
            (r.on("endAnimation", f),
              r.on("touchStart", f),
              r.on("afterTransform", p),
              r.on(["error", "destroy"], () => {
                i();
              }),
              r.panTo({ x: c, y: u, scale: d, friction: 0, ignoreBounds: !0 }),
              r.stop("current"));
            const m = {
                event:
                  "mousemove" === r.panMode
                    ? n.prevMouseMoveEvent || n.options.event
                    : void 0,
              },
              g = this.optionFor(e, "initialSize");
            (Pa(s, "is-zooming-in"),
              n.hideLoading(e),
              "full" === g
                ? r.zoomToFull(m)
                : "cover" === g
                  ? r.zoomToCover(m)
                  : "max" === g
                    ? r.zoomToMax(m)
                    : r.reset(0.172));
          });
        }
        getZoomInfo(e) {
          var t;
          const { el: i, imageEl: n, thumbEl: s, panzoom: r } = e;
          if (
            !i ||
            !n ||
            !s ||
            !r ||
            qa(s) < 3 ||
            !this.optionFor(e, "zoom") ||
            this.instance.state === Ua.Destroy
          )
            return !1;
          if (
            1 !==
            ((null === (t = window.visualViewport) || void 0 === t
              ? void 0
              : t.scale) || 1)
          )
            return !1;
          let {
              top: o,
              left: a,
              width: l,
              height: c,
            } = s.getBoundingClientRect(),
            { top: u, left: d, fitWidth: h, fitHeight: p } = r.contentRect;
          if (!(l && c && h && p)) return !1;
          const f = r.container.getBoundingClientRect();
          ((d += f.left), (u += f.top));
          const m = -1 * (d + 0.5 * h - (a + 0.5 * l)),
            g = -1 * (u + 0.5 * p - (o + 0.5 * c)),
            v = l / h;
          let b = this.option("zoomOpacity") || !1;
          return (
            "auto" === b && (b = Math.abs(l / c - h / p) > 0.1),
            { x: m, y: g, scale: v, opacity: b }
          );
        }
        attach() {
          const e = this,
            t = e.instance;
          (t.on("Carousel.change", e.onChange),
            t.on("Carousel.createSlide", e.onCreateSlide),
            t.on("Carousel.removeSlide", e.onRemoveSlide),
            t.on("close", e.onClose));
        }
        detach() {
          const e = this,
            t = e.instance;
          (t.off("Carousel.change", e.onChange),
            t.off("Carousel.createSlide", e.onCreateSlide),
            t.off("Carousel.removeSlide", e.onRemoveSlide),
            t.off("close", e.onClose));
        }
      }
      Object.defineProperty(el, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
          initialSize: "fit",
          Panzoom: { maxScale: 1 },
          protected: !1,
          zoom: !0,
          zoomOpacity: "auto",
        },
      });
      const tl = (e, t = {}) => {
          const i = new URL(e),
            n = new URLSearchParams(i.search),
            s = new URLSearchParams();
          for (const [e, i] of [...n, ...Object.entries(t)]) {
            let t = i.toString();
            "t" === e ? s.set("start", parseInt(t).toString()) : s.set(e, t);
          }
          let r = s.toString(),
            o = e.match(/#t=((.*)?\d+s)/);
          return (o && (r += `#t=${o[1]}`), r);
        },
        il = [
          "image",
          "html",
          "ajax",
          "inline",
          "clone",
          "iframe",
          "map",
          "pdf",
          "html5video",
          "youtube",
          "vimeo",
          "video",
        ];
      class nl extends Fa {
        onInitSlide(e, t, i) {
          this.processType(i);
        }
        onCreateSlide(e, t, i) {
          this.setContent(i);
        }
        onRemoveSlide(e, t, i) {
          (i.closeBtnEl && (i.closeBtnEl.remove(), (i.closeBtnEl = void 0)),
            i.xhr && (i.xhr.abort(), (i.xhr = null)));
          const n = i.iframeEl;
          n &&
            ((n.onload = n.onerror = null),
            (n.src = "//about:blank"),
            (i.iframeEl = null));
          const s = i.contentEl,
            r = i.placeholderEl;
          if ("inline" === i.type && s && r)
            (s.classList.remove("fancybox__content"),
              "none" !== s.style.display && (s.style.display = "none"),
              r.parentNode && r.parentNode.insertBefore(s, r),
              r.remove(),
              (i.placeholderEl = null));
          else
            for (; i.el && i.el.firstChild; ) i.el.removeChild(i.el.firstChild);
        }
        onSelectSlide(e, t, i) {
          i.state === Za.Ready && this.playVideo();
        }
        onUnselectSlide(e, t, i) {
          var n, s;
          if ("html5video" === i.type) {
            try {
              null ===
                (s =
                  null === (n = i.el) || void 0 === n
                    ? void 0
                    : n.querySelector("video")) ||
                void 0 === s ||
                s.pause();
            } catch (e) {}
            return;
          }
          let r;
          ("vimeo" === i.type
            ? (r = { method: "pause", value: "true" })
            : "youtube" === i.type &&
              (r = { event: "command", func: "pauseVideo" }),
            r &&
              i.iframeEl &&
              i.iframeEl.contentWindow &&
              i.iframeEl.contentWindow.postMessage(JSON.stringify(r), "*"),
            i.poller && clearTimeout(i.poller));
        }
        onDone(e, t) {
          e.isCurrentSlide(t) && !e.isClosing() && this.playVideo();
        }
        onRefresh(e, t) {
          t.slides.forEach((e) => {
            e.el && (this.setAspectRatio(e), this.resizeIframe(e));
          });
        }
        onMessage(e) {
          try {
            let t = JSON.parse(e.data);
            if ("https://player.vimeo.com" === e.origin) {
              if ("ready" === t.event)
                for (let t of Array.from(
                  document.getElementsByClassName("fancybox__iframe"),
                ))
                  t instanceof HTMLIFrameElement &&
                    t.contentWindow === e.source &&
                    (t.dataset.ready = "true");
            } else if (
              e.origin.match(/^https:\/\/(www.)?youtube(-nocookie)?.com$/) &&
              "onReady" === t.event
            ) {
              const e = document.getElementById(t.id);
              e && (e.dataset.ready = "true");
            }
          } catch (e) {}
        }
        loadAjaxContent(e) {
          const t = this.instance.optionFor(e, "src") || "";
          this.instance.showLoading(e);
          const i = this.instance,
            n = new XMLHttpRequest();
          (i.showLoading(e),
            (n.onreadystatechange = function () {
              n.readyState === XMLHttpRequest.DONE &&
                i.state === Ua.Ready &&
                (i.hideLoading(e),
                200 === n.status
                  ? i.setContent(e, n.responseText)
                  : i.setError(
                      e,
                      404 === n.status
                        ? "{{AJAX_NOT_FOUND}}"
                        : "{{AJAX_FORBIDDEN}}",
                    ));
            }));
          const s = e.ajax || null;
          (n.open(s ? "POST" : "GET", t + ""),
            n.setRequestHeader(
              "Content-Type",
              "application/x-www-form-urlencoded",
            ),
            n.setRequestHeader("X-Requested-With", "XMLHttpRequest"),
            n.send(s),
            (e.xhr = n));
        }
        setInlineContent(e) {
          let t = null;
          if (Ea(e.src)) t = e.src;
          else if ("string" == typeof e.src) {
            const i = e.src.split("#", 2).pop();
            t = i ? document.getElementById(i) : null;
          }
          if (t) {
            if ("clone" === e.type || t.closest(".fancybox__slide")) {
              t = t.cloneNode(!0);
              const i = t.dataset.animationName;
              i && (t.classList.remove(i), delete t.dataset.animationName);
              let n = t.getAttribute("id");
              ((n = n ? `${n}--clone` : `clone-${this.instance.id}-${e.index}`),
                t.setAttribute("id", n));
            } else if (t.parentNode) {
              const i = document.createElement("div");
              (i.classList.add("fancybox-placeholder"),
                t.parentNode.insertBefore(i, t),
                (e.placeholderEl = i));
            }
            this.instance.setContent(e, t);
          } else this.instance.setError(e, "{{ELEMENT_NOT_FOUND}}");
        }
        setIframeContent(e) {
          const { src: t, el: i } = e;
          if (!t || "string" != typeof t || !i) return;
          const n = this.instance,
            s = document.createElement("iframe");
          ((s.className = "fancybox__iframe"),
            s.setAttribute("id", `fancybox__iframe_${n.id}_${e.index}`));
          for (const [t, i] of Object.entries(
            this.optionFor(e, "iframeAttr") || {},
          ))
            s.setAttribute(t, i);
          ((s.onerror = () => {
            n.setError(e, "{{IFRAME_ERROR}}");
          }),
            (e.iframeEl = s));
          const r = this.optionFor(e, "preload");
          if ((i.classList.add("is-loading"), "iframe" !== e.type || !1 === r))
            return (
              s.setAttribute("src", e.src + ""),
              this.resizeIframe(e),
              void n.setContent(e, s)
            );
          (n.showLoading(e),
            (s.onload = () => {
              if (!s.src.length) return;
              const t = "true" !== s.dataset.ready;
              ((s.dataset.ready = "true"),
                this.resizeIframe(e),
                t ? n.revealContent(e) : n.hideLoading(e));
            }),
            s.setAttribute("src", t),
            n.setContent(e, s, !1));
        }
        resizeIframe(e) {
          const t = e.iframeEl,
            i = null == t ? void 0 : t.parentElement;
          if (!t || !i) return;
          let n = e.autoSize,
            s = e.width || 0,
            r = e.height || 0;
          s && r && (n = !1);
          const o = i && i.style;
          if (!1 !== e.preload && !1 !== n && o)
            try {
              const e = window.getComputedStyle(i),
                n = parseFloat(e.paddingLeft) + parseFloat(e.paddingRight),
                a = parseFloat(e.paddingTop) + parseFloat(e.paddingBottom),
                l = t.contentWindow;
              if (l) {
                const e = l.document,
                  t = e.getElementsByTagName("html")[0],
                  i = e.body;
                ((o.width = ""),
                  (i.style.overflow = "hidden"),
                  (s = s || t.scrollWidth + n),
                  (o.width = `${s}px`),
                  (i.style.overflow = ""),
                  (o.flex = "0 0 auto"),
                  (o.height = `${i.scrollHeight}px`),
                  (r = t.scrollHeight + a));
              }
            } catch (e) {}
          if (s || r) {
            const e = { flex: "0 1 auto", width: "", height: "" };
            (s && (e.width = `${s}px`),
              r && (e.height = `${r}px`),
              Object.assign(o, e));
          }
        }
        playVideo() {
          const e = this.instance.getSlide();
          if (!e) return;
          const { el: t } = e;
          if (!t || !t.offsetParent) return;
          if (!this.optionFor(e, "videoAutoplay")) return;
          if ("html5video" === e.type)
            try {
              const e = t.querySelector("video");
              if (e) {
                const t = e.play();
                void 0 !== t &&
                  t
                    .then(() => {})
                    .catch((t) => {
                      ((e.muted = !0), e.play());
                    });
              }
            } catch (e) {}
          if ("youtube" !== e.type && "vimeo" !== e.type) return;
          const i = () => {
            if (e.iframeEl && e.iframeEl.contentWindow) {
              let t;
              if ("true" === e.iframeEl.dataset.ready)
                return (
                  (t =
                    "youtube" === e.type
                      ? { event: "command", func: "playVideo" }
                      : { method: "play", value: "true" }),
                  t &&
                    e.iframeEl.contentWindow.postMessage(
                      JSON.stringify(t),
                      "*",
                    ),
                  void (e.poller = void 0)
                );
              "youtube" === e.type &&
                ((t = {
                  event: "listening",
                  id: e.iframeEl.getAttribute("id"),
                }),
                e.iframeEl.contentWindow.postMessage(JSON.stringify(t), "*"));
            }
            e.poller = setTimeout(i, 250);
          };
          i();
        }
        processType(e) {
          if (e.html)
            return ((e.type = "html"), (e.src = e.html), void (e.html = ""));
          const t = this.instance.optionFor(e, "src", "");
          if (!t || "string" != typeof t) return;
          let i = e.type,
            n = null;
          if (
            (n = t.match(
              /(youtube\.com|youtu\.be|youtube\-nocookie\.com)\/(?:watch\?(?:.*&)?v=|v\/|u\/|shorts\/|embed\/?)?(videoseries\?list=(?:.*)|[\w-]{11}|\?listType=(?:.*)&list=(?:.*))(?:.*)/i,
            ))
          ) {
            const s = this.optionFor(e, "youtube"),
              { nocookie: r } = s,
              o = (function (e, t) {
                var i = {};
                for (var n in e)
                  Object.prototype.hasOwnProperty.call(e, n) &&
                    t.indexOf(n) < 0 &&
                    (i[n] = e[n]);
                if (
                  null != e &&
                  "function" == typeof Object.getOwnPropertySymbols
                ) {
                  var s = 0;
                  for (n = Object.getOwnPropertySymbols(e); s < n.length; s++)
                    t.indexOf(n[s]) < 0 &&
                      Object.prototype.propertyIsEnumerable.call(e, n[s]) &&
                      (i[n[s]] = e[n[s]]);
                }
                return i;
              })(s, ["nocookie"]),
              a = `www.youtube${r ? "-nocookie" : ""}.com`,
              l = tl(t, o),
              c = encodeURIComponent(n[2]);
            ((e.videoId = c),
              (e.src = `https://${a}/embed/${c}?${l}`),
              (e.thumbSrc =
                e.thumbSrc || `https://i.ytimg.com/vi/${c}/mqdefault.jpg`),
              (i = "youtube"));
          } else if (
            (n = t.match(
              /^.+vimeo.com\/(?:\/)?([\d]+)((\/|\?h=)([a-z0-9]+))?(.*)?/,
            ))
          ) {
            const s = tl(t, this.optionFor(e, "vimeo")),
              r = encodeURIComponent(n[1]),
              o = n[4] || "";
            ((e.videoId = r),
              (e.src = `https://player.vimeo.com/video/${r}?${o ? `h=${o}${s ? "&" : ""}` : ""}${s}`),
              (i = "vimeo"));
          }
          if (!i && e.triggerEl) {
            const t = e.triggerEl.dataset.type;
            il.includes(t) && (i = t);
          }
          (i ||
            ("string" == typeof t &&
              ("#" === t.charAt(0)
                ? (i = "inline")
                : (n = t.match(/\.(mp4|mov|ogv|webm)((\?|#).*)?$/i))
                  ? ((i = "html5video"),
                    (e.videoFormat =
                      e.videoFormat ||
                      "video/" + ("ogv" === n[1] ? "ogg" : n[1])))
                  : t.match(
                        /(^data:image\/[a-z0-9+\/=]*,)|(\.(jp(e|g|eg)|gif|png|bmp|webp|svg|ico)((\?|#).*)?$)/i,
                      )
                    ? (i = "image")
                    : t.match(/\.(pdf)((\?|#).*)?$/i)
                      ? (i = "pdf")
                      : (n = t.match(
                            /(?:maps\.)?google\.([a-z]{2,3}(?:\.[a-z]{2})?)\/(?:(?:(?:maps\/(?:place\/(?:.*)\/)?\@(.*),(\d+.?\d+?)z))|(?:\?ll=))(.*)?/i,
                          ))
                        ? ((e.src = `https://maps.google.${n[1]}/?ll=${(n[2] ? n[2] + "&z=" + Math.floor(parseFloat(n[3])) + (n[4] ? n[4].replace(/^\//, "&") : "") : n[4] + "").replace(/\?/, "&")}&output=${n[4] && n[4].indexOf("layer=c") > 0 ? "svembed" : "embed"}`),
                          (i = "map"))
                        : (n = t.match(
                            /(?:maps\.)?google\.([a-z]{2,3}(?:\.[a-z]{2})?)\/(?:maps\/search\/)(.*)/i,
                          )) &&
                          ((e.src = `https://maps.google.${n[1]}/maps?q=${n[2].replace("query=", "q=").replace("api=1", "")}&output=embed`),
                          (i = "map")))),
            (i = i || this.instance.option("defaultType")),
            (e.type = i),
            "image" === i && (e.thumbSrc = e.thumbSrc || e.src));
        }
        setContent(e) {
          const t = this.instance.optionFor(e, "src") || "";
          if (e && e.type && t) {
            switch (e.type) {
              case "html":
                this.instance.setContent(e, t);
                break;
              case "html5video":
                const i = this.option("videoTpl");
                i &&
                  this.instance.setContent(
                    e,
                    i
                      .replace(/\{\{src\}\}/gi, t + "")
                      .replace(
                        /\{\{format\}\}/gi,
                        this.optionFor(e, "videoFormat") || "",
                      )
                      .replace(
                        /\{\{poster\}\}/gi,
                        e.poster || e.thumbSrc || "",
                      ),
                  );
                break;
              case "inline":
              case "clone":
                this.setInlineContent(e);
                break;
              case "ajax":
                this.loadAjaxContent(e);
                break;
              case "pdf":
              case "map":
              case "youtube":
              case "vimeo":
                e.preload = !1;
              case "iframe":
                this.setIframeContent(e);
            }
            this.setAspectRatio(e);
          }
        }
        setAspectRatio(e) {
          var t;
          const i = e.contentEl,
            n = this.optionFor(e, "videoRatio"),
            s =
              null === (t = e.el) || void 0 === t
                ? void 0
                : t.getBoundingClientRect();
          if (
            !(
              i &&
              s &&
              n &&
              1 !== n &&
              e.type &&
              ["video", "youtube", "vimeo", "html5video"].includes(e.type)
            )
          )
            return;
          const r = s.width,
            o = s.height;
          ((i.style.aspectRatio = n + ""),
            (i.style.width = r / o > n ? "auto" : ""),
            (i.style.height = r / o > n ? "" : "auto"));
        }
        attach() {
          const e = this.instance;
          (e.on("Carousel.initSlide", this.onInitSlide),
            e.on("Carousel.createSlide", this.onCreateSlide),
            e.on("Carousel.removeSlide", this.onRemoveSlide),
            e.on("Carousel.selectSlide", this.onSelectSlide),
            e.on("Carousel.unselectSlide", this.onUnselectSlide),
            e.on("Carousel.Panzoom.refresh", this.onRefresh),
            e.on("done", this.onDone),
            window.addEventListener("message", this.onMessage));
        }
        detach() {
          const e = this.instance;
          (e.off("Carousel.initSlide", this.onInitSlide),
            e.off("Carousel.createSlide", this.onCreateSlide),
            e.off("Carousel.removeSlide", this.onRemoveSlide),
            e.off("Carousel.selectSlide", this.onSelectSlide),
            e.off("Carousel.unselectSlide", this.onUnselectSlide),
            e.off("Carousel.Panzoom.refresh", this.onRefresh),
            e.off("done", this.onDone),
            window.removeEventListener("message", this.onMessage));
        }
      }
      Object.defineProperty(nl, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
          ajax: null,
          autoSize: !0,
          iframeAttr: { allow: "autoplay; fullscreen", scrolling: "auto" },
          preload: !0,
          videoAutoplay: !0,
          videoRatio: 16 / 9,
          videoTpl:
            '<video class="fancybox__html5video" playsinline controls controlsList="nodownload" poster="{{poster}}">\n  <source src="{{src}}" type="{{format}}" />Sorry, your browser doesn\'t support embedded videos.</video>',
          videoFormat: "",
          vimeo: { byline: 1, color: "00adef", controls: 1, dnt: 1, muted: 0 },
          youtube: { controls: 1, enablejsapi: 1, nocookie: 1, rel: 0, fs: 1 },
        },
      });
      class sl extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "state", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ready",
            }),
            Object.defineProperty(this, "inHover", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "timer", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "progressBar", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }));
        }
        get isActive() {
          return "ready" !== this.state;
        }
        onReady(e) {
          this.option("autoStart") &&
            (e.isInfinite || e.page < e.pages.length - 1) &&
            this.start();
        }
        onChange() {
          var e;
          (null === (e = this.instance.panzoom) || void 0 === e
            ? void 0
            : e.isResting) || (this.removeProgressBar(), this.pause());
        }
        onSettle() {
          this.resume();
        }
        onVisibilityChange() {
          "visible" === document.visibilityState ? this.resume() : this.pause();
        }
        onMouseEnter() {
          ((this.inHover = !0), this.pause());
        }
        onMouseLeave() {
          var e;
          ((this.inHover = !1),
            (null === (e = this.instance.panzoom) || void 0 === e
              ? void 0
              : e.isResting) && this.resume());
        }
        onTimerEnd() {
          "play" === this.state &&
            (this.instance.isInfinite ||
            this.instance.page !== this.instance.pages.length - 1
              ? this.instance.slideNext()
              : this.instance.slideTo(0));
        }
        removeProgressBar() {
          this.progressBar &&
            (this.progressBar.remove(), (this.progressBar = null));
        }
        createProgressBar() {
          var e;
          if (!this.option("showProgress")) return null;
          this.removeProgressBar();
          const t = this.instance,
            i =
              (null === (e = t.pages[t.page]) || void 0 === e
                ? void 0
                : e.slides) || [];
          let n = this.option("progressParentEl");
          if ((n || (n = (1 === i.length ? i[0].el : null) || t.viewport), !n))
            return null;
          const s = document.createElement("div");
          return (
            Pa(s, "f-progress"),
            n.prepend(s),
            (this.progressBar = s),
            s.offsetHeight,
            s
          );
        }
        set() {
          if (this.instance.pages.length < 2) return;
          if (this.progressBar) return;
          const e = this.option("timeout");
          ((this.state = "play"), Pa(this.instance.container, "has-autoplay"));
          let t = this.createProgressBar();
          (t &&
            ((t.style.transitionDuration = `${e}ms`),
            (t.style.transform = "scaleX(1)")),
            (this.timer = setTimeout(() => {
              ((this.timer = null), this.inHover || this.onTimerEnd());
            }, e)),
            this.emit("set"));
        }
        clear() {
          (this.timer && (clearTimeout(this.timer), (this.timer = null)),
            this.removeProgressBar());
        }
        start() {
          if ((this.set(), this.option("pauseOnHover"))) {
            const e = this.instance.container;
            (e.addEventListener("mouseenter", this.onMouseEnter, !1),
              e.addEventListener("mouseleave", this.onMouseLeave, !1));
          }
          document.addEventListener(
            "visibilitychange",
            this.onVisibilityChange,
            !1,
          );
        }
        stop() {
          const e = this.instance.container;
          (this.clear(),
            (this.state = "ready"),
            e.removeEventListener("mouseenter", this.onMouseEnter, !1),
            e.removeEventListener("mouseleave", this.onMouseLeave, !1),
            document.removeEventListener(
              "visibilitychange",
              this.onVisibilityChange,
              !1,
            ),
            Ca(e, "has-autoplay"),
            this.emit("stop"));
        }
        pause() {
          "play" === this.state &&
            ((this.state = "pause"), this.clear(), this.emit("pause"));
        }
        resume() {
          const e = this.instance;
          if (e.isInfinite || e.page !== e.pages.length - 1)
            if ("play" !== this.state) {
              if ("pause" === this.state && !this.inHover) {
                const e = new Event("resume", { bubbles: !0, cancelable: !0 });
                (this.emit("resume", event), e.defaultPrevented || this.set());
              }
            } else this.set();
          else this.stop();
        }
        toggle() {
          "play" === this.state || "pause" === this.state
            ? this.stop()
            : this.set();
        }
        attach() {
          const e = this,
            t = e.instance;
          (t.on("ready", e.onReady),
            t.on("Panzoom.startAnimation", e.onChange),
            t.on("Panzoom.endAnimation", e.onSettle),
            t.on("Panzoom.touchMove", e.onChange));
        }
        detach() {
          const e = this,
            t = e.instance;
          (t.off("ready", e.onReady),
            t.off("Panzoom.startAnimation", e.onChange),
            t.off("Panzoom.endAnimation", e.onSettle),
            t.off("Panzoom.touchMove", e.onChange),
            e.stop());
        }
      }
      Object.defineProperty(sl, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
          autoStart: !0,
          pauseOnHover: !0,
          progressParentEl: null,
          showProgress: !0,
          timeout: 3e3,
        },
      });
      class rl extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "ref", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }));
        }
        onPrepare(e) {
          const t = e.carousel;
          if (!t) return;
          const i = e.container;
          i &&
            ((t.options.Autoplay = ga(
              { autoStart: !1 },
              this.option("Autoplay") || {},
              {
                pauseOnHover: !1,
                timeout: this.option("timeout"),
                progressParentEl: () => this.option("progressParentEl") || null,
                on: {
                  set: (t) => {
                    var n;
                    (i.classList.add("has-slideshow"),
                      (null === (n = e.getSlide()) || void 0 === n
                        ? void 0
                        : n.state) !== Za.Ready && t.pause());
                  },
                  stop: () => {
                    (i.classList.remove("has-slideshow"),
                      e.isCompact || e.endIdle());
                  },
                  resume: (t, i) => {
                    var n, s, r;
                    !i ||
                      !i.cancelable ||
                      ((null === (n = e.getSlide()) || void 0 === n
                        ? void 0
                        : n.state) === Za.Ready &&
                        (null ===
                          (r =
                            null === (s = e.carousel) || void 0 === s
                              ? void 0
                              : s.panzoom) || void 0 === r
                          ? void 0
                          : r.isResting)) ||
                      i.preventDefault();
                  },
                },
              },
            )),
            t.attachPlugins({ Autoplay: sl }),
            (this.ref = t.plugins.Autoplay));
        }
        onReady(e) {
          const t = e.carousel,
            i = this.ref;
          t &&
            i &&
            this.option("playOnStart") &&
            (t.isInfinite || t.page < t.pages.length - 1) &&
            i.start();
        }
        onDone(e, t) {
          const i = this.ref;
          if (!i) return;
          const n = t.panzoom;
          (n &&
            n.on("startAnimation", () => {
              e.isCurrentSlide(t) && i.stop();
            }),
            e.isCurrentSlide(t) && i.resume());
        }
        onKeydown(e, t) {
          var i;
          const n = this.ref;
          n &&
            t === this.option("key") &&
            "BUTTON" !==
              (null === (i = document.activeElement) || void 0 === i
                ? void 0
                : i.nodeName) &&
            n.toggle();
        }
        attach() {
          const e = this,
            t = e.instance;
          (t.on("Carousel.init", e.onPrepare),
            t.on("Carousel.ready", e.onReady),
            t.on("done", e.onDone),
            t.on("keydown", e.onKeydown));
        }
        detach() {
          const e = this,
            t = e.instance;
          (t.off("Carousel.init", e.onPrepare),
            t.off("Carousel.ready", e.onReady),
            t.off("done", e.onDone),
            t.off("keydown", e.onKeydown));
        }
      }
      Object.defineProperty(rl, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
          key: " ",
          playOnStart: !1,
          progressParentEl: (e) => {
            var t;
            return (
              (null === (t = e.instance.container) || void 0 === t
                ? void 0
                : t.querySelector(
                    ".fancybox__toolbar [data-fancybox-toggle-slideshow]",
                  )) || e.instance.container
            );
          },
          timeout: 3e3,
        },
      });
      const ol = {
        classes: {
          container: "f-thumbs f-carousel__thumbs",
          viewport: "f-thumbs__viewport",
          track: "f-thumbs__track",
          slide: "f-thumbs__slide",
          isResting: "is-resting",
          isSelected: "is-selected",
          isLoading: "is-loading",
          hasThumbs: "has-thumbs",
        },
        minCount: 2,
        parentEl: null,
        thumbTpl:
          '<button class="f-thumbs__slide__button" tabindex="0" type="button" aria-label="{{GOTO}}" data-carousel-index="%i"><img class="f-thumbs__slide__img" data-lazy-src="{{%s}}" alt="" /></button>',
        type: "modern",
      };
      var al;
      !(function (e) {
        ((e[(e.Init = 0)] = "Init"),
          (e[(e.Ready = 1)] = "Ready"),
          (e[(e.Hidden = 2)] = "Hidden"),
          (e[(e.Disabled = 3)] = "Disabled"));
      })(al || (al = {}));
      let ll = class extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "type", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "modern",
            }),
            Object.defineProperty(this, "container", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "track", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "carousel", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "panzoom", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "thumbWidth", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "thumbClipWidth", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "thumbHeight", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "thumbGap", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "thumbExtraGap", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "shouldCenter", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !0,
            }),
            Object.defineProperty(this, "state", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: al.Init,
            }));
        }
        formatThumb(e, t) {
          return this.instance.localize(t, [
            ["%i", e.index],
            ["%d", e.index + 1],
            [
              "%s",
              e.thumbSrc ||
                "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
            ],
          ]);
        }
        getSlides() {
          const e = [],
            t = this.option("thumbTpl") || "";
          if (t)
            for (const i of this.instance.slides || []) {
              let n = "";
              (i.type &&
                ((n = `for-${i.type}`),
                i.type &&
                  ["video", "youtube", "vimeo", "html5video"].includes(
                    i.type,
                  ) &&
                  (n += " for-video")),
                e.push({ html: this.formatThumb(i, t), customClass: n }));
            }
          return e;
        }
        onInitSlide(e, t) {
          const i = t.el;
          i &&
            ((t.thumbSrc = i.dataset.thumbSrc || t.thumbSrc || ""),
            (t.thumbClipWidth =
              parseFloat(i.dataset.thumbClipWidth || "") ||
              t.thumbClipWidth ||
              0),
            (t.thumbHeight =
              parseFloat(i.dataset.thumbHeight || "") || t.thumbHeight || 0));
        }
        onInitSlides() {
          this.state === al.Init && this.build();
        }
        onRefreshM() {
          this.refreshModern();
        }
        onChangeM() {
          "modern" === this.type &&
            ((this.shouldCenter = !0), this.centerModern());
        }
        onClickModern(e) {
          (e.preventDefault(), e.stopPropagation());
          const t = this.instance,
            i = t.page,
            n = (e) => {
              if (e) {
                const t = e.closest("[data-carousel-index]");
                if (t) return parseInt(t.dataset.carouselIndex || "", 10) || 0;
              }
              return -1;
            },
            s = (e, t) => {
              const i = document.elementFromPoint(e, t);
              return i ? n(i) : -1;
            };
          let r = n(e.target);
          (r < 0 &&
            ((r = s(e.clientX + this.thumbGap, e.clientY)),
            r === i && (r = i - 1)),
            r < 0 &&
              ((r = s(e.clientX - this.thumbGap, e.clientY)),
              r === i && (r = i + 1)),
            r < 0 &&
              (r = ((t) => {
                let n = s(e.clientX - t, e.clientY),
                  o = s(e.clientX + t, e.clientY);
                return (
                  r < 0 && n === i && (r = i + 1),
                  r < 0 && o === i && (r = i - 1),
                  r
                );
              })(this.thumbExtraGap)),
            r === i
              ? this.centerModern()
              : r > -1 && r < t.pages.length && t.slideTo(r));
        }
        onTransformM() {
          if ("modern" !== this.type) return;
          const { instance: e, container: t, track: i } = this,
            n = e.panzoom;
          if (!(t && i && n && this.panzoom)) return;
          ca(t, this.cn("isResting"), n.state !== wa.Init && n.isResting);
          const s = this.thumbGap,
            r = this.thumbExtraGap,
            o = this.thumbClipWidth;
          let a = 0,
            l = 0,
            c = 0;
          for (const t of e.slides) {
            let i = t.index,
              n = t.thumbSlideEl;
            if (!n) continue;
            (ca(n, this.cn("isSelected"), i === e.page),
              (l = 1 - Math.abs(e.getProgress(i))),
              n.style.setProperty("--progress", l ? l + "" : ""));
            const u = 0.5 * ((t.thumbWidth || 0) - o);
            ((a += s),
              (a += u),
              l && (a -= l * (u + r)),
              n.style.setProperty("--shift", a - s + ""),
              (a += u),
              l && (a -= l * (u + r)),
              (a -= s),
              0 === i && (c = r * l));
          }
          (i &&
            (i.style.setProperty("--left", c + ""),
            i.style.setProperty("--width", a + c + s + r * l + "")),
            this.shouldCenter && this.centerModern());
        }
        buildClassic() {
          const { container: e, track: t } = this,
            i = this.getSlides();
          if (!e || !t || !i) return;
          const n = new this.instance.constructor(
            e,
            ga(
              {
                track: t,
                infinite: !1,
                center: !0,
                fill: !0,
                dragFree: !0,
                slidesPerPage: 1,
                transition: !1,
                Dots: !1,
                Navigation: !1,
                Sync: {},
                classes: {
                  container: "f-thumbs",
                  viewport: "f-thumbs__viewport",
                  track: "f-thumbs__track",
                  slide: "f-thumbs__slide",
                },
              },
              this.option("Carousel") || {},
              { Sync: { target: this.instance }, slides: i },
            ),
          );
          ((this.carousel = n),
            (this.track = t),
            n.on("ready", () => {
              this.emit("ready");
            }));
        }
        buildModern() {
          if ("modern" !== this.type) return;
          const { container: e, track: t, instance: i } = this,
            n = this.option("thumbTpl") || "";
          if (!e || !t || !n) return;
          (Pa(e, "is-horizontal"), this.updateModern());
          for (const e of i.slides || []) {
            const i = document.createElement("div");
            if ((Pa(i, this.cn("slide")), e.type)) {
              let t = `for-${e.type}`;
              (["video", "youtube", "vimeo", "html5video"].includes(e.type) &&
                (t += " for-video"),
                Pa(i, t));
            }
            (i.appendChild(aa(this.formatThumb(e, n))),
              (e.thumbSlideEl = i),
              t.appendChild(i),
              this.resizeModernSlide(e));
          }
          const s = new i.constructor.Panzoom(e, {
            content: t,
            lockAxis: "x",
            zoom: !1,
            panOnlyZoomed: !1,
            bounds: () => {
              let e = 0,
                t = 0,
                n = i.slides[0],
                s = i.slides[i.slides.length - 1],
                r = i.slides[i.page];
              return (
                n &&
                  s &&
                  r &&
                  ((t = -1 * this.getModernThumbPos(0)),
                  0 !== i.page && (t += 0.5 * (n.thumbWidth || 0)),
                  (e = -1 * this.getModernThumbPos(i.slides.length - 1)),
                  i.page !== i.slides.length - 1 &&
                    (e +=
                      (s.thumbWidth || 0) -
                      (r.thumbWidth || 0) -
                      0.5 * (s.thumbWidth || 0))),
                { x: { min: e, max: t }, y: { min: 0, max: 0 } }
              );
            },
          });
          (s.on("touchStart", (e, t) => {
            this.shouldCenter = !1;
          }),
            s.on("click", (e, t) => this.onClickModern(t)),
            s.on("ready", () => {
              (this.centerModern(), this.emit("ready"));
            }),
            s.on(["afterTransform", "refresh"], (e) => {
              this.lazyLoadModern();
            }),
            (this.panzoom = s),
            this.refreshModern());
        }
        updateModern() {
          if ("modern" !== this.type) return;
          const { container: e } = this;
          e &&
            ((this.thumbGap =
              parseFloat(
                getComputedStyle(e).getPropertyValue("--f-thumb-gap"),
              ) || 0),
            (this.thumbExtraGap =
              parseFloat(
                getComputedStyle(e).getPropertyValue("--f-thumb-extra-gap"),
              ) || 0),
            (this.thumbWidth =
              parseFloat(
                getComputedStyle(e).getPropertyValue("--f-thumb-width"),
              ) || 40),
            (this.thumbClipWidth =
              parseFloat(
                getComputedStyle(e).getPropertyValue("--f-thumb-clip-width"),
              ) || 40),
            (this.thumbHeight =
              parseFloat(
                getComputedStyle(e).getPropertyValue("--f-thumb-height"),
              ) || 40));
        }
        refreshModern() {
          var e;
          if ("modern" === this.type) {
            this.updateModern();
            for (const e of this.instance.slides || [])
              this.resizeModernSlide(e);
            (this.onTransformM(),
              null === (e = this.panzoom) ||
                void 0 === e ||
                e.updateMetrics(!0),
              this.centerModern(0));
          }
        }
        centerModern(e) {
          const t = this.instance,
            { container: i, panzoom: n } = this;
          if (!i || !n || n.state === wa.Init) return;
          const s = t.page;
          let r = this.getModernThumbPos(s),
            o = r;
          for (let e = t.page - 3; e < t.page + 3; e++) {
            if (e < 0 || e > t.pages.length - 1 || e === t.page) continue;
            const i = 1 - Math.abs(t.getProgress(e));
            i > 0 && i < 1 && (o += i * (this.getModernThumbPos(e) - r));
          }
          let a = 100;
          (void 0 === e &&
            ((e = 0.2),
            t.inTransition.size > 0 && (e = 0.12),
            Math.abs(-1 * n.current.e - o) > n.containerRect.width &&
              ((e = 0.5), (a = 0))),
            (n.options.maxVelocity = a),
            n.applyChange({
              panX: sa(-1 * o - n.target.e, 1e3),
              friction: null === t.prevPage ? 0 : e,
            }));
        }
        lazyLoadModern() {
          const { instance: e, panzoom: t } = this;
          if (!t) return;
          const i = -1 * t.current.e || 0;
          let n = this.getModernThumbPos(e.page);
          if (t.state !== wa.Init || 0 === n)
            for (const n of e.slides || []) {
              const e = n.thumbSlideEl;
              if (!e) continue;
              const s = e.querySelector("img[data-lazy-src]"),
                r = n.index,
                o = this.getModernThumbPos(r),
                a = i - 0.5 * t.containerRect.innerWidth,
                l = a + t.containerRect.innerWidth;
              if (!s || o < a || o > l) continue;
              let c = s.dataset.lazySrc;
              if (!c || !c.length) continue;
              if ((delete s.dataset.lazySrc, (s.src = c), s.complete)) continue;
              Pa(e, this.cn("isLoading"));
              const u = aa(Ta);
              (e.appendChild(u),
                s.addEventListener(
                  "load",
                  () => {
                    e.offsetParent &&
                      (e.classList.remove(this.cn("isLoading")), u.remove());
                  },
                  !1,
                ));
            }
        }
        resizeModernSlide(e) {
          if ("modern" !== this.type) return;
          if (!e.thumbSlideEl) return;
          const t =
            e.thumbClipWidth && e.thumbHeight
              ? Math.round(
                  this.thumbHeight * (e.thumbClipWidth / e.thumbHeight),
                )
              : this.thumbWidth;
          e.thumbWidth = t;
        }
        getModernThumbPos(e) {
          const t = this.instance.slides[e],
            i = this.panzoom;
          if (!i || !i.contentRect.fitWidth) return 0;
          let n = i.containerRect.innerWidth,
            s = i.contentRect.width;
          2 === this.instance.slides.length &&
            ((e -= 1), (s = 2 * this.thumbClipWidth));
          let r =
            e * (this.thumbClipWidth + this.thumbGap) +
            this.thumbExtraGap +
            0.5 * (t.thumbWidth || 0);
          return ((r -= s > n ? 0.5 * n : 0.5 * s), sa(r || 0, 1));
        }
        build() {
          const e = this.instance,
            t = e.container,
            i = this.option("minCount") || 0;
          if (i) {
            let t = 0;
            for (const i of e.slides || []) i.thumbSrc && t++;
            if (t < i) return (this.cleanup(), void (this.state = al.Disabled));
          }
          const n = this.option("type");
          if (["modern", "classic"].indexOf(n) < 0)
            return void (this.state = al.Disabled);
          this.type = n;
          const s = document.createElement("div");
          (Pa(s, this.cn("container")), Pa(s, `is-${n}`));
          const r = this.option("parentEl");
          (r ? r.appendChild(s) : t.after(s),
            (this.container = s),
            Pa(t, this.cn("hasThumbs")));
          const o = document.createElement("div");
          (Pa(o, this.cn("track")),
            s.appendChild(o),
            (this.track = o),
            "classic" === n ? this.buildClassic() : this.buildModern(),
            (this.state = al.Ready),
            s.addEventListener("click", (t) => {
              setTimeout(() => {
                var t;
                null ===
                  (t =
                    null == s
                      ? void 0
                      : s.querySelector(`[data-carousel-index="${e.page}"]`)) ||
                  void 0 === t ||
                  t.focus();
              }, 100);
            }));
        }
        cleanup() {
          (this.carousel && this.carousel.destroy(),
            (this.carousel = null),
            this.panzoom && this.panzoom.destroy(),
            (this.panzoom = null),
            this.container && this.container.remove(),
            (this.container = null),
            (this.track = null),
            (this.state = al.Init),
            Ca(this.instance.container, this.cn("hasThumbs")));
        }
        attach() {
          const e = this,
            t = e.instance;
          (t.on("initSlide", e.onInitSlide),
            t.state === Da.Init
              ? t.on("initSlides", e.onInitSlides)
              : e.onInitSlides(),
            t.on("Panzoom.afterTransform", e.onTransformM),
            t.on("Panzoom.refresh", e.onRefreshM),
            t.on("change", e.onChangeM));
        }
        detach() {
          const e = this,
            t = e.instance;
          (t.off("initSlide", e.onInitSlide),
            t.off("initSlides", e.onInitSlides),
            t.off("Panzoom.afterTransform", e.onTransformM),
            t.off("Panzoom.refresh", e.onRefreshM),
            t.off("change", e.onChangeM),
            e.cleanup());
        }
      };
      Object.defineProperty(ll, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ol,
      });
      const cl = Object.assign(Object.assign({}, ol), {
        key: "t",
        showOnStart: !0,
        parentEl: null,
      });
      class ul extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "ref", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "hidden", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }));
        }
        get isEnabled() {
          const e = this.ref;
          return e && e.state !== al.Disabled;
        }
        get isHidden() {
          return this.hidden;
        }
        onInit() {
          const e = this.instance,
            t = e.carousel;
          if (this.ref || !t) return;
          const i = this.option("parentEl") || e.footer || e.container;
          i &&
            ((t.options.Thumbs = ga({}, this.options, {
              parentEl: i,
              classes: { container: "f-thumbs fancybox__thumbs" },
              Carousel: {
                Sync: { friction: e.option("Carousel.friction") },
                on: {
                  click: (e, t) => {
                    t.stopPropagation();
                  },
                },
              },
              on: {
                ready: (e) => {
                  const t = e.container;
                  t &&
                    this.hidden &&
                    (this.refresh(),
                    (t.style.transition = "none"),
                    this.hide(),
                    t.offsetHeight,
                    queueMicrotask(() => {
                      ((t.style.transition = ""), this.show());
                    }));
                },
              },
            })),
            t.attachPlugins({ Thumbs: ll }),
            (this.ref = t.plugins.Thumbs),
            this.option("showOnStart") ||
              ((this.ref.state = al.Hidden), (this.hidden = !0)));
        }
        onResize() {
          var e;
          const t =
            null === (e = this.ref) || void 0 === e ? void 0 : e.container;
          t && (t.style.maxHeight = "");
        }
        onKeydown(e, t) {
          const i = this.option("key");
          i && i === t && this.toggle();
        }
        toggle() {
          const e = this.ref;
          e &&
            e.state !== al.Disabled &&
            (e.state !== al.Hidden
              ? this.hidden
                ? this.show()
                : this.hide()
              : e.build());
        }
        show() {
          const e = this.ref,
            t = e && e.state !== al.Disabled && e.container;
          t &&
            (this.refresh(),
            t.offsetHeight,
            t.removeAttribute("aria-hidden"),
            t.classList.remove("is-hidden"),
            (this.hidden = !1));
        }
        hide() {
          const e = this.ref,
            t = e && e.container;
          (t &&
            (this.refresh(),
            t.offsetHeight,
            t.classList.add("is-hidden"),
            t.setAttribute("aria-hidden", "true")),
            (this.hidden = !0));
        }
        refresh() {
          const e = this.ref;
          if (!e || e.state === al.Disabled) return;
          const t = e.container,
            i = (null == t ? void 0 : t.firstChild) || null;
          t &&
            i &&
            i.childNodes.length &&
            (t.style.maxHeight = `${i.getBoundingClientRect().height}px`);
        }
        attach() {
          const e = this,
            t = e.instance;
          (t.state === Ua.Init ? t.on("Carousel.init", e.onInit) : e.onInit(),
            t.on("resize", e.onResize),
            t.on("keydown", e.onKeydown));
        }
        detach() {
          var e;
          const t = this,
            i = t.instance;
          (i.off("Carousel.init", t.onInit),
            i.off("resize", t.onResize),
            i.off("keydown", t.onKeydown),
            null === (e = i.carousel) ||
              void 0 === e ||
              e.detachPlugins(["Thumbs"]),
            (t.ref = null));
        }
      }
      Object.defineProperty(ul, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: cl,
      });
      const dl = {
        panLeft: {
          icon: '<svg><path d="M5 12h14M5 12l6 6M5 12l6-6"/></svg>',
          change: { panX: -100 },
        },
        panRight: {
          icon: '<svg><path d="M5 12h14M13 18l6-6M13 6l6 6"/></svg>',
          change: { panX: 100 },
        },
        panUp: {
          icon: '<svg><path d="M12 5v14M18 11l-6-6M6 11l6-6"/></svg>',
          change: { panY: -100 },
        },
        panDown: {
          icon: '<svg><path d="M12 5v14M18 13l-6 6M6 13l6 6"/></svg>',
          change: { panY: 100 },
        },
        zoomIn: {
          icon: '<svg><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/></svg>',
          action: "zoomIn",
        },
        zoomOut: {
          icon: '<svg><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M8 11h6"/></svg>',
          action: "zoomOut",
        },
        toggle1to1: {
          icon: '<svg><path d="M3.51 3.07c5.74.02 11.48-.02 17.22.02 1.37.1 2.34 1.64 2.18 3.13 0 4.08.02 8.16 0 12.23-.1 1.54-1.47 2.64-2.79 2.46-5.61-.01-11.24.02-16.86-.01-1.36-.12-2.33-1.65-2.17-3.14 0-4.07-.02-8.16 0-12.23.1-1.36 1.22-2.48 2.42-2.46Z"/><path d="M5.65 8.54h1.49v6.92m8.94-6.92h1.49v6.92M11.5 9.4v.02m0 5.18v0"/></svg>',
          action: "toggleZoom",
        },
        toggleZoom: {
          icon: '<svg><g><line x1="11" y1="8" x2="11" y2="14"></line></g><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M8 11h6"/></svg>',
          action: "toggleZoom",
        },
        iterateZoom: {
          icon: '<svg><g><line x1="11" y1="8" x2="11" y2="14"></line></g><circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.35-4.35M8 11h6"/></svg>',
          action: "iterateZoom",
        },
        rotateCCW: {
          icon: '<svg><path d="M15 4.55a8 8 0 0 0-6 14.9M9 15v5H4M18.37 7.16v.01M13 19.94v.01M16.84 18.37v.01M19.37 15.1v.01M19.94 11v.01"/></svg>',
          action: "rotateCCW",
        },
        rotateCW: {
          icon: '<svg><path d="M9 4.55a8 8 0 0 1 6 14.9M15 15v5h5M5.63 7.16v.01M4.06 11v.01M4.63 15.1v.01M7.16 18.37v.01M11 19.94v.01"/></svg>',
          action: "rotateCW",
        },
        flipX: {
          icon: '<svg style="stroke-width: 1.3"><path d="M12 3v18M16 7v10h5L16 7M8 7v10H3L8 7"/></svg>',
          action: "flipX",
        },
        flipY: {
          icon: '<svg style="stroke-width: 1.3"><path d="M3 12h18M7 16h10L7 21v-5M7 8h10L7 3v5"/></svg>',
          action: "flipY",
        },
        fitX: {
          icon: '<svg><path d="M4 12V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6M10 18H3M21 18h-7M6 15l-3 3 3 3M18 15l3 3-3 3"/></svg>',
          action: "fitX",
        },
        fitY: {
          icon: '<svg><path d="M12 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h6M18 14v7M18 3v7M15 18l3 3 3-3M15 6l3-3 3 3"/></svg>',
          action: "fitY",
        },
        reset: {
          icon: '<svg><path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>',
          action: "reset",
        },
        toggleFS: {
          icon: '<svg><g><path d="M14.5 9.5 21 3m0 0h-6m6 0v6M3 21l6.5-6.5M3 21v-6m0 6h6"/></g><g><path d="m14 10 7-7m-7 7h6m-6 0V4M3 21l7-7m0 0v6m0-6H4"/></g></svg>',
          action: "toggleFS",
        },
      };
      var hl;
      !(function (e) {
        ((e[(e.Init = 0)] = "Init"),
          (e[(e.Ready = 1)] = "Ready"),
          (e[(e.Disabled = 2)] = "Disabled"));
      })(hl || (hl = {}));
      const pl = {
        tabindex: "-1",
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        xmlns: "http://www.w3.org/2000/svg",
      };
      class fl extends Fa {
        constructor() {
          (super(...arguments),
            Object.defineProperty(this, "state", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: hl.Init,
            }),
            Object.defineProperty(this, "container", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }));
        }
        onReady(e) {
          var t;
          if (!e.carousel) return;
          let i = this.option("display"),
            n = this.option("absolute"),
            s = this.option("enabled");
          if ("auto" === s) {
            const e = this.instance.carousel;
            let t = 0;
            if (e)
              for (const i of e.slides)
                (i.panzoom || "image" === i.type) && t++;
            t || (s = !1);
          }
          s || (i = void 0);
          let r = 0;
          const o = { left: [], middle: [], right: [] };
          if (i)
            for (const e of ["left", "middle", "right"])
              for (const n of i[e]) {
                const i = this.createEl(n);
                i && (null === (t = o[e]) || void 0 === t || t.push(i), r++);
              }
          let a = null;
          if ((r && (a = this.createContainer()), a)) {
            for (const [e, t] of Object.entries(o)) {
              const i = document.createElement("div");
              Pa(i, "fancybox__toolbar__column is-" + e);
              for (const e of t) i.appendChild(e);
              ("auto" !== n || "middle" !== e || t.length || (n = !0),
                a.appendChild(i));
            }
            (!0 === n && Pa(a, "is-absolute"),
              (this.state = hl.Ready),
              this.onRefresh());
          } else this.state = hl.Disabled;
        }
        onClick(e) {
          var t, i;
          const n = this.instance,
            s = n.getSlide(),
            r = null == s ? void 0 : s.panzoom,
            o = e.target,
            a = o && Ea(o) ? o.dataset : null;
          if (!a) return;
          if (void 0 !== a.fancyboxToggleThumbs)
            return (
              e.preventDefault(),
              e.stopPropagation(),
              void (
                null === (t = n.plugins.Thumbs) ||
                void 0 === t ||
                t.toggle()
              )
            );
          if (void 0 !== a.fancyboxToggleFullscreen)
            return (
              e.preventDefault(),
              e.stopPropagation(),
              void this.instance.toggleFullscreen()
            );
          if (void 0 !== a.fancyboxToggleSlideshow) {
            (e.preventDefault(), e.stopPropagation());
            const t =
              null === (i = n.carousel) || void 0 === i
                ? void 0
                : i.plugins.Autoplay;
            let s = t.isActive;
            return (
              r && "mousemove" === r.panMode && !s && r.reset(),
              void (s ? t.stop() : t.start())
            );
          }
          const l = a.panzoomAction,
            c = a.panzoomChange;
          if (((c || l) && (e.preventDefault(), e.stopPropagation()), c)) {
            let t = {};
            try {
              t = JSON.parse(c);
            } catch (e) {}
            r && r.applyChange(t);
          } else l && r && r[l] && r[l]();
        }
        onChange() {
          this.onRefresh();
        }
        onRefresh() {
          if (this.instance.isClosing()) return;
          const e = this.container;
          if (!e) return;
          const t = this.instance.getSlide();
          if (!t || t.state !== Za.Ready) return;
          const i = t && !t.error && t.panzoom;
          for (const t of e.querySelectorAll("[data-panzoom-action]"))
            i
              ? (t.removeAttribute("disabled"), t.removeAttribute("tabindex"))
              : (t.setAttribute("disabled", ""),
                t.setAttribute("tabindex", "-1"));
          let n = i && i.canZoomIn(),
            s = i && i.canZoomOut();
          for (const t of e.querySelectorAll('[data-panzoom-action="zoomIn"]'))
            n
              ? (t.removeAttribute("disabled"), t.removeAttribute("tabindex"))
              : (t.setAttribute("disabled", ""),
                t.setAttribute("tabindex", "-1"));
          for (const t of e.querySelectorAll('[data-panzoom-action="zoomOut"]'))
            s
              ? (t.removeAttribute("disabled"), t.removeAttribute("tabindex"))
              : (t.setAttribute("disabled", ""),
                t.setAttribute("tabindex", "-1"));
          for (const t of e.querySelectorAll(
            '[data-panzoom-action="toggleZoom"],[data-panzoom-action="iterateZoom"]',
          )) {
            s || n
              ? (t.removeAttribute("disabled"), t.removeAttribute("tabindex"))
              : (t.setAttribute("disabled", ""),
                t.setAttribute("tabindex", "-1"));
            const e = t.querySelector("g");
            e && (e.style.display = n ? "" : "none");
          }
        }
        onDone(e, t) {
          var i;
          (null === (i = t.panzoom) ||
            void 0 === i ||
            i.on("afterTransform", () => {
              this.instance.isCurrentSlide(t) && this.onRefresh();
            }),
            this.instance.isCurrentSlide(t) && this.onRefresh());
        }
        createContainer() {
          const e = this.instance.container;
          if (!e) return null;
          const t = this.option("parentEl") || e,
            i = document.createElement("div");
          return (
            Pa(i, "fancybox__toolbar"),
            t.prepend(i),
            i.addEventListener("click", this.onClick, {
              passive: !1,
              capture: !0,
            }),
            e && Pa(e, "has-toolbar"),
            (this.container = i),
            i
          );
        }
        createEl(e) {
          var t;
          const i = this.instance.carousel;
          if (!i) return null;
          if ("toggleFS" === e) return null;
          if ("fullscreen" === e && !this.instance.fsAPI) return null;
          let n = null;
          const s = i.slides.length || 0;
          let r = 0,
            o = 0;
          for (const e of i.slides)
            ((e.panzoom || "image" === e.type) && r++,
              ("image" === e.type || e.downloadSrc) && o++);
          if (s < 2 && ["infobar", "prev", "next"].includes(e)) return n;
          if (void 0 !== dl[e] && !r) return null;
          if ("download" === e && !o) return null;
          if ("thumbs" === e) {
            const e = this.instance.plugins.Thumbs;
            if (!e || !e.isEnabled) return null;
          }
          if (
            "slideshow" === e &&
            (!(null === (t = this.instance.carousel) || void 0 === t
              ? void 0
              : t.plugins.Autoplay) ||
              s < 2)
          )
            return null;
          if (void 0 !== dl[e]) {
            const t = dl[e];
            ((n = document.createElement("button")),
              n.setAttribute(
                "title",
                this.instance.localize(`{{${e.toUpperCase()}}}`),
              ),
              Pa(n, "f-button"),
              t.action && (n.dataset.panzoomAction = t.action),
              t.change && (n.dataset.panzoomChange = JSON.stringify(t.change)),
              n.appendChild(aa(this.instance.localize(t.icon))));
          } else {
            const t = (this.option("items") || [])[e];
            t &&
              ((n = aa(this.instance.localize(t.tpl))),
              "function" == typeof t.click &&
                n.addEventListener("click", (e) => {
                  (e.preventDefault(),
                    e.stopPropagation(),
                    "function" == typeof t.click &&
                      t.click.call(this, this, e));
                }));
          }
          const a = null == n ? void 0 : n.querySelector("svg");
          if (a)
            for (const [e, t] of Object.entries(pl))
              a.getAttribute(e) || a.setAttribute(e, String(t));
          return n;
        }
        removeContainer() {
          const e = this.container;
          (e && e.remove(),
            (this.container = null),
            (this.state = hl.Disabled));
          const t = this.instance.container;
          t && Ca(t, "has-toolbar");
        }
        attach() {
          const e = this,
            t = e.instance;
          (t.on("Carousel.initSlides", e.onReady),
            t.on("done", e.onDone),
            t.on("reveal", e.onChange),
            t.on("Carousel.change", e.onChange),
            e.onReady(e.instance));
        }
        detach() {
          const e = this,
            t = e.instance;
          (t.off("Carousel.initSlides", e.onReady),
            t.off("done", e.onDone),
            t.off("reveal", e.onChange),
            t.off("Carousel.change", e.onChange),
            e.removeContainer());
        }
      }
      Object.defineProperty(fl, "defaults", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {
          absolute: "auto",
          display: {
            left: ["infobar"],
            middle: [],
            right: [
              "iterateZoom",
              "slideshow",
              "fullscreen",
              "thumbs",
              "close",
            ],
          },
          enabled: "auto",
          items: {
            infobar: {
              tpl: '<div class="fancybox__infobar" tabindex="-1"><span data-fancybox-current-index></span>/<span data-fancybox-count></span></div>',
            },
            download: {
              tpl: '<a class="f-button" title="{{DOWNLOAD}}" data-fancybox-download href="javasript:;"><svg><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12"/></svg></a>',
            },
            prev: {
              tpl: '<button class="f-button" title="{{PREV}}" data-fancybox-prev><svg><path d="m15 6-6 6 6 6"/></svg></button>',
            },
            next: {
              tpl: '<button class="f-button" title="{{NEXT}}" data-fancybox-next><svg><path d="m9 6 6 6-6 6"/></svg></button>',
            },
            slideshow: {
              tpl: '<button class="f-button" title="{{TOGGLE_SLIDESHOW}}" data-fancybox-toggle-slideshow><svg><g><path d="M8 4v16l13 -8z"></path></g><g><path d="M8 4v15M17 4v15"/></g></svg></button>',
            },
            fullscreen: {
              tpl: '<button class="f-button" title="{{TOGGLE_FULLSCREEN}}" data-fancybox-toggle-fullscreen><svg><g><path d="M4 8V6a2 2 0 0 1 2-2h2M4 16v2a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v2M16 20h2a2 2 0 0 0 2-2v-2"/></g><g><path d="M15 19v-2a2 2 0 0 1 2-2h2M15 5v2a2 2 0 0 0 2 2h2M5 15h2a2 2 0 0 1 2 2v2M5 9h2a2 2 0 0 0 2-2V5"/></g></svg></button>',
            },
            thumbs: {
              tpl: '<button class="f-button" title="{{TOGGLE_THUMBS}}" data-fancybox-toggle-thumbs><svg><circle cx="5.5" cy="5.5" r="1"/><circle cx="12" cy="5.5" r="1"/><circle cx="18.5" cy="5.5" r="1"/><circle cx="5.5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18.5" cy="12" r="1"/><circle cx="5.5" cy="18.5" r="1"/><circle cx="12" cy="18.5" r="1"/><circle cx="18.5" cy="18.5" r="1"/></svg></button>',
            },
            close: {
              tpl: '<button class="f-button" title="{{CLOSE}}" data-fancybox-close><svg><path d="m19.5 4.5-15 15M4.5 4.5l15 15"/></svg></button>',
            },
          },
          parentEl: null,
        },
      });
      const ml = {
          Hash: Ja,
          Html: nl,
          Images: el,
          Slideshow: rl,
          Thumbs: ul,
          Toolbar: fl,
        },
        gl = function () {
          var e = window.getSelection();
          return e && "Range" === e.type;
        };
      let vl = null,
        bl = null;
      const yl = new Map();
      let wl = 0;
      class xl extends ya {
        get isIdle() {
          return this.idle;
        }
        get isCompact() {
          return this.option("compact");
        }
        constructor(e = [], t = {}, i = {}) {
          (super(t),
            Object.defineProperty(this, "userSlides", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: [],
            }),
            Object.defineProperty(this, "userPlugins", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: {},
            }),
            Object.defineProperty(this, "idle", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "idleTimer", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "clickTimer", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "pwt", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "ignoreFocusChange", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: !1,
            }),
            Object.defineProperty(this, "state", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: Ua.Init,
            }),
            Object.defineProperty(this, "id", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 0,
            }),
            Object.defineProperty(this, "container", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "footer", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "caption", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "carousel", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "lastFocus", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: null,
            }),
            Object.defineProperty(this, "prevMouseMoveEvent", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "fsAPI", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.fsAPI = (() => {
              let e,
                t = "",
                i = "",
                n = "";
              return (
                document.fullscreenEnabled
                  ? ((t = "requestFullscreen"),
                    (i = "exitFullscreen"),
                    (n = "fullscreenElement"))
                  : document.webkitFullscreenEnabled &&
                    ((t = "webkitRequestFullscreen"),
                    (i = "webkitExitFullscreen"),
                    (n = "webkitFullscreenElement")),
                t &&
                  (e = {
                    request: function (e) {
                      return "webkitRequestFullscreen" === t
                        ? e[t](Element.ALLOW_KEYBOARD_INPUT)
                        : e[t]();
                    },
                    exit: function () {
                      return document[n] && document[i]();
                    },
                    isFullscreen: function () {
                      return document[n];
                    },
                  }),
                e
              );
            })()),
            (this.id = t.id || ++wl),
            yl.set(this.id, this),
            (this.userSlides = e),
            (this.userPlugins = i),
            queueMicrotask(() => {
              this.init();
            }));
        }
        init() {
          if (this.state === Ua.Destroy) return;
          ((this.state = Ua.Init),
            this.attachPlugins(
              Object.assign(Object.assign({}, xl.Plugins), this.userPlugins),
            ),
            this.emit("init"),
            !0 === this.option("hideScrollbar") &&
              (() => {
                if (!Wa) return;
                const e = document.body;
                if (e.classList.contains("hide-scrollbar")) return;
                let t =
                  window.innerWidth -
                  document.documentElement.getBoundingClientRect().width;
                t < 0 && (t = 0);
                const i = e.currentStyle || window.getComputedStyle(e),
                  n = parseFloat(i.marginRight);
                (document.documentElement.style.setProperty(
                  "--fancybox-scrollbar-compensate",
                  `${t}px`,
                ),
                  n && e.style.setProperty("--fancybox-body-margin", `${n}px`),
                  e.classList.add("hide-scrollbar"));
              })(),
            this.initLayout(),
            this.scale());
          const e = () => {
              (this.initCarousel(this.userSlides),
                (this.state = Ua.Ready),
                this.attachEvents(),
                this.emit("ready"),
                setTimeout(() => {
                  this.container &&
                    this.container.setAttribute("aria-hidden", "false");
                }, 16));
            },
            t = this.fsAPI;
          this.option("Fullscreen.autoStart") && t && !t.isFullscreen()
            ? t
                .request(this.container)
                .then(() => e())
                .catch(() => e())
            : e();
        }
        initLayout() {
          var e, t;
          const i = this.option("parentEl") || document.body,
            n = aa(this.localize(this.option("tpl.main") || ""));
          n &&
            (n.setAttribute("id", `fancybox-${this.id}`),
            n.setAttribute("aria-label", this.localize("{{MODAL}}")),
            n.classList.toggle("is-compact", this.isCompact),
            Pa(n, this.option("mainClass") || ""),
            (this.container = n),
            (this.footer = n.querySelector(".fancybox__footer")),
            i.appendChild(n),
            Pa(document.documentElement, "with-fancybox"),
            (vl && bl) ||
              ((vl = document.createElement("span")),
              Pa(vl, "fancybox-focus-guard"),
              vl.setAttribute("tabindex", "0"),
              vl.setAttribute("aria-hidden", "true"),
              vl.setAttribute("aria-label", "Focus guard"),
              (bl = vl.cloneNode()),
              null === (e = n.parentElement) ||
                void 0 === e ||
                e.insertBefore(vl, n),
              null === (t = n.parentElement) || void 0 === t || t.append(bl)),
            this.option("animated") &&
              (Pa(n, "is-animated"),
              setTimeout(() => {
                this.isClosing() || Ca(n, "is-animated");
              }, 350)),
            this.emit("initLayout"));
        }
        initCarousel(e) {
          const t = this.container;
          if (!t) return;
          const i = t.querySelector(".fancybox__carousel");
          if (!i) return;
          const n = (this.carousel = new Ha(
            i,
            ga(
              {},
              {
                slides: e,
                transition: "fade",
                Panzoom: {
                  lockAxis: this.option("dragToClose") ? "xy" : "x",
                  infinite: !!this.option("dragToClose") && "y",
                },
                Dots: !1,
                Navigation: {
                  classes: {
                    container: "fancybox__nav",
                    button: "f-button",
                    isNext: "is-next",
                    isPrev: "is-prev",
                  },
                },
                initialPage: this.option("startIndex"),
                l10n: this.option("l10n"),
              },
              this.option("Carousel") || {},
            ),
          ));
          (n.on("*", (e, t, ...i) => {
            this.emit(`Carousel.${t}`, e, ...i);
          }),
            n.on(["ready", "change"], () => {
              var e;
              const t = this.getSlide();
              (t &&
                (null === (e = t.panzoom) ||
                  void 0 === e ||
                  e.updateControls()),
                this.manageCaption(t));
            }),
            n.on("removeSlide", (e, t) => {
              (t.closeBtnEl && t.closeBtnEl.remove(),
                (t.closeBtnEl = void 0),
                t.captionEl && t.captionEl.remove(),
                (t.captionEl = void 0),
                t.spinnerEl && t.spinnerEl.remove(),
                (t.spinnerEl = void 0),
                (t.state = void 0));
            }),
            n.on("Panzoom.touchStart", () => {
              this.isCompact || this.endIdle();
            }),
            n.on("settle", () => {
              (this.idleTimer ||
                this.isCompact ||
                !this.option("idle") ||
                this.setIdle(),
                this.option("autoFocus") && this.checkFocus());
            }),
            this.option("dragToClose") &&
              (n.on("Panzoom.afterTransform", (e, t) => {
                const i = this.getSlide();
                if (i && ra(i.el)) return;
                const n = this.container;
                if (n) {
                  const e = Math.abs(t.current.f),
                    i =
                      e < 1
                        ? ""
                        : Math.max(
                            0.5,
                            Math.min(
                              1,
                              1 - (e / t.contentRect.fitHeight) * 1.5,
                            ),
                          );
                  (n.style.setProperty("--fancybox-ts", i ? "0s" : ""),
                    n.style.setProperty("--fancybox-opacity", i + ""));
                }
              }),
              n.on("Panzoom.touchEnd", (e, t, i) => {
                var n;
                const s = this.getSlide();
                if (s && ra(s.el)) return;
                if (
                  t.isMobile &&
                  document.activeElement &&
                  -1 !==
                    ["TEXTAREA", "INPUT"].indexOf(
                      null === (n = document.activeElement) || void 0 === n
                        ? void 0
                        : n.nodeName,
                    )
                )
                  return;
                const r = Math.abs(t.dragOffset.y);
                "y" === t.lockedAxis &&
                  (r >= 200 || (r >= 50 && t.dragOffset.time < 300)) &&
                  (i && i.cancelable && i.preventDefault(),
                  this.close(
                    i,
                    "f-throwOut" + (t.current.f < 0 ? "Up" : "Down"),
                  ));
              })),
            n.on(["change"], (e) => {
              var t;
              let i =
                null === (t = this.getSlide()) || void 0 === t
                  ? void 0
                  : t.triggerEl;
              if (i) {
                const t = new CustomEvent("slideTo", {
                  bubbles: !0,
                  cancelable: !0,
                  detail: e.page,
                });
                i.dispatchEvent(t);
              }
            }),
            n.on(["refresh", "change"], (e) => {
              const t = this.container;
              if (!t) return;
              for (const i of t.querySelectorAll(
                "[data-fancybox-current-index]",
              ))
                i.innerHTML = e.page + 1;
              for (const i of t.querySelectorAll("[data-fancybox-count]"))
                i.innerHTML = e.pages.length;
              if (!e.isInfinite) {
                for (const i of t.querySelectorAll("[data-fancybox-next]"))
                  e.page < e.pages.length - 1
                    ? (i.removeAttribute("disabled"),
                      i.removeAttribute("tabindex"))
                    : (i.setAttribute("disabled", ""),
                      i.setAttribute("tabindex", "-1"));
                for (const i of t.querySelectorAll("[data-fancybox-prev]"))
                  e.page > 0
                    ? (i.removeAttribute("disabled"),
                      i.removeAttribute("tabindex"))
                    : (i.setAttribute("disabled", ""),
                      i.setAttribute("tabindex", "-1"));
              }
              const i = this.getSlide();
              if (!i) return;
              let n = i.downloadSrc || "";
              n ||
                "image" !== i.type ||
                i.error ||
                "string" != typeof i.src ||
                (n = i.src);
              for (const e of t.querySelectorAll("[data-fancybox-download]")) {
                const t = i.downloadFilename;
                n
                  ? (e.removeAttribute("disabled"),
                    e.removeAttribute("tabindex"),
                    e.setAttribute("href", n),
                    e.setAttribute("download", t || n),
                    e.setAttribute("target", "_blank"))
                  : (e.setAttribute("disabled", ""),
                    e.setAttribute("tabindex", "-1"),
                    e.removeAttribute("href"),
                    e.removeAttribute("download"));
              }
            }),
            this.emit("initCarousel"));
        }
        attachEvents() {
          const e = this.container;
          if (!e) return;
          (e.addEventListener("click", this.onClick, {
            passive: !1,
            capture: !1,
          }),
            e.addEventListener("wheel", this.onWheel, {
              passive: !1,
              capture: !1,
            }),
            document.addEventListener("keydown", this.onKeydown, {
              passive: !1,
              capture: !0,
            }),
            document.addEventListener(
              "visibilitychange",
              this.onVisibilityChange,
              !1,
            ),
            document.addEventListener("mousemove", this.onMousemove),
            this.option("trapFocus") &&
              document.addEventListener("focus", this.onFocus, !0),
            window.addEventListener("resize", this.onResize));
          const t = window.visualViewport;
          t &&
            (t.addEventListener("scroll", this.onResize),
            t.addEventListener("resize", this.onResize));
        }
        detachEvents() {
          const e = this.container;
          if (!e) return;
          (document.removeEventListener("keydown", this.onKeydown, {
            passive: !1,
            capture: !0,
          }),
            e.removeEventListener("wheel", this.onWheel, {
              passive: !1,
              capture: !1,
            }),
            e.removeEventListener("click", this.onClick, {
              passive: !1,
              capture: !1,
            }),
            document.removeEventListener("mousemove", this.onMousemove),
            window.removeEventListener("resize", this.onResize));
          const t = window.visualViewport;
          (t &&
            (t.removeEventListener("resize", this.onResize),
            t.removeEventListener("scroll", this.onResize)),
            document.removeEventListener(
              "visibilitychange",
              this.onVisibilityChange,
              !1,
            ),
            document.removeEventListener("focus", this.onFocus, !0));
        }
        scale() {
          const e = this.container;
          if (!e) return;
          const t = window.visualViewport,
            i = Math.max(1, (null == t ? void 0 : t.scale) || 1);
          let n = "",
            s = "",
            r = "";
          if (t && i > 1) {
            let e = `${t.offsetLeft}px`,
              o = `${t.offsetTop}px`;
            ((n = t.width * i + "px"),
              (s = t.height * i + "px"),
              (r = `translate3d(${e}, ${o}, 0) scale(${1 / i})`));
          }
          ((e.style.transform = r), (e.style.width = n), (e.style.height = s));
        }
        onClick(e) {
          var t, i;
          const { container: n, isCompact: s } = this;
          if (!n || this.isClosing()) return;
          !s && this.option("idle") && this.resetIdle();
          const r = document.activeElement;
          if (gl() && r && n.contains(r)) return;
          const o = e.composedPath()[0];
          if (
            o ===
            (null === (t = this.carousel) || void 0 === t
              ? void 0
              : t.container)
          )
            return;
          if (o.closest(".f-spinner") || o.closest("[data-fancybox-close]"))
            return (e.preventDefault(), void this.close(e));
          if (o.closest("[data-fancybox-prev]"))
            return (e.preventDefault(), void this.prev());
          if (o.closest("[data-fancybox-next]"))
            return (e.preventDefault(), void this.next());
          if (
            s &&
            "image" ===
              (null === (i = this.getSlide()) || void 0 === i ? void 0 : i.type)
          )
            return void (this.clickTimer
              ? (clearTimeout(this.clickTimer), (this.clickTimer = null))
              : (this.clickTimer = setTimeout(() => {
                  (this.toggleIdle(), (this.clickTimer = null));
                }, 350)));
          if ((this.emit("click", e), e.defaultPrevented)) return;
          let a = !1;
          if (o.closest(".fancybox__content")) {
            if (r) {
              if (r.closest("[contenteditable]")) return;
              o.matches(Ya) || r.blur();
            }
            if (gl()) return;
            a = this.option("contentClick");
          } else
            o.closest(".fancybox__carousel") &&
              !o.matches(Ya) &&
              (a = this.option("backdropClick"));
          "close" === a
            ? (e.preventDefault(), this.close(e))
            : "next" === a
              ? (e.preventDefault(), this.next())
              : "prev" === a && (e.preventDefault(), this.prev());
        }
        onWheel(e) {
          const t = this.option("wheel", e),
            i = "slide" === t,
            n = [-e.deltaX || 0, -e.deltaY || 0, -e.detail || 0].reduce(
              function (e, t) {
                return Math.abs(t) > Math.abs(e) ? t : e;
              },
            ),
            s = Math.max(-1, Math.min(1, n)),
            r = Date.now();
          this.pwt && r - this.pwt < 300
            ? i && e.preventDefault()
            : ((this.pwt = r),
              this.emit("wheel", e),
              e.defaultPrevented ||
                ("close" === t
                  ? (e.preventDefault(), this.close(e))
                  : "slide" === t &&
                    (e.preventDefault(), this[s > 0 ? "prev" : "next"]())));
        }
        onKeydown(e) {
          if (!this.isTopmost()) return;
          this.isCompact ||
            !this.option("idle") ||
            this.isClosing() ||
            this.resetIdle();
          const t = e.key,
            i = this.option("keyboard");
          if (!i || e.ctrlKey || e.altKey || e.shiftKey) return;
          const n = e.composedPath()[0],
            s = document.activeElement && document.activeElement.classList,
            r =
              (s && s.contains("f-button")) ||
              n.dataset.carouselPage ||
              n.dataset.carouselIndex;
          if (
            "Escape" !== t &&
            !r &&
            Ea(n) &&
            (n.isContentEditable ||
              -1 !==
                ["TEXTAREA", "OPTION", "INPUT", "SELECT", "VIDEO"].indexOf(
                  n.nodeName,
                ))
          )
            return;
          this.emit("keydown", t, e);
          const o = i[t];
          "function" == typeof this[o] && (e.preventDefault(), this[o]());
        }
        onResize() {
          const e = this.container;
          if (!e) return;
          const t = this.isCompact;
          (e.classList.toggle("is-compact", t),
            this.manageCaption(this.getSlide()),
            this.isCompact ? this.clearIdle() : this.endIdle(),
            this.scale(),
            this.emit("resize"));
        }
        onFocus(e) {
          this.isTopmost() && this.checkFocus(e);
        }
        onMousemove(e) {
          ((this.prevMouseMoveEvent = e),
            !this.isCompact && this.option("idle") && this.resetIdle());
        }
        onVisibilityChange() {
          "visible" === document.visibilityState
            ? this.checkFocus()
            : this.endIdle();
        }
        manageCloseBtn(e) {
          const t = this.optionFor(e, "closeButton") || !1;
          if ("auto" === t) {
            const e = this.plugins.Toolbar;
            if (e && e.state === hl.Ready) return;
          }
          if (!t) return;
          if (!e.contentEl || e.closeBtnEl) return;
          const i = this.option("tpl.closeButton");
          if (i) {
            const t = aa(this.localize(i));
            ((e.closeBtnEl = e.contentEl.appendChild(t)),
              e.el && Pa(e.el, "has-close-btn"));
          }
        }
        manageCaption(e) {
          var t, i;
          const n = "fancybox__caption",
            s = "has-caption",
            r = this.container;
          if (!r) return;
          const o = this.isCompact || this.option("commonCaption"),
            a = !o;
          if (
            (this.caption && this.stop(this.caption),
            a && this.caption && (this.caption.remove(), (this.caption = null)),
            o && !this.caption)
          )
            for (const e of (null === (t = this.carousel) || void 0 === t
              ? void 0
              : t.slides) || [])
              e.captionEl &&
                (e.captionEl.remove(),
                (e.captionEl = void 0),
                Ca(e.el, s),
                null === (i = e.el) ||
                  void 0 === i ||
                  i.removeAttribute("aria-labelledby"));
          if (
            (e || (e = this.getSlide()), !e || (o && !this.isCurrentSlide(e)))
          )
            return;
          const l = e.el;
          let c = this.optionFor(e, "caption", "");
          if ("string" != typeof c || !c.length)
            return void (
              o &&
              this.caption &&
              this.animate(this.caption, "f-fadeOut", () => {
                var e;
                (null === (e = this.caption) || void 0 === e || e.remove(),
                  (this.caption = null));
              })
            );
          let u = null;
          if (a) {
            if (((u = e.captionEl || null), l && !u)) {
              const t = `fancybox__caption_${this.id}_${e.index}`;
              ((u = document.createElement("div")),
                Pa(u, n),
                u.setAttribute("id", t),
                (e.captionEl = l.appendChild(u)),
                Pa(l, s),
                l.setAttribute("aria-labelledby", t));
            }
          } else
            ((u = this.caption),
              u || (u = r.querySelector("." + n)),
              u ||
                ((u = document.createElement("div")),
                (u.dataset.fancyboxCaption = ""),
                Pa(u, n),
                (u.innerHTML = c),
                (this.footer || r).prepend(u)),
              Pa(r, s),
              (this.caption = u));
          u && (u.innerHTML = c);
        }
        checkFocus(e) {
          var t;
          const i = document.activeElement || null;
          (i &&
            (null === (t = this.container) || void 0 === t
              ? void 0
              : t.contains(i))) ||
            this.focus(e);
        }
        focus(e) {
          var t;
          if (this.ignoreFocusChange) return;
          const i = document.activeElement || null,
            n = (null == e ? void 0 : e.target) || null,
            s = this.container,
            r = this.getSlide();
          if (
            !s ||
            !(null === (t = this.carousel) || void 0 === t
              ? void 0
              : t.viewport)
          )
            return;
          if (!e && i && s.contains(i)) return;
          const o = r && r.state === Za.Ready ? r.el : null;
          if (!o || o.contains(i) || s === i) return;
          (e && e.cancelable && e.preventDefault(),
            (this.ignoreFocusChange = !0));
          const a = Array.from(s.querySelectorAll(Ya));
          let l = [],
            c = null;
          for (let e of a) {
            const t = !e.offsetParent || e.closest('[aria-hidden="true"]'),
              i = o && o.contains(e),
              n = !this.carousel.viewport.contains(e);
            e === s || ((i || n) && !t)
              ? (l.push(e),
                void 0 !== e.dataset.origTabindex &&
                  (e.tabIndex = parseFloat(e.dataset.origTabindex)),
                e.removeAttribute("data-orig-tabindex"),
                (!e.hasAttribute("autoFocus") && c) || (c = e))
              : ((e.dataset.origTabindex =
                  void 0 === e.dataset.origTabindex
                    ? e.getAttribute("tabindex") || void 0
                    : e.dataset.origTabindex),
                (e.tabIndex = -1));
          }
          let u = null;
          (e
            ? (!n || l.indexOf(n) < 0) &&
              ((u = c || s),
              l.length &&
                (i === bl
                  ? (u = l[0])
                  : (this.lastFocus !== s && i !== vl) ||
                    (u = l[l.length - 1])))
            : (u = r && "image" === r.type ? s : c || s),
            u && Va(u),
            (this.lastFocus = document.activeElement),
            (this.ignoreFocusChange = !1));
        }
        next() {
          const e = this.carousel;
          e && e.pages.length > 1 && e.slideNext();
        }
        prev() {
          const e = this.carousel;
          e && e.pages.length > 1 && e.slidePrev();
        }
        jumpTo(...e) {
          this.carousel && this.carousel.slideTo(...e);
        }
        isTopmost() {
          var e;
          return (
            (null === (e = xl.getInstance()) || void 0 === e ? void 0 : e.id) ==
            this.id
          );
        }
        animate(e = null, t = "", i) {
          if (!e || !t) return void (i && i());
          this.stop(e);
          const n = (s) => {
            s.target === e &&
              e.dataset.animationName &&
              (e.removeEventListener("animationend", n),
              delete e.dataset.animationName,
              i && i(),
              Ca(e, t));
          };
          ((e.dataset.animationName = t),
            e.addEventListener("animationend", n),
            Pa(e, t));
        }
        stop(e) {
          e &&
            e.dispatchEvent(
              new CustomEvent("animationend", {
                bubbles: !1,
                cancelable: !0,
                currentTarget: e,
              }),
            );
        }
        setContent(e, t = "", i = !0) {
          if (this.isClosing()) return;
          const n = e.el;
          if (!n) return;
          let s = null;
          if (
            (Ea(t)
              ? (s = t)
              : ((s = aa(t + "")),
                Ea(s) ||
                  ((s = document.createElement("div")),
                  (s.innerHTML = t + ""))),
            ["img", "picture", "iframe", "video", "audio"].includes(
              s.nodeName.toLowerCase(),
            ))
          ) {
            const e = document.createElement("div");
            (e.appendChild(s), (s = e));
          }
          (Ea(s) && e.filter && !e.error && (s = s.querySelector(e.filter)),
            s && Ea(s)
              ? (Pa(s, "fancybox__content"),
                e.id && s.setAttribute("id", e.id),
                ("none" !== s.style.display &&
                  "none" !== getComputedStyle(s).getPropertyValue("display")) ||
                  (s.style.display =
                    e.display || this.option("defaultDisplay") || "flex"),
                n.classList.add(
                  `has-${e.error ? "error" : e.type || "unknown"}`,
                ),
                n.prepend(s),
                (e.contentEl = s),
                i && this.revealContent(e),
                this.manageCloseBtn(e),
                this.manageCaption(e))
              : this.setError(e, "{{ELEMENT_NOT_FOUND}}"));
        }
        revealContent(e, t) {
          const i = e.el,
            n = e.contentEl;
          i &&
            n &&
            (this.emit("reveal", e),
            this.hideLoading(e),
            (e.state = Za.Opening),
            (t = this.isOpeningSlide(e)
              ? void 0 === t
                ? this.optionFor(e, "showClass")
                : t
              : "f-fadeIn")
              ? this.animate(n, t, () => {
                  this.done(e);
                })
              : this.done(e));
        }
        done(e) {
          this.isClosing() ||
            ((e.state = Za.Ready),
            this.emit("done", e),
            Pa(e.el, "is-done"),
            this.isCurrentSlide(e) &&
              this.option("autoFocus") &&
              queueMicrotask(() => {
                this.option("autoFocus") &&
                  (this.option("autoFocus") ? this.focus() : this.checkFocus());
              }),
            this.isOpeningSlide(e) &&
              !this.isCompact &&
              this.option("idle") &&
              this.setIdle());
        }
        isCurrentSlide(e) {
          const t = this.getSlide();
          return !(!e || !t) && t.index === e.index;
        }
        isOpeningSlide(e) {
          var t, i;
          return (
            null ===
              (null === (t = this.carousel) || void 0 === t
                ? void 0
                : t.prevPage) &&
            e.index ===
              (null === (i = this.getSlide()) || void 0 === i
                ? void 0
                : i.index)
          );
        }
        showLoading(e) {
          e.state = Za.Loading;
          const t = e.el;
          t &&
            (Pa(t, "is-loading"),
            this.emit("loading", e),
            e.spinnerEl ||
              setTimeout(() => {
                if (
                  !this.isClosing() &&
                  !e.spinnerEl &&
                  e.state === Za.Loading
                ) {
                  let i = aa(Ta);
                  ((e.spinnerEl = i),
                    t.prepend(i),
                    this.animate(i, "f-fadeIn"));
                }
              }, 250));
        }
        hideLoading(e) {
          const t = e.el;
          if (!t) return;
          const i = e.spinnerEl;
          this.isClosing()
            ? null == i || i.remove()
            : (Ca(t, "is-loading"),
              i &&
                this.animate(i, "f-fadeOut", () => {
                  i.remove();
                }),
              e.state === Za.Loading &&
                (this.emit("loaded", e), (e.state = Za.Ready)));
        }
        setError(e, t) {
          if (this.isClosing()) return;
          (this.emit("error"),
            (e.error = t),
            this.hideLoading(e),
            this.clearContent(e));
          const i = document.createElement("div");
          (i.classList.add("fancybox-error"),
            (i.innerHTML = this.localize(t || "<p>{{ERROR}}</p>")),
            this.setContent(e, i));
        }
        clearContent(e) {
          var t;
          (null === (t = this.carousel) ||
            void 0 === t ||
            t.emit("removeSlide", e),
            e.contentEl && (e.contentEl.remove(), (e.contentEl = void 0)),
            e.closeBtnEl && (e.closeBtnEl.remove(), (e.closeBtnEl = void 0)));
          const i = e.el;
          i &&
            (Ca(i, "is-loading"),
            Ca(i, "has-error"),
            Ca(i, "has-unknown"),
            Ca(i, `has-${e.type || "unknown"}`));
        }
        getSlide() {
          var e;
          const t = this.carousel;
          return (
            (null ===
              (e = null == t ? void 0 : t.pages[null == t ? void 0 : t.page]) ||
            void 0 === e
              ? void 0
              : e.slides[0]) || void 0
          );
        }
        close(e, t) {
          if (this.isClosing()) return;
          const i = new Event("shouldClose", { bubbles: !0, cancelable: !0 });
          if ((this.emit("shouldClose", i, e), i.defaultPrevented)) return;
          e && e.cancelable && (e.preventDefault(), e.stopPropagation());
          const n = this.fsAPI,
            s = () => {
              this.proceedClose(e, t);
            };
          n && n.isFullscreen()
            ? Promise.resolve(n.exit()).then(() => s())
            : s();
        }
        clearIdle() {
          (this.idleTimer && clearTimeout(this.idleTimer),
            (this.idleTimer = null));
        }
        setIdle(e = !1) {
          const t = () => {
            (this.clearIdle(),
              (this.idle = !0),
              Pa(this.container, "is-idle"),
              this.emit("setIdle"));
          };
          if ((this.clearIdle(), !this.isClosing()))
            if (e) t();
            else {
              const e = this.option("idle");
              e && (this.idleTimer = setTimeout(t, e));
            }
        }
        endIdle() {
          (this.clearIdle(),
            this.idle &&
              !this.isClosing() &&
              ((this.idle = !1),
              Ca(this.container, "is-idle"),
              this.emit("endIdle")));
        }
        resetIdle() {
          (this.endIdle(), this.setIdle());
        }
        toggleIdle() {
          this.idle ? this.endIdle() : this.setIdle(!0);
        }
        toggleFullscreen() {
          const e = this.fsAPI;
          e &&
            (e.isFullscreen()
              ? e.exit()
              : this.container && e.request(this.container));
        }
        isClosing() {
          return [Ua.Closing, Ua.CustomClosing, Ua.Destroy].includes(
            this.state,
          );
        }
        proceedClose(e, t) {
          var i, n;
          ((this.state = Ua.Closing), this.clearIdle(), this.detachEvents());
          const s = this.container,
            r = this.carousel,
            o = this.getSlide(),
            a =
              o && this.option("placeFocusBack")
                ? o.triggerEl || this.option("trigger")
                : null;
          if (
            (a && (qa(a) ? Va(a) : a.focus()),
            s &&
              (Pa(s, "is-closing"),
              s.setAttribute("aria-hidden", "true"),
              this.option("animated") && Pa(s, "is-animated"),
              (s.style.pointerEvents = "none")),
            r)
          ) {
            (r.clearTransitions(),
              null === (i = r.panzoom) || void 0 === i || i.destroy(),
              null === (n = r.plugins.Navigation) ||
                void 0 === n ||
                n.detach());
            for (const e of r.slides) {
              ((e.state = Za.Closing), this.hideLoading(e));
              const t = e.contentEl;
              t && this.stop(t);
              const i = null == e ? void 0 : e.panzoom;
              (i && (i.stop(), i.detachEvents(), i.detachObserver()),
                this.isCurrentSlide(e) || r.emit("removeSlide", e));
            }
          }
          (this.emit("close", e),
            this.state !== Ua.CustomClosing
              ? (void 0 === t && o && (t = this.optionFor(o, "hideClass")),
                t && o
                  ? (this.animate(o.contentEl, t, () => {
                      r && r.emit("removeSlide", o);
                    }),
                    setTimeout(() => {
                      this.destroy();
                    }, 500))
                  : this.destroy())
              : setTimeout(() => {
                  this.destroy();
                }, 500));
        }
        destroy() {
          var e;
          if (this.state === Ua.Destroy) return;
          ((this.state = Ua.Destroy),
            null === (e = this.carousel) || void 0 === e || e.destroy());
          const t = this.container;
          (t && t.remove(), yl.delete(this.id));
          const i = xl.getInstance();
          i
            ? i.focus()
            : (vl && (vl.remove(), (vl = null)),
              bl && (bl.remove(), (bl = null)),
              Ca(document.documentElement, "with-fancybox"),
              (() => {
                if (!Wa) return;
                const e = document,
                  t = e.body;
                (t.classList.remove("hide-scrollbar"),
                  t.style.setProperty("--fancybox-body-margin", ""),
                  e.documentElement.style.setProperty(
                    "--fancybox-scrollbar-compensate",
                    "",
                  ));
              })(),
              this.emit("destroy"));
        }
        static bind(e, t, i) {
          if (!Wa) return;
          let n,
            s = "",
            r = {};
          if (
            (void 0 === e
              ? (n = document.body)
              : "string" == typeof e
                ? ((n = document.body),
                  (s = e),
                  "object" == typeof t && (r = t || {}))
                : ((n = e),
                  "string" == typeof t && (s = t),
                  "object" == typeof i && (r = i || {})),
            !n || !Ea(n))
          )
            return;
          s = s || "[data-fancybox]";
          const o = xl.openers.get(n) || new Map();
          (o.set(s, r),
            xl.openers.set(n, o),
            1 === o.size && n.addEventListener("click", xl.fromEvent));
        }
        static unbind(e, t) {
          let i,
            n = "";
          if (
            ("string" == typeof e
              ? ((i = document.body), (n = e))
              : ((i = e), "string" == typeof t && (n = t)),
            !i)
          )
            return;
          const s = xl.openers.get(i);
          (s && n && s.delete(n),
            (n && s) ||
              (xl.openers.delete(i),
              i.removeEventListener("click", xl.fromEvent)));
        }
        static destroy() {
          let e;
          for (; (e = xl.getInstance()); ) e.destroy();
          for (const e of xl.openers.keys())
            e.removeEventListener("click", xl.fromEvent);
          xl.openers = new Map();
        }
        static fromEvent(e) {
          if (e.defaultPrevented) return;
          if (e.button && 0 !== e.button) return;
          if (e.ctrlKey || e.metaKey || e.shiftKey) return;
          let t = e.composedPath()[0];
          const i = t.closest("[data-fancybox-trigger]");
          if (i) {
            const e = i.dataset.fancyboxTrigger || "",
              n = document.querySelectorAll(`[data-fancybox="${e}"]`),
              s = parseInt(i.dataset.fancyboxIndex || "", 10) || 0;
            t = n[s] || t;
          }
          if (!(t && t instanceof Element)) return;
          let n, s, r, o;
          if (
            ([...xl.openers].reverse().find(
              ([e, i]) =>
                !(
                  !e.contains(t) ||
                  ![...i].reverse().find(([i, a]) => {
                    let l = t.closest(i);
                    return !!l && ((n = e), (s = i), (r = l), (o = a), !0);
                  })
                ),
            ),
            !n || !s || !r)
          )
            return;
          ((o = o || {}), e.preventDefault(), (t = r));
          let a = [],
            l = ga({}, Ga, o);
          ((l.event = e), (l.trigger = t), (l.delegate = i));
          const c = l.groupAll,
            u = l.groupAttr,
            d = u && t ? t.getAttribute(`${u}`) : "";
          if (
            ((!t || d || c) && (a = [].slice.call(n.querySelectorAll(s))),
            t &&
              !c &&
              (a = d ? a.filter((e) => e.getAttribute(`${u}`) === d) : [t]),
            !a.length)
          )
            return;
          const h = xl.getInstance();
          return h && h.options.trigger && a.indexOf(h.options.trigger) > -1
            ? void 0
            : (t && (l.startIndex = a.indexOf(t)), xl.fromNodes(a, l));
        }
        static fromSelector(e, t) {
          let i = null,
            n = "";
          if (
            ("string" == typeof e
              ? ((i = document.body), (n = e))
              : e instanceof HTMLElement &&
                "string" == typeof t &&
                ((i = e), (n = t)),
            !i || !n)
          )
            return !1;
          const s = xl.openers.get(i);
          if (!s) return !1;
          const r = s.get(n);
          return !!r && xl.fromNodes(Array.from(i.querySelectorAll(n)), r);
        }
        static fromNodes(e, t) {
          t = ga({}, Ga, t || {});
          const i = [];
          for (const n of e) {
            const e = n.dataset || {},
              s =
                e.src ||
                n.getAttribute("href") ||
                n.getAttribute("currentSrc") ||
                n.getAttribute("src") ||
                void 0;
            let r;
            const o = t.delegate;
            let a;
            (o &&
              i.length === t.startIndex &&
              (r =
                o instanceof HTMLImageElement
                  ? o
                  : o.querySelector("img:not([aria-hidden])")),
              r ||
                (r =
                  n instanceof HTMLImageElement
                    ? n
                    : n.querySelector("img:not([aria-hidden])")),
              r &&
                ((a = r.currentSrc || r.src || void 0),
                !a &&
                  r.dataset &&
                  (a = r.dataset.lazySrc || r.dataset.src || void 0)));
            const l = {
              src: s,
              triggerEl: n,
              thumbEl: r,
              thumbElSrc: a,
              thumbSrc: a,
            };
            for (const t in e) "fancybox" !== t && (l[t] = e[t] + "");
            i.push(l);
          }
          return new xl(i, t);
        }
        static getInstance(e) {
          return e
            ? yl.get(e)
            : Array.from(yl.values())
                .reverse()
                .find((e) => !e.isClosing() && e) || null;
        }
        static getSlide() {
          var e;
          return (
            (null === (e = xl.getInstance()) || void 0 === e
              ? void 0
              : e.getSlide()) || null
          );
        }
        static show(e = [], t = {}) {
          return new xl(e, t);
        }
        static next() {
          const e = xl.getInstance();
          e && e.next();
        }
        static prev() {
          const e = xl.getInstance();
          e && e.prev();
        }
        static close(e = !0, ...t) {
          if (e) for (const e of yl.values()) e.close(...t);
          else {
            const e = xl.getInstance();
            e && e.close(...t);
          }
        }
      }
      function Sl(e) {
        return (
          (Sl =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                }),
          Sl(e)
        );
      }
      function _l(e) {
        return (
          (function (e) {
            if (Array.isArray(e)) return Tl(e);
          })(e) ||
          (function (e) {
            if (
              ("undefined" != typeof Symbol && null != e[Symbol.iterator]) ||
              null != e["@@iterator"]
            )
              return Array.from(e);
          })(e) ||
          (function (e, t) {
            if (e) {
              if ("string" == typeof e) return Tl(e, t);
              var i = Object.prototype.toString.call(e).slice(8, -1);
              return (
                "Object" === i && e.constructor && (i = e.constructor.name),
                "Map" === i || "Set" === i
                  ? Array.from(e)
                  : "Arguments" === i ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)
                    ? Tl(e, t)
                    : void 0
              );
            }
          })(e) ||
          (function () {
            throw new TypeError(
              "Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })()
        );
      }
      function Tl(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var i = 0, n = new Array(t); i < t; i++) n[i] = e[i];
        return n;
      }
      function El(e, t) {
        for (var i = 0; i < t.length; i++) {
          var n = t[i];
          ((n.enumerable = n.enumerable || !1),
            (n.configurable = !0),
            "value" in n && (n.writable = !0),
            Object.defineProperty(
              e,
              (void 0,
              (s = (function (e, t) {
                if ("object" !== Sl(e) || null === e) return e;
                var i = e[Symbol.toPrimitive];
                if (void 0 !== i) {
                  var n = i.call(e, "string");
                  if ("object" !== Sl(n)) return n;
                  throw new TypeError(
                    "@@toPrimitive must return a primitive value.",
                  );
                }
                return String(e);
              })(n.key)),
              "symbol" === Sl(s) ? s : String(s)),
              n,
            ));
        }
        var s;
      }
      (Object.defineProperty(xl, "version", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: "5.0.17",
      }),
        Object.defineProperty(xl, "defaults", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ga,
        }),
        Object.defineProperty(xl, "Plugins", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ml,
        }),
        Object.defineProperty(xl, "openers", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: new Map(),
        }),
        document.addEventListener("DOMContentLoaded", function () {
          document.querySelectorAll("[data-form]").forEach(function (e) {
            new Cl(e);
          });
        }));
      var Cl = (function () {
        function e(t) {
          (!(function (e, t) {
            if (!(e instanceof t))
              throw new TypeError("Cannot call a class as a function");
          })(this, e),
            (this.form = t),
            (this.url = this.form.getAttribute("action")),
            (this.successMsg = this.form.querySelector("[data-form-success]")),
            (this.errorMsg = this.form.querySelector("[data-form-error]")),
            (this.button = this.form.querySelector("[data-form-submit]")),
            (this.inputs = this.form.querySelectorAll("input")),
            (this.agreement = this.form.querySelector("[data-form-agreement]")),
            (this.formValid = this.form.getAttribute("data-form-valid")),
            this.validateInputs(),
            this.submit());
        }
        var t, i;
        return (
          (t = e),
          (i = [
            {
              key: "validateInputs",
              value: function () {
                var e = this,
                  t = "Поле заполнено неверно";
                this.inputs.forEach(function (i) {
                  var n = i.closest("label");
                  if (n) {
                    var s = n.querySelector("span");
                    if (s)
                      if ("email" == i.type) {
                        var r = new RegExp(
                          "^([A-Za-z0-9_-]+\\.)*[A-Za-z0-9_-]+@[A-Za-z0-9_-]+(\\.[A-Za-z0-9_-]+)*\\.[A-Za-z]{2,6}$",
                        );
                        i.addEventListener("blur", function () {
                          r.test(i.value)
                            ? (i.setAttribute("data-valid", !0),
                              (s.innerHTML = i.placeholder))
                            : (i.setAttribute("data-valid", !1),
                              (s.innerHTML = t),
                              i.focus());
                        });
                      } else
                        "tel" == i.type &&
                          i.addEventListener("blur", function () {
                            i.value.length < 17
                              ? ((s.innerHTML = t),
                                i.setAttribute("data-valid", !1),
                                e.form.setAttribute("data-form-valid", !1),
                                i.focus())
                              : (i.setAttribute("data-valid", !0),
                                e.form.setAttribute("data-form-valid", !0),
                                (s.innerHTML = i.placeholder));
                          });
                  }
                });
              },
            },
            {
              key: "checkAgreement",
              value: function () {
                var e = this;
                this.agreement &&
                  this.agreement.addEventListener("change", function () {
                    (console.log("check agreement"),
                      e.agreement.checked
                        ? e.disableSubmit(!1)
                        : e.disableSubmit(!0));
                  });
              },
            },
            {
              key: "disableSubmit",
              value: function (e) {
                this.button &&
                  (e
                    ? this.button.setAttribute("disabled", "disabled")
                    : (this.button.removeAttribute("disabled"),
                      (this.button.innerHTML = "Отправить")));
              },
            },
            {
              key: "getData",
              value: function () {
                var e = new FormData();
                return (
                  []
                    .concat(
                      _l(this.form.querySelectorAll("input")),
                      _l(this.form.querySelectorAll("textarea")),
                      _l(this.form.querySelectorAll("select")),
                    )
                    .forEach(function (t) {
                      "file" === t.type
                        ? e.append(t.name, t.files[0])
                        : "radio" === t.type || "checkbox" === t.type
                          ? t.checked && e.append(t.name, t.value)
                          : e.append(t.name, t.value);
                    }),
                  e
                );
              },
            },
            {
              key: "submit",
              value: function () {
                var e = this;
                (this.checkAgreement(),
                  this.form.addEventListener("submit", function (t) {
                    (t.preventDefault(),
                      e.form.getAttribute("data-form-valid")
                        ? na()
                            .post(e.url, e.getData())
                            .then(function (t) {
                              (e.showSuccess(), console.log(t));
                            })
                            .catch(function (t) {
                              (e.showError(), console.error(t));
                            })
                            .finally(function () {
                              setTimeout(function () {
                                (e.form.reset(),
                                  xl.close(),
                                  e.successMsg.classList.remove("show"),
                                  e.errorMsg.classList.remove("show"));
                              }, 2e3);
                            })
                        : (e.disableSubmit(!0),
                          (e.button.innerHTML =
                            "Заполните обязательные поля")));
                  }));
              },
            },
            {
              key: "showSuccess",
              value: function () {
                this.successMsg && this.successMsg.classList.add("show");
              },
            },
            {
              key: "showError",
              value: function () {
                this.errorMsg && this.errorMsg.classList.add("show");
              },
            },
          ]),
          i && El(t.prototype, i),
          Object.defineProperty(t, "prototype", { writable: !1 }),
          e
        );
      })();
      function Pl(e) {
        return (
          null !== e &&
          "object" == typeof e &&
          "constructor" in e &&
          e.constructor === Object
        );
      }
      function Ml(e = {}, t = {}) {
        Object.keys(t).forEach((i) => {
          void 0 === e[i]
            ? (e[i] = t[i])
            : Pl(t[i]) &&
              Pl(e[i]) &&
              Object.keys(t[i]).length > 0 &&
              Ml(e[i], t[i]);
        });
      }
      (i(228),
        i(987),
        i(132),
        i(676),
        document.addEventListener("DOMContentLoaded", function () {
          xl.bind("[data-fancybox]", {
            closeButton: !1,
            dragToClose: !1,
            wheel: !1,
            autoFocus: !0,
          });
        }));
      const Ol = {
        body: {},
        addEventListener() {},
        removeEventListener() {},
        activeElement: { blur() {}, nodeName: "" },
        querySelector() {
          return null;
        },
        querySelectorAll() {
          return [];
        },
        getElementById() {
          return null;
        },
        createEvent() {
          return { initEvent() {} };
        },
        createElement() {
          return {
            children: [],
            childNodes: [],
            style: {},
            setAttribute() {},
            getElementsByTagName() {
              return [];
            },
          };
        },
        createElementNS() {
          return {};
        },
        importNode() {
          return null;
        },
        location: {
          hash: "",
          host: "",
          hostname: "",
          href: "",
          origin: "",
          pathname: "",
          protocol: "",
          search: "",
        },
      };
      function kl() {
        const e = "undefined" != typeof document ? document : {};
        return (Ml(e, Ol), e);
      }
      const Al = {
        document: Ol,
        navigator: { userAgent: "" },
        location: {
          hash: "",
          host: "",
          hostname: "",
          href: "",
          origin: "",
          pathname: "",
          protocol: "",
          search: "",
        },
        history: { replaceState() {}, pushState() {}, go() {}, back() {} },
        CustomEvent: function () {
          return this;
        },
        addEventListener() {},
        removeEventListener() {},
        getComputedStyle() {
          return {
            getPropertyValue() {
              return "";
            },
          };
        },
        Image() {},
        Date() {},
        screen: {},
        setTimeout() {},
        clearTimeout() {},
        matchMedia() {
          return {};
        },
        requestAnimationFrame(e) {
          return "undefined" == typeof setTimeout
            ? (e(), null)
            : setTimeout(e, 0);
        },
        cancelAnimationFrame(e) {
          "undefined" != typeof setTimeout && clearTimeout(e);
        },
      };
      function Ll() {
        const e = "undefined" != typeof window ? window : {};
        return (Ml(e, Al), e);
      }
      class zl extends Array {
        constructor(e) {
          "number" == typeof e
            ? super(e)
            : (super(...(e || [])),
              (function (e) {
                const t = e.__proto__;
                Object.defineProperty(e, "__proto__", {
                  get() {
                    return t;
                  },
                  set(e) {
                    t.__proto__ = e;
                  },
                });
              })(this));
        }
      }
      function Dl(e = []) {
        const t = [];
        return (
          e.forEach((e) => {
            Array.isArray(e) ? t.push(...Dl(e)) : t.push(e);
          }),
          t
        );
      }
      function Rl(e, t) {
        return Array.prototype.filter.call(e, t);
      }
      function Il(e, t) {
        const i = Ll(),
          n = kl();
        let s = [];
        if (!t && e instanceof zl) return e;
        if (!e) return new zl(s);
        if ("string" == typeof e) {
          const i = e.trim();
          if (i.indexOf("<") >= 0 && i.indexOf(">") >= 0) {
            let e = "div";
            (0 === i.indexOf("<li") && (e = "ul"),
              0 === i.indexOf("<tr") && (e = "tbody"),
              (0 !== i.indexOf("<td") && 0 !== i.indexOf("<th")) || (e = "tr"),
              0 === i.indexOf("<tbody") && (e = "table"),
              0 === i.indexOf("<option") && (e = "select"));
            const t = n.createElement(e);
            t.innerHTML = i;
            for (let e = 0; e < t.childNodes.length; e += 1)
              s.push(t.childNodes[e]);
          } else
            s = (function (e, t) {
              if ("string" != typeof e) return [e];
              const i = [],
                n = t.querySelectorAll(e);
              for (let e = 0; e < n.length; e += 1) i.push(n[e]);
              return i;
            })(e.trim(), t || n);
        } else if (e.nodeType || e === i || e === n) s.push(e);
        else if (Array.isArray(e)) {
          if (e instanceof zl) return e;
          s = e;
        }
        return new zl(
          (function (e) {
            const t = [];
            for (let i = 0; i < e.length; i += 1)
              -1 === t.indexOf(e[i]) && t.push(e[i]);
            return t;
          })(s),
        );
      }
      Il.fn = zl.prototype;
      const Fl = "resize scroll".split(" ");
      function jl(e) {
        return function (...t) {
          if (void 0 === t[0]) {
            for (let t = 0; t < this.length; t += 1)
              Fl.indexOf(e) < 0 &&
                (e in this[t] ? this[t][e]() : Il(this[t]).trigger(e));
            return this;
          }
          return this.on(e, ...t);
        };
      }
      (jl("click"),
        jl("blur"),
        jl("focus"),
        jl("focusin"),
        jl("focusout"),
        jl("keyup"),
        jl("keydown"),
        jl("keypress"),
        jl("submit"),
        jl("change"),
        jl("mousedown"),
        jl("mousemove"),
        jl("mouseup"),
        jl("mouseenter"),
        jl("mouseleave"),
        jl("mouseout"),
        jl("mouseover"),
        jl("touchstart"),
        jl("touchend"),
        jl("touchmove"),
        jl("resize"),
        jl("scroll"));
      const Bl = {
        addClass: function (...e) {
          const t = Dl(e.map((e) => e.split(" ")));
          return (
            this.forEach((e) => {
              e.classList.add(...t);
            }),
            this
          );
        },
        removeClass: function (...e) {
          const t = Dl(e.map((e) => e.split(" ")));
          return (
            this.forEach((e) => {
              e.classList.remove(...t);
            }),
            this
          );
        },
        hasClass: function (...e) {
          const t = Dl(e.map((e) => e.split(" ")));
          return (
            Rl(this, (e) => t.filter((t) => e.classList.contains(t)).length > 0)
              .length > 0
          );
        },
        toggleClass: function (...e) {
          const t = Dl(e.map((e) => e.split(" ")));
          this.forEach((e) => {
            t.forEach((t) => {
              e.classList.toggle(t);
            });
          });
        },
        attr: function (e, t) {
          if (1 === arguments.length && "string" == typeof e)
            return this[0] ? this[0].getAttribute(e) : void 0;
          for (let i = 0; i < this.length; i += 1)
            if (2 === arguments.length) this[i].setAttribute(e, t);
            else
              for (const t in e)
                ((this[i][t] = e[t]), this[i].setAttribute(t, e[t]));
          return this;
        },
        removeAttr: function (e) {
          for (let t = 0; t < this.length; t += 1) this[t].removeAttribute(e);
          return this;
        },
        transform: function (e) {
          for (let t = 0; t < this.length; t += 1) this[t].style.transform = e;
          return this;
        },
        transition: function (e) {
          for (let t = 0; t < this.length; t += 1)
            this[t].style.transitionDuration =
              "string" != typeof e ? `${e}ms` : e;
          return this;
        },
        on: function (...e) {
          let [t, i, n, s] = e;
          function r(e) {
            const t = e.target;
            if (!t) return;
            const s = e.target.dom7EventData || [];
            if ((s.indexOf(e) < 0 && s.unshift(e), Il(t).is(i))) n.apply(t, s);
            else {
              const e = Il(t).parents();
              for (let t = 0; t < e.length; t += 1)
                Il(e[t]).is(i) && n.apply(e[t], s);
            }
          }
          function o(e) {
            const t = (e && e.target && e.target.dom7EventData) || [];
            (t.indexOf(e) < 0 && t.unshift(e), n.apply(this, t));
          }
          ("function" == typeof e[1] && (([t, n, s] = e), (i = void 0)),
            s || (s = !1));
          const a = t.split(" ");
          let l;
          for (let e = 0; e < this.length; e += 1) {
            const t = this[e];
            if (i)
              for (l = 0; l < a.length; l += 1) {
                const e = a[l];
                (t.dom7LiveListeners || (t.dom7LiveListeners = {}),
                  t.dom7LiveListeners[e] || (t.dom7LiveListeners[e] = []),
                  t.dom7LiveListeners[e].push({
                    listener: n,
                    proxyListener: r,
                  }),
                  t.addEventListener(e, r, s));
              }
            else
              for (l = 0; l < a.length; l += 1) {
                const e = a[l];
                (t.dom7Listeners || (t.dom7Listeners = {}),
                  t.dom7Listeners[e] || (t.dom7Listeners[e] = []),
                  t.dom7Listeners[e].push({ listener: n, proxyListener: o }),
                  t.addEventListener(e, o, s));
              }
          }
          return this;
        },
        off: function (...e) {
          let [t, i, n, s] = e;
          ("function" == typeof e[1] && (([t, n, s] = e), (i = void 0)),
            s || (s = !1));
          const r = t.split(" ");
          for (let e = 0; e < r.length; e += 1) {
            const t = r[e];
            for (let e = 0; e < this.length; e += 1) {
              const r = this[e];
              let o;
              if (
                (!i && r.dom7Listeners
                  ? (o = r.dom7Listeners[t])
                  : i && r.dom7LiveListeners && (o = r.dom7LiveListeners[t]),
                o && o.length)
              )
                for (let e = o.length - 1; e >= 0; e -= 1) {
                  const i = o[e];
                  (n && i.listener === n) ||
                  (n &&
                    i.listener &&
                    i.listener.dom7proxy &&
                    i.listener.dom7proxy === n)
                    ? (r.removeEventListener(t, i.proxyListener, s),
                      o.splice(e, 1))
                    : n ||
                      (r.removeEventListener(t, i.proxyListener, s),
                      o.splice(e, 1));
                }
            }
          }
          return this;
        },
        trigger: function (...e) {
          const t = Ll(),
            i = e[0].split(" "),
            n = e[1];
          for (let s = 0; s < i.length; s += 1) {
            const r = i[s];
            for (let i = 0; i < this.length; i += 1) {
              const s = this[i];
              if (t.CustomEvent) {
                const i = new t.CustomEvent(r, {
                  detail: n,
                  bubbles: !0,
                  cancelable: !0,
                });
                ((s.dom7EventData = e.filter((e, t) => t > 0)),
                  s.dispatchEvent(i),
                  (s.dom7EventData = []),
                  delete s.dom7EventData);
              }
            }
          }
          return this;
        },
        transitionEnd: function (e) {
          const t = this;
          return (
            e &&
              t.on("transitionend", function i(n) {
                n.target === this &&
                  (e.call(this, n), t.off("transitionend", i));
              }),
            this
          );
        },
        outerWidth: function (e) {
          if (this.length > 0) {
            if (e) {
              const e = this.styles();
              return (
                this[0].offsetWidth +
                parseFloat(e.getPropertyValue("margin-right")) +
                parseFloat(e.getPropertyValue("margin-left"))
              );
            }
            return this[0].offsetWidth;
          }
          return null;
        },
        outerHeight: function (e) {
          if (this.length > 0) {
            if (e) {
              const e = this.styles();
              return (
                this[0].offsetHeight +
                parseFloat(e.getPropertyValue("margin-top")) +
                parseFloat(e.getPropertyValue("margin-bottom"))
              );
            }
            return this[0].offsetHeight;
          }
          return null;
        },
        styles: function () {
          const e = Ll();
          return this[0] ? e.getComputedStyle(this[0], null) : {};
        },
        offset: function () {
          if (this.length > 0) {
            const e = Ll(),
              t = kl(),
              i = this[0],
              n = i.getBoundingClientRect(),
              s = t.body,
              r = i.clientTop || s.clientTop || 0,
              o = i.clientLeft || s.clientLeft || 0,
              a = i === e ? e.scrollY : i.scrollTop,
              l = i === e ? e.scrollX : i.scrollLeft;
            return { top: n.top + a - r, left: n.left + l - o };
          }
          return null;
        },
        css: function (e, t) {
          const i = Ll();
          let n;
          if (1 === arguments.length) {
            if ("string" != typeof e) {
              for (n = 0; n < this.length; n += 1)
                for (const t in e) this[n].style[t] = e[t];
              return this;
            }
            if (this[0])
              return i.getComputedStyle(this[0], null).getPropertyValue(e);
          }
          if (2 === arguments.length && "string" == typeof e) {
            for (n = 0; n < this.length; n += 1) this[n].style[e] = t;
            return this;
          }
          return this;
        },
        each: function (e) {
          return e
            ? (this.forEach((t, i) => {
                e.apply(t, [t, i]);
              }),
              this)
            : this;
        },
        html: function (e) {
          if (void 0 === e) return this[0] ? this[0].innerHTML : null;
          for (let t = 0; t < this.length; t += 1) this[t].innerHTML = e;
          return this;
        },
        text: function (e) {
          if (void 0 === e) return this[0] ? this[0].textContent.trim() : null;
          for (let t = 0; t < this.length; t += 1) this[t].textContent = e;
          return this;
        },
        is: function (e) {
          const t = Ll(),
            i = kl(),
            n = this[0];
          let s, r;
          if (!n || void 0 === e) return !1;
          if ("string" == typeof e) {
            if (n.matches) return n.matches(e);
            if (n.webkitMatchesSelector) return n.webkitMatchesSelector(e);
            if (n.msMatchesSelector) return n.msMatchesSelector(e);
            for (s = Il(e), r = 0; r < s.length; r += 1)
              if (s[r] === n) return !0;
            return !1;
          }
          if (e === i) return n === i;
          if (e === t) return n === t;
          if (e.nodeType || e instanceof zl) {
            for (s = e.nodeType ? [e] : e, r = 0; r < s.length; r += 1)
              if (s[r] === n) return !0;
            return !1;
          }
          return !1;
        },
        index: function () {
          let e,
            t = this[0];
          if (t) {
            for (e = 0; null !== (t = t.previousSibling); )
              1 === t.nodeType && (e += 1);
            return e;
          }
        },
        eq: function (e) {
          if (void 0 === e) return this;
          const t = this.length;
          if (e > t - 1) return Il([]);
          if (e < 0) {
            const i = t + e;
            return Il(i < 0 ? [] : [this[i]]);
          }
          return Il([this[e]]);
        },
        append: function (...e) {
          let t;
          const i = kl();
          for (let n = 0; n < e.length; n += 1) {
            t = e[n];
            for (let e = 0; e < this.length; e += 1)
              if ("string" == typeof t) {
                const n = i.createElement("div");
                for (n.innerHTML = t; n.firstChild; )
                  this[e].appendChild(n.firstChild);
              } else if (t instanceof zl)
                for (let i = 0; i < t.length; i += 1) this[e].appendChild(t[i]);
              else this[e].appendChild(t);
          }
          return this;
        },
        prepend: function (e) {
          const t = kl();
          let i, n;
          for (i = 0; i < this.length; i += 1)
            if ("string" == typeof e) {
              const s = t.createElement("div");
              for (s.innerHTML = e, n = s.childNodes.length - 1; n >= 0; n -= 1)
                this[i].insertBefore(s.childNodes[n], this[i].childNodes[0]);
            } else if (e instanceof zl)
              for (n = 0; n < e.length; n += 1)
                this[i].insertBefore(e[n], this[i].childNodes[0]);
            else this[i].insertBefore(e, this[i].childNodes[0]);
          return this;
        },
        next: function (e) {
          return this.length > 0
            ? e
              ? this[0].nextElementSibling &&
                Il(this[0].nextElementSibling).is(e)
                ? Il([this[0].nextElementSibling])
                : Il([])
              : this[0].nextElementSibling
                ? Il([this[0].nextElementSibling])
                : Il([])
            : Il([]);
        },
        nextAll: function (e) {
          const t = [];
          let i = this[0];
          if (!i) return Il([]);
          for (; i.nextElementSibling; ) {
            const n = i.nextElementSibling;
            (e ? Il(n).is(e) && t.push(n) : t.push(n), (i = n));
          }
          return Il(t);
        },
        prev: function (e) {
          if (this.length > 0) {
            const t = this[0];
            return e
              ? t.previousElementSibling && Il(t.previousElementSibling).is(e)
                ? Il([t.previousElementSibling])
                : Il([])
              : t.previousElementSibling
                ? Il([t.previousElementSibling])
                : Il([]);
          }
          return Il([]);
        },
        prevAll: function (e) {
          const t = [];
          let i = this[0];
          if (!i) return Il([]);
          for (; i.previousElementSibling; ) {
            const n = i.previousElementSibling;
            (e ? Il(n).is(e) && t.push(n) : t.push(n), (i = n));
          }
          return Il(t);
        },
        parent: function (e) {
          const t = [];
          for (let i = 0; i < this.length; i += 1)
            null !== this[i].parentNode &&
              (e
                ? Il(this[i].parentNode).is(e) && t.push(this[i].parentNode)
                : t.push(this[i].parentNode));
          return Il(t);
        },
        parents: function (e) {
          const t = [];
          for (let i = 0; i < this.length; i += 1) {
            let n = this[i].parentNode;
            for (; n; )
              (e ? Il(n).is(e) && t.push(n) : t.push(n), (n = n.parentNode));
          }
          return Il(t);
        },
        closest: function (e) {
          let t = this;
          return void 0 === e
            ? Il([])
            : (t.is(e) || (t = t.parents(e).eq(0)), t);
        },
        find: function (e) {
          const t = [];
          for (let i = 0; i < this.length; i += 1) {
            const n = this[i].querySelectorAll(e);
            for (let e = 0; e < n.length; e += 1) t.push(n[e]);
          }
          return Il(t);
        },
        children: function (e) {
          const t = [];
          for (let i = 0; i < this.length; i += 1) {
            const n = this[i].children;
            for (let i = 0; i < n.length; i += 1)
              (e && !Il(n[i]).is(e)) || t.push(n[i]);
          }
          return Il(t);
        },
        filter: function (e) {
          return Il(Rl(this, e));
        },
        remove: function () {
          for (let e = 0; e < this.length; e += 1)
            this[e].parentNode && this[e].parentNode.removeChild(this[e]);
          return this;
        },
      };
      Object.keys(Bl).forEach((e) => {
        Object.defineProperty(Il.fn, e, { value: Bl[e], writable: !0 });
      });
      var $l = Il;
      function Nl(e, t = 0) {
        return setTimeout(e, t);
      }
      function Hl() {
        return Date.now();
      }
      function ql(e) {
        return (
          "object" == typeof e &&
          null !== e &&
          e.constructor &&
          "Object" === Object.prototype.toString.call(e).slice(8, -1)
        );
      }
      function Wl(...e) {
        const t = Object(e[0]),
          i = ["__proto__", "constructor", "prototype"];
        for (let s = 1; s < e.length; s += 1) {
          const r = e[s];
          if (
            null != r &&
            ((n = r),
            !("undefined" != typeof window && void 0 !== window.HTMLElement
              ? n instanceof HTMLElement
              : n && (1 === n.nodeType || 11 === n.nodeType)))
          ) {
            const e = Object.keys(Object(r)).filter((e) => i.indexOf(e) < 0);
            for (let i = 0, n = e.length; i < n; i += 1) {
              const n = e[i],
                s = Object.getOwnPropertyDescriptor(r, n);
              void 0 !== s &&
                s.enumerable &&
                (ql(t[n]) && ql(r[n])
                  ? r[n].__swiper__
                    ? (t[n] = r[n])
                    : Wl(t[n], r[n])
                  : !ql(t[n]) && ql(r[n])
                    ? ((t[n] = {}),
                      r[n].__swiper__ ? (t[n] = r[n]) : Wl(t[n], r[n]))
                    : (t[n] = r[n]));
            }
          }
        }
        var n;
        return t;
      }
      function Xl(e, t, i) {
        e.style.setProperty(t, i);
      }
      function Yl({ swiper: e, targetPosition: t, side: i }) {
        const n = Ll(),
          s = -e.translate;
        let r,
          o = null;
        const a = e.params.speed;
        ((e.wrapperEl.style.scrollSnapType = "none"),
          n.cancelAnimationFrame(e.cssModeFrameID));
        const l = t > s ? "next" : "prev",
          c = (e, t) => ("next" === l && e >= t) || ("prev" === l && e <= t),
          u = () => {
            ((r = new Date().getTime()), null === o && (o = r));
            const l = Math.max(Math.min((r - o) / a, 1), 0),
              d = 0.5 - Math.cos(l * Math.PI) / 2;
            let h = s + d * (t - s);
            if ((c(h, t) && (h = t), e.wrapperEl.scrollTo({ [i]: h }), c(h, t)))
              return (
                (e.wrapperEl.style.overflow = "hidden"),
                (e.wrapperEl.style.scrollSnapType = ""),
                setTimeout(() => {
                  ((e.wrapperEl.style.overflow = ""),
                    e.wrapperEl.scrollTo({ [i]: h }));
                }),
                void n.cancelAnimationFrame(e.cssModeFrameID)
              );
            e.cssModeFrameID = n.requestAnimationFrame(u);
          };
        u();
      }
      let Vl, Gl, Ul;
      function Zl() {
        return (
          Vl ||
            (Vl = (function () {
              const e = Ll(),
                t = kl();
              return {
                smoothScroll:
                  t.documentElement &&
                  "scrollBehavior" in t.documentElement.style,
                touch: !!(
                  "ontouchstart" in e ||
                  (e.DocumentTouch && t instanceof e.DocumentTouch)
                ),
                passiveListener: (function () {
                  let t = !1;
                  try {
                    const i = Object.defineProperty({}, "passive", {
                      get() {
                        t = !0;
                      },
                    });
                    e.addEventListener("testPassiveListener", null, i);
                  } catch (e) {}
                  return t;
                })(),
                gestures: "ongesturestart" in e,
              };
            })()),
          Vl
        );
      }
      var Kl = {
          on(e, t, i) {
            const n = this;
            if (!n.eventsListeners || n.destroyed) return n;
            if ("function" != typeof t) return n;
            const s = i ? "unshift" : "push";
            return (
              e.split(" ").forEach((e) => {
                (n.eventsListeners[e] || (n.eventsListeners[e] = []),
                  n.eventsListeners[e][s](t));
              }),
              n
            );
          },
          once(e, t, i) {
            const n = this;
            if (!n.eventsListeners || n.destroyed) return n;
            if ("function" != typeof t) return n;
            function s(...i) {
              (n.off(e, s),
                s.__emitterProxy && delete s.__emitterProxy,
                t.apply(n, i));
            }
            return ((s.__emitterProxy = t), n.on(e, s, i));
          },
          onAny(e, t) {
            const i = this;
            if (!i.eventsListeners || i.destroyed) return i;
            if ("function" != typeof e) return i;
            const n = t ? "unshift" : "push";
            return (
              i.eventsAnyListeners.indexOf(e) < 0 && i.eventsAnyListeners[n](e),
              i
            );
          },
          offAny(e) {
            const t = this;
            if (!t.eventsListeners || t.destroyed) return t;
            if (!t.eventsAnyListeners) return t;
            const i = t.eventsAnyListeners.indexOf(e);
            return (i >= 0 && t.eventsAnyListeners.splice(i, 1), t);
          },
          off(e, t) {
            const i = this;
            return !i.eventsListeners || i.destroyed
              ? i
              : i.eventsListeners
                ? (e.split(" ").forEach((e) => {
                    void 0 === t
                      ? (i.eventsListeners[e] = [])
                      : i.eventsListeners[e] &&
                        i.eventsListeners[e].forEach((n, s) => {
                          (n === t ||
                            (n.__emitterProxy && n.__emitterProxy === t)) &&
                            i.eventsListeners[e].splice(s, 1);
                        });
                  }),
                  i)
                : i;
          },
          emit(...e) {
            const t = this;
            if (!t.eventsListeners || t.destroyed) return t;
            if (!t.eventsListeners) return t;
            let i, n, s;
            return (
              "string" == typeof e[0] || Array.isArray(e[0])
                ? ((i = e[0]), (n = e.slice(1, e.length)), (s = t))
                : ((i = e[0].events), (n = e[0].data), (s = e[0].context || t)),
              n.unshift(s),
              (Array.isArray(i) ? i : i.split(" ")).forEach((e) => {
                (t.eventsAnyListeners &&
                  t.eventsAnyListeners.length &&
                  t.eventsAnyListeners.forEach((t) => {
                    t.apply(s, [e, ...n]);
                  }),
                  t.eventsListeners &&
                    t.eventsListeners[e] &&
                    t.eventsListeners[e].forEach((e) => {
                      e.apply(s, n);
                    }));
              }),
              t
            );
          },
        },
        Jl = {
          updateSize: function () {
            const e = this;
            let t, i;
            const n = e.$el;
            ((t =
              void 0 !== e.params.width && null !== e.params.width
                ? e.params.width
                : n[0].clientWidth),
              (i =
                void 0 !== e.params.height && null !== e.params.height
                  ? e.params.height
                  : n[0].clientHeight),
              (0 === t && e.isHorizontal()) ||
                (0 === i && e.isVertical()) ||
                ((t =
                  t -
                  parseInt(n.css("padding-left") || 0, 10) -
                  parseInt(n.css("padding-right") || 0, 10)),
                (i =
                  i -
                  parseInt(n.css("padding-top") || 0, 10) -
                  parseInt(n.css("padding-bottom") || 0, 10)),
                Number.isNaN(t) && (t = 0),
                Number.isNaN(i) && (i = 0),
                Object.assign(e, {
                  width: t,
                  height: i,
                  size: e.isHorizontal() ? t : i,
                })));
          },
          updateSlides: function () {
            const e = this;
            function t(t) {
              return e.isHorizontal()
                ? t
                : {
                    width: "height",
                    "margin-top": "margin-left",
                    "margin-bottom ": "margin-right",
                    "margin-left": "margin-top",
                    "margin-right": "margin-bottom",
                    "padding-left": "padding-top",
                    "padding-right": "padding-bottom",
                    marginRight: "marginBottom",
                  }[t];
            }
            function i(e, i) {
              return parseFloat(e.getPropertyValue(t(i)) || 0);
            }
            const n = e.params,
              { $wrapperEl: s, size: r, rtlTranslate: o, wrongRTL: a } = e,
              l = e.virtual && n.virtual.enabled,
              c = l ? e.virtual.slides.length : e.slides.length,
              u = s.children(`.${e.params.slideClass}`),
              d = l ? e.virtual.slides.length : u.length;
            let h = [];
            const p = [],
              f = [];
            let m = n.slidesOffsetBefore;
            "function" == typeof m && (m = n.slidesOffsetBefore.call(e));
            let g = n.slidesOffsetAfter;
            "function" == typeof g && (g = n.slidesOffsetAfter.call(e));
            const v = e.snapGrid.length,
              b = e.slidesGrid.length;
            let y = n.spaceBetween,
              w = -m,
              x = 0,
              S = 0;
            if (void 0 === r) return;
            ("string" == typeof y &&
              y.indexOf("%") >= 0 &&
              (y = (parseFloat(y.replace("%", "")) / 100) * r),
              (e.virtualSize = -y),
              o
                ? u.css({ marginLeft: "", marginBottom: "", marginTop: "" })
                : u.css({ marginRight: "", marginBottom: "", marginTop: "" }),
              n.centeredSlides &&
                n.cssMode &&
                (Xl(e.wrapperEl, "--swiper-centered-offset-before", ""),
                Xl(e.wrapperEl, "--swiper-centered-offset-after", "")));
            const _ = n.grid && n.grid.rows > 1 && e.grid;
            let T;
            _ && e.grid.initSlides(d);
            const E =
              "auto" === n.slidesPerView &&
              n.breakpoints &&
              Object.keys(n.breakpoints).filter(
                (e) => void 0 !== n.breakpoints[e].slidesPerView,
              ).length > 0;
            for (let s = 0; s < d; s += 1) {
              T = 0;
              const o = u.eq(s);
              if (
                (_ && e.grid.updateSlide(s, o, d, t),
                "none" !== o.css("display"))
              ) {
                if ("auto" === n.slidesPerView) {
                  E && (u[s].style[t("width")] = "");
                  const r = getComputedStyle(o[0]),
                    a = o[0].style.transform,
                    l = o[0].style.webkitTransform;
                  if (
                    (a && (o[0].style.transform = "none"),
                    l && (o[0].style.webkitTransform = "none"),
                    n.roundLengths)
                  )
                    T = e.isHorizontal() ? o.outerWidth(!0) : o.outerHeight(!0);
                  else {
                    const e = i(r, "width"),
                      t = i(r, "padding-left"),
                      n = i(r, "padding-right"),
                      s = i(r, "margin-left"),
                      a = i(r, "margin-right"),
                      l = r.getPropertyValue("box-sizing");
                    if (l && "border-box" === l) T = e + s + a;
                    else {
                      const { clientWidth: i, offsetWidth: r } = o[0];
                      T = e + t + n + s + a + (r - i);
                    }
                  }
                  (a && (o[0].style.transform = a),
                    l && (o[0].style.webkitTransform = l),
                    n.roundLengths && (T = Math.floor(T)));
                } else
                  ((T = (r - (n.slidesPerView - 1) * y) / n.slidesPerView),
                    n.roundLengths && (T = Math.floor(T)),
                    u[s] && (u[s].style[t("width")] = `${T}px`));
                (u[s] && (u[s].swiperSlideSize = T),
                  f.push(T),
                  n.centeredSlides
                    ? ((w = w + T / 2 + x / 2 + y),
                      0 === x && 0 !== s && (w = w - r / 2 - y),
                      0 === s && (w = w - r / 2 - y),
                      Math.abs(w) < 0.001 && (w = 0),
                      n.roundLengths && (w = Math.floor(w)),
                      S % n.slidesPerGroup == 0 && h.push(w),
                      p.push(w))
                    : (n.roundLengths && (w = Math.floor(w)),
                      (S - Math.min(e.params.slidesPerGroupSkip, S)) %
                        e.params.slidesPerGroup ==
                        0 && h.push(w),
                      p.push(w),
                      (w = w + T + y)),
                  (e.virtualSize += T + y),
                  (x = T),
                  (S += 1));
              }
            }
            if (
              ((e.virtualSize = Math.max(e.virtualSize, r) + g),
              o &&
                a &&
                ("slide" === n.effect || "coverflow" === n.effect) &&
                s.css({ width: `${e.virtualSize + n.spaceBetween}px` }),
              n.setWrapperSize &&
                s.css({ [t("width")]: `${e.virtualSize + n.spaceBetween}px` }),
              _ && e.grid.updateWrapperSize(T, h, t),
              !n.centeredSlides)
            ) {
              const t = [];
              for (let i = 0; i < h.length; i += 1) {
                let s = h[i];
                (n.roundLengths && (s = Math.floor(s)),
                  h[i] <= e.virtualSize - r && t.push(s));
              }
              ((h = t),
                Math.floor(e.virtualSize - r) - Math.floor(h[h.length - 1]) >
                  1 && h.push(e.virtualSize - r));
            }
            if ((0 === h.length && (h = [0]), 0 !== n.spaceBetween)) {
              const i = e.isHorizontal() && o ? "marginLeft" : t("marginRight");
              u.filter((e, t) => !n.cssMode || t !== u.length - 1).css({
                [i]: `${y}px`,
              });
            }
            if (n.centeredSlides && n.centeredSlidesBounds) {
              let e = 0;
              (f.forEach((t) => {
                e += t + (n.spaceBetween ? n.spaceBetween : 0);
              }),
                (e -= n.spaceBetween));
              const t = e - r;
              h = h.map((e) => (e < 0 ? -m : e > t ? t + g : e));
            }
            if (n.centerInsufficientSlides) {
              let e = 0;
              if (
                (f.forEach((t) => {
                  e += t + (n.spaceBetween ? n.spaceBetween : 0);
                }),
                (e -= n.spaceBetween),
                e < r)
              ) {
                const t = (r - e) / 2;
                (h.forEach((e, i) => {
                  h[i] = e - t;
                }),
                  p.forEach((e, i) => {
                    p[i] = e + t;
                  }));
              }
            }
            if (
              (Object.assign(e, {
                slides: u,
                snapGrid: h,
                slidesGrid: p,
                slidesSizesGrid: f,
              }),
              n.centeredSlides && n.cssMode && !n.centeredSlidesBounds)
            ) {
              (Xl(e.wrapperEl, "--swiper-centered-offset-before", -h[0] + "px"),
                Xl(
                  e.wrapperEl,
                  "--swiper-centered-offset-after",
                  e.size / 2 - f[f.length - 1] / 2 + "px",
                ));
              const t = -e.snapGrid[0],
                i = -e.slidesGrid[0];
              ((e.snapGrid = e.snapGrid.map((e) => e + t)),
                (e.slidesGrid = e.slidesGrid.map((e) => e + i)));
            }
            if (
              (d !== c && e.emit("slidesLengthChange"),
              h.length !== v &&
                (e.params.watchOverflow && e.checkOverflow(),
                e.emit("snapGridLengthChange")),
              p.length !== b && e.emit("slidesGridLengthChange"),
              n.watchSlidesProgress && e.updateSlidesOffset(),
              !(
                l ||
                n.cssMode ||
                ("slide" !== n.effect && "fade" !== n.effect)
              ))
            ) {
              const t = `${n.containerModifierClass}backface-hidden`,
                i = e.$el.hasClass(t);
              d <= n.maxBackfaceHiddenSlides
                ? i || e.$el.addClass(t)
                : i && e.$el.removeClass(t);
            }
          },
          updateAutoHeight: function (e) {
            const t = this,
              i = [],
              n = t.virtual && t.params.virtual.enabled;
            let s,
              r = 0;
            "number" == typeof e
              ? t.setTransition(e)
              : !0 === e && t.setTransition(t.params.speed);
            const o = (e) =>
              n
                ? t.slides.filter(
                    (t) =>
                      parseInt(
                        t.getAttribute("data-swiper-slide-index"),
                        10,
                      ) === e,
                  )[0]
                : t.slides.eq(e)[0];
            if ("auto" !== t.params.slidesPerView && t.params.slidesPerView > 1)
              if (t.params.centeredSlides)
                (t.visibleSlides || $l([])).each((e) => {
                  i.push(e);
                });
              else
                for (s = 0; s < Math.ceil(t.params.slidesPerView); s += 1) {
                  const e = t.activeIndex + s;
                  if (e > t.slides.length && !n) break;
                  i.push(o(e));
                }
            else i.push(o(t.activeIndex));
            for (s = 0; s < i.length; s += 1)
              if (void 0 !== i[s]) {
                const e = i[s].offsetHeight;
                r = e > r ? e : r;
              }
            (r || 0 === r) && t.$wrapperEl.css("height", `${r}px`);
          },
          updateSlidesOffset: function () {
            const e = this,
              t = e.slides;
            for (let i = 0; i < t.length; i += 1)
              t[i].swiperSlideOffset = e.isHorizontal()
                ? t[i].offsetLeft
                : t[i].offsetTop;
          },
          updateSlidesProgress: function (e = (this && this.translate) || 0) {
            const t = this,
              i = t.params,
              { slides: n, rtlTranslate: s, snapGrid: r } = t;
            if (0 === n.length) return;
            void 0 === n[0].swiperSlideOffset && t.updateSlidesOffset();
            let o = -e;
            (s && (o = e),
              n.removeClass(i.slideVisibleClass),
              (t.visibleSlidesIndexes = []),
              (t.visibleSlides = []));
            for (let e = 0; e < n.length; e += 1) {
              const a = n[e];
              let l = a.swiperSlideOffset;
              i.cssMode && i.centeredSlides && (l -= n[0].swiperSlideOffset);
              const c =
                  (o + (i.centeredSlides ? t.minTranslate() : 0) - l) /
                  (a.swiperSlideSize + i.spaceBetween),
                u =
                  (o - r[0] + (i.centeredSlides ? t.minTranslate() : 0) - l) /
                  (a.swiperSlideSize + i.spaceBetween),
                d = -(o - l),
                h = d + t.slidesSizesGrid[e];
              (((d >= 0 && d < t.size - 1) ||
                (h > 1 && h <= t.size) ||
                (d <= 0 && h >= t.size)) &&
                (t.visibleSlides.push(a),
                t.visibleSlidesIndexes.push(e),
                n.eq(e).addClass(i.slideVisibleClass)),
                (a.progress = s ? -c : c),
                (a.originalProgress = s ? -u : u));
            }
            t.visibleSlides = $l(t.visibleSlides);
          },
          updateProgress: function (e) {
            const t = this;
            if (void 0 === e) {
              const i = t.rtlTranslate ? -1 : 1;
              e = (t && t.translate && t.translate * i) || 0;
            }
            const i = t.params,
              n = t.maxTranslate() - t.minTranslate();
            let { progress: s, isBeginning: r, isEnd: o } = t;
            const a = r,
              l = o;
            (0 === n
              ? ((s = 0), (r = !0), (o = !0))
              : ((s = (e - t.minTranslate()) / n), (r = s <= 0), (o = s >= 1)),
              Object.assign(t, { progress: s, isBeginning: r, isEnd: o }),
              (i.watchSlidesProgress || (i.centeredSlides && i.autoHeight)) &&
                t.updateSlidesProgress(e),
              r && !a && t.emit("reachBeginning toEdge"),
              o && !l && t.emit("reachEnd toEdge"),
              ((a && !r) || (l && !o)) && t.emit("fromEdge"),
              t.emit("progress", s));
          },
          updateSlidesClasses: function () {
            const e = this,
              {
                slides: t,
                params: i,
                $wrapperEl: n,
                activeIndex: s,
                realIndex: r,
              } = e,
              o = e.virtual && i.virtual.enabled;
            let a;
            (t.removeClass(
              `${i.slideActiveClass} ${i.slideNextClass} ${i.slidePrevClass} ${i.slideDuplicateActiveClass} ${i.slideDuplicateNextClass} ${i.slideDuplicatePrevClass}`,
            ),
              (a = o
                ? e.$wrapperEl.find(
                    `.${i.slideClass}[data-swiper-slide-index="${s}"]`,
                  )
                : t.eq(s)),
              a.addClass(i.slideActiveClass),
              i.loop &&
                (a.hasClass(i.slideDuplicateClass)
                  ? n
                      .children(
                        `.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${r}"]`,
                      )
                      .addClass(i.slideDuplicateActiveClass)
                  : n
                      .children(
                        `.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${r}"]`,
                      )
                      .addClass(i.slideDuplicateActiveClass)));
            let l = a
              .nextAll(`.${i.slideClass}`)
              .eq(0)
              .addClass(i.slideNextClass);
            i.loop &&
              0 === l.length &&
              ((l = t.eq(0)), l.addClass(i.slideNextClass));
            let c = a
              .prevAll(`.${i.slideClass}`)
              .eq(0)
              .addClass(i.slidePrevClass);
            (i.loop &&
              0 === c.length &&
              ((c = t.eq(-1)), c.addClass(i.slidePrevClass)),
              i.loop &&
                (l.hasClass(i.slideDuplicateClass)
                  ? n
                      .children(
                        `.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${l.attr("data-swiper-slide-index")}"]`,
                      )
                      .addClass(i.slideDuplicateNextClass)
                  : n
                      .children(
                        `.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${l.attr("data-swiper-slide-index")}"]`,
                      )
                      .addClass(i.slideDuplicateNextClass),
                c.hasClass(i.slideDuplicateClass)
                  ? n
                      .children(
                        `.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${c.attr("data-swiper-slide-index")}"]`,
                      )
                      .addClass(i.slideDuplicatePrevClass)
                  : n
                      .children(
                        `.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${c.attr("data-swiper-slide-index")}"]`,
                      )
                      .addClass(i.slideDuplicatePrevClass)),
              e.emitSlidesClasses());
          },
          updateActiveIndex: function (e) {
            const t = this,
              i = t.rtlTranslate ? t.translate : -t.translate,
              {
                slidesGrid: n,
                snapGrid: s,
                params: r,
                activeIndex: o,
                realIndex: a,
                snapIndex: l,
              } = t;
            let c,
              u = e;
            if (void 0 === u) {
              for (let e = 0; e < n.length; e += 1)
                void 0 !== n[e + 1]
                  ? i >= n[e] && i < n[e + 1] - (n[e + 1] - n[e]) / 2
                    ? (u = e)
                    : i >= n[e] && i < n[e + 1] && (u = e + 1)
                  : i >= n[e] && (u = e);
              r.normalizeSlideIndex && (u < 0 || void 0 === u) && (u = 0);
            }
            if (s.indexOf(i) >= 0) c = s.indexOf(i);
            else {
              const e = Math.min(r.slidesPerGroupSkip, u);
              c = e + Math.floor((u - e) / r.slidesPerGroup);
            }
            if ((c >= s.length && (c = s.length - 1), u === o))
              return void (
                c !== l && ((t.snapIndex = c), t.emit("snapIndexChange"))
              );
            const d = parseInt(
              t.slides.eq(u).attr("data-swiper-slide-index") || u,
              10,
            );
            (Object.assign(t, {
              snapIndex: c,
              realIndex: d,
              previousIndex: o,
              activeIndex: u,
            }),
              t.emit("activeIndexChange"),
              t.emit("snapIndexChange"),
              a !== d && t.emit("realIndexChange"),
              (t.initialized || t.params.runCallbacksOnInit) &&
                t.emit("slideChange"));
          },
          updateClickedSlide: function (e) {
            const t = this,
              i = t.params,
              n = $l(e).closest(`.${i.slideClass}`)[0];
            let s,
              r = !1;
            if (n)
              for (let e = 0; e < t.slides.length; e += 1)
                if (t.slides[e] === n) {
                  ((r = !0), (s = e));
                  break;
                }
            if (!n || !r)
              return (
                (t.clickedSlide = void 0),
                void (t.clickedIndex = void 0)
              );
            ((t.clickedSlide = n),
              t.virtual && t.params.virtual.enabled
                ? (t.clickedIndex = parseInt(
                    $l(n).attr("data-swiper-slide-index"),
                    10,
                  ))
                : (t.clickedIndex = s),
              i.slideToClickedSlide &&
                void 0 !== t.clickedIndex &&
                t.clickedIndex !== t.activeIndex &&
                t.slideToClickedSlide());
          },
        },
        Ql = {
          getTranslate: function (e = this.isHorizontal() ? "x" : "y") {
            const {
              params: t,
              rtlTranslate: i,
              translate: n,
              $wrapperEl: s,
            } = this;
            if (t.virtualTranslate) return i ? -n : n;
            if (t.cssMode) return n;
            let r = (function (e, t = "x") {
              const i = Ll();
              let n, s, r;
              const o = (function (e) {
                const t = Ll();
                let i;
                return (
                  t.getComputedStyle && (i = t.getComputedStyle(e, null)),
                  !i && e.currentStyle && (i = e.currentStyle),
                  i || (i = e.style),
                  i
                );
              })(e);
              return (
                i.WebKitCSSMatrix
                  ? ((s = o.transform || o.webkitTransform),
                    s.split(",").length > 6 &&
                      (s = s
                        .split(", ")
                        .map((e) => e.replace(",", "."))
                        .join(", ")),
                    (r = new i.WebKitCSSMatrix("none" === s ? "" : s)))
                  : ((r =
                      o.MozTransform ||
                      o.OTransform ||
                      o.MsTransform ||
                      o.msTransform ||
                      o.transform ||
                      o
                        .getPropertyValue("transform")
                        .replace("translate(", "matrix(1, 0, 0, 1,")),
                    (n = r.toString().split(","))),
                "x" === t &&
                  (s = i.WebKitCSSMatrix
                    ? r.m41
                    : 16 === n.length
                      ? parseFloat(n[12])
                      : parseFloat(n[4])),
                "y" === t &&
                  (s = i.WebKitCSSMatrix
                    ? r.m42
                    : 16 === n.length
                      ? parseFloat(n[13])
                      : parseFloat(n[5])),
                s || 0
              );
            })(s[0], e);
            return (i && (r = -r), r || 0);
          },
          setTranslate: function (e, t) {
            const i = this,
              {
                rtlTranslate: n,
                params: s,
                $wrapperEl: r,
                wrapperEl: o,
                progress: a,
              } = i;
            let l,
              c = 0,
              u = 0;
            (i.isHorizontal() ? (c = n ? -e : e) : (u = e),
              s.roundLengths && ((c = Math.floor(c)), (u = Math.floor(u))),
              s.cssMode
                ? (o[i.isHorizontal() ? "scrollLeft" : "scrollTop"] =
                    i.isHorizontal() ? -c : -u)
                : s.virtualTranslate ||
                  r.transform(`translate3d(${c}px, ${u}px, 0px)`),
              (i.previousTranslate = i.translate),
              (i.translate = i.isHorizontal() ? c : u));
            const d = i.maxTranslate() - i.minTranslate();
            ((l = 0 === d ? 0 : (e - i.minTranslate()) / d),
              l !== a && i.updateProgress(e),
              i.emit("setTranslate", i.translate, t));
          },
          minTranslate: function () {
            return -this.snapGrid[0];
          },
          maxTranslate: function () {
            return -this.snapGrid[this.snapGrid.length - 1];
          },
          translateTo: function (
            e = 0,
            t = this.params.speed,
            i = !0,
            n = !0,
            s,
          ) {
            const r = this,
              { params: o, wrapperEl: a } = r;
            if (r.animating && o.preventInteractionOnTransition) return !1;
            const l = r.minTranslate(),
              c = r.maxTranslate();
            let u;
            if (
              ((u = n && e > l ? l : n && e < c ? c : e),
              r.updateProgress(u),
              o.cssMode)
            ) {
              const e = r.isHorizontal();
              if (0 === t) a[e ? "scrollLeft" : "scrollTop"] = -u;
              else {
                if (!r.support.smoothScroll)
                  return (
                    Yl({
                      swiper: r,
                      targetPosition: -u,
                      side: e ? "left" : "top",
                    }),
                    !0
                  );
                a.scrollTo({ [e ? "left" : "top"]: -u, behavior: "smooth" });
              }
              return !0;
            }
            return (
              0 === t
                ? (r.setTransition(0),
                  r.setTranslate(u),
                  i &&
                    (r.emit("beforeTransitionStart", t, s),
                    r.emit("transitionEnd")))
                : (r.setTransition(t),
                  r.setTranslate(u),
                  i &&
                    (r.emit("beforeTransitionStart", t, s),
                    r.emit("transitionStart")),
                  r.animating ||
                    ((r.animating = !0),
                    r.onTranslateToWrapperTransitionEnd ||
                      (r.onTranslateToWrapperTransitionEnd = function (e) {
                        r &&
                          !r.destroyed &&
                          e.target === this &&
                          (r.$wrapperEl[0].removeEventListener(
                            "transitionend",
                            r.onTranslateToWrapperTransitionEnd,
                          ),
                          r.$wrapperEl[0].removeEventListener(
                            "webkitTransitionEnd",
                            r.onTranslateToWrapperTransitionEnd,
                          ),
                          (r.onTranslateToWrapperTransitionEnd = null),
                          delete r.onTranslateToWrapperTransitionEnd,
                          i && r.emit("transitionEnd"));
                      }),
                    r.$wrapperEl[0].addEventListener(
                      "transitionend",
                      r.onTranslateToWrapperTransitionEnd,
                    ),
                    r.$wrapperEl[0].addEventListener(
                      "webkitTransitionEnd",
                      r.onTranslateToWrapperTransitionEnd,
                    ))),
              !0
            );
          },
        };
      function ec({ swiper: e, runCallbacks: t, direction: i, step: n }) {
        const { activeIndex: s, previousIndex: r } = e;
        let o = i;
        if (
          (o || (o = s > r ? "next" : s < r ? "prev" : "reset"),
          e.emit(`transition${n}`),
          t && s !== r)
        ) {
          if ("reset" === o) return void e.emit(`slideResetTransition${n}`);
          (e.emit(`slideChangeTransition${n}`),
            "next" === o
              ? e.emit(`slideNextTransition${n}`)
              : e.emit(`slidePrevTransition${n}`));
        }
      }
      var tc = {
          slideTo: function (e = 0, t = this.params.speed, i = !0, n, s) {
            if ("number" != typeof e && "string" != typeof e)
              throw new Error(
                `The 'index' argument cannot have type other than 'number' or 'string'. [${typeof e}] given.`,
              );
            if ("string" == typeof e) {
              const t = parseInt(e, 10);
              if (!isFinite(t))
                throw new Error(
                  `The passed-in 'index' (string) couldn't be converted to 'number'. [${e}] given.`,
                );
              e = t;
            }
            const r = this;
            let o = e;
            o < 0 && (o = 0);
            const {
              params: a,
              snapGrid: l,
              slidesGrid: c,
              previousIndex: u,
              activeIndex: d,
              rtlTranslate: h,
              wrapperEl: p,
              enabled: f,
            } = r;
            if (
              (r.animating && a.preventInteractionOnTransition) ||
              (!f && !n && !s)
            )
              return !1;
            const m = Math.min(r.params.slidesPerGroupSkip, o);
            let g = m + Math.floor((o - m) / r.params.slidesPerGroup);
            g >= l.length && (g = l.length - 1);
            const v = -l[g];
            if (a.normalizeSlideIndex)
              for (let e = 0; e < c.length; e += 1) {
                const t = -Math.floor(100 * v),
                  i = Math.floor(100 * c[e]),
                  n = Math.floor(100 * c[e + 1]);
                void 0 !== c[e + 1]
                  ? t >= i && t < n - (n - i) / 2
                    ? (o = e)
                    : t >= i && t < n && (o = e + 1)
                  : t >= i && (o = e);
              }
            if (r.initialized && o !== d) {
              if (!r.allowSlideNext && v < r.translate && v < r.minTranslate())
                return !1;
              if (
                !r.allowSlidePrev &&
                v > r.translate &&
                v > r.maxTranslate() &&
                (d || 0) !== o
              )
                return !1;
            }
            let b;
            if (
              (o !== (u || 0) && i && r.emit("beforeSlideChangeStart"),
              r.updateProgress(v),
              (b = o > d ? "next" : o < d ? "prev" : "reset"),
              (h && -v === r.translate) || (!h && v === r.translate))
            )
              return (
                r.updateActiveIndex(o),
                a.autoHeight && r.updateAutoHeight(),
                r.updateSlidesClasses(),
                "slide" !== a.effect && r.setTranslate(v),
                "reset" !== b &&
                  (r.transitionStart(i, b), r.transitionEnd(i, b)),
                !1
              );
            if (a.cssMode) {
              const e = r.isHorizontal(),
                i = h ? v : -v;
              if (0 === t) {
                const t = r.virtual && r.params.virtual.enabled;
                (t &&
                  ((r.wrapperEl.style.scrollSnapType = "none"),
                  (r._immediateVirtual = !0)),
                  (p[e ? "scrollLeft" : "scrollTop"] = i),
                  t &&
                    requestAnimationFrame(() => {
                      ((r.wrapperEl.style.scrollSnapType = ""),
                        (r._swiperImmediateVirtual = !1));
                    }));
              } else {
                if (!r.support.smoothScroll)
                  return (
                    Yl({
                      swiper: r,
                      targetPosition: i,
                      side: e ? "left" : "top",
                    }),
                    !0
                  );
                p.scrollTo({ [e ? "left" : "top"]: i, behavior: "smooth" });
              }
              return !0;
            }
            return (
              r.setTransition(t),
              r.setTranslate(v),
              r.updateActiveIndex(o),
              r.updateSlidesClasses(),
              r.emit("beforeTransitionStart", t, n),
              r.transitionStart(i, b),
              0 === t
                ? r.transitionEnd(i, b)
                : r.animating ||
                  ((r.animating = !0),
                  r.onSlideToWrapperTransitionEnd ||
                    (r.onSlideToWrapperTransitionEnd = function (e) {
                      r &&
                        !r.destroyed &&
                        e.target === this &&
                        (r.$wrapperEl[0].removeEventListener(
                          "transitionend",
                          r.onSlideToWrapperTransitionEnd,
                        ),
                        r.$wrapperEl[0].removeEventListener(
                          "webkitTransitionEnd",
                          r.onSlideToWrapperTransitionEnd,
                        ),
                        (r.onSlideToWrapperTransitionEnd = null),
                        delete r.onSlideToWrapperTransitionEnd,
                        r.transitionEnd(i, b));
                    }),
                  r.$wrapperEl[0].addEventListener(
                    "transitionend",
                    r.onSlideToWrapperTransitionEnd,
                  ),
                  r.$wrapperEl[0].addEventListener(
                    "webkitTransitionEnd",
                    r.onSlideToWrapperTransitionEnd,
                  )),
              !0
            );
          },
          slideToLoop: function (e = 0, t = this.params.speed, i = !0, n) {
            if ("string" == typeof e) {
              const t = parseInt(e, 10);
              if (!isFinite(t))
                throw new Error(
                  `The passed-in 'index' (string) couldn't be converted to 'number'. [${e}] given.`,
                );
              e = t;
            }
            const s = this;
            let r = e;
            return (
              s.params.loop && (r += s.loopedSlides),
              s.slideTo(r, t, i, n)
            );
          },
          slideNext: function (e = this.params.speed, t = !0, i) {
            const n = this,
              { animating: s, enabled: r, params: o } = n;
            if (!r) return n;
            let a = o.slidesPerGroup;
            "auto" === o.slidesPerView &&
              1 === o.slidesPerGroup &&
              o.slidesPerGroupAuto &&
              (a = Math.max(n.slidesPerViewDynamic("current", !0), 1));
            const l = n.activeIndex < o.slidesPerGroupSkip ? 1 : a;
            if (o.loop) {
              if (s && o.loopPreventsSlide) return !1;
              (n.loopFix(), (n._clientLeft = n.$wrapperEl[0].clientLeft));
            }
            return o.rewind && n.isEnd
              ? n.slideTo(0, e, t, i)
              : n.slideTo(n.activeIndex + l, e, t, i);
          },
          slidePrev: function (e = this.params.speed, t = !0, i) {
            const n = this,
              {
                params: s,
                animating: r,
                snapGrid: o,
                slidesGrid: a,
                rtlTranslate: l,
                enabled: c,
              } = n;
            if (!c) return n;
            if (s.loop) {
              if (r && s.loopPreventsSlide) return !1;
              (n.loopFix(), (n._clientLeft = n.$wrapperEl[0].clientLeft));
            }
            function u(e) {
              return e < 0 ? -Math.floor(Math.abs(e)) : Math.floor(e);
            }
            const d = u(l ? n.translate : -n.translate),
              h = o.map((e) => u(e));
            let p = o[h.indexOf(d) - 1];
            if (void 0 === p && s.cssMode) {
              let e;
              (o.forEach((t, i) => {
                d >= t && (e = i);
              }),
                void 0 !== e && (p = o[e > 0 ? e - 1 : e]));
            }
            let f = 0;
            if (
              (void 0 !== p &&
                ((f = a.indexOf(p)),
                f < 0 && (f = n.activeIndex - 1),
                "auto" === s.slidesPerView &&
                  1 === s.slidesPerGroup &&
                  s.slidesPerGroupAuto &&
                  ((f = f - n.slidesPerViewDynamic("previous", !0) + 1),
                  (f = Math.max(f, 0)))),
              s.rewind && n.isBeginning)
            ) {
              const s =
                n.params.virtual && n.params.virtual.enabled && n.virtual
                  ? n.virtual.slides.length - 1
                  : n.slides.length - 1;
              return n.slideTo(s, e, t, i);
            }
            return n.slideTo(f, e, t, i);
          },
          slideReset: function (e = this.params.speed, t = !0, i) {
            return this.slideTo(this.activeIndex, e, t, i);
          },
          slideToClosest: function (e = this.params.speed, t = !0, i, n = 0.5) {
            const s = this;
            let r = s.activeIndex;
            const o = Math.min(s.params.slidesPerGroupSkip, r),
              a = o + Math.floor((r - o) / s.params.slidesPerGroup),
              l = s.rtlTranslate ? s.translate : -s.translate;
            if (l >= s.snapGrid[a]) {
              const e = s.snapGrid[a];
              l - e > (s.snapGrid[a + 1] - e) * n &&
                (r += s.params.slidesPerGroup);
            } else {
              const e = s.snapGrid[a - 1];
              l - e <= (s.snapGrid[a] - e) * n &&
                (r -= s.params.slidesPerGroup);
            }
            return (
              (r = Math.max(r, 0)),
              (r = Math.min(r, s.slidesGrid.length - 1)),
              s.slideTo(r, e, t, i)
            );
          },
          slideToClickedSlide: function () {
            const e = this,
              { params: t, $wrapperEl: i } = e,
              n =
                "auto" === t.slidesPerView
                  ? e.slidesPerViewDynamic()
                  : t.slidesPerView;
            let s,
              r = e.clickedIndex;
            if (t.loop) {
              if (e.animating) return;
              ((s = parseInt(
                $l(e.clickedSlide).attr("data-swiper-slide-index"),
                10,
              )),
                t.centeredSlides
                  ? r < e.loopedSlides - n / 2 ||
                    r > e.slides.length - e.loopedSlides + n / 2
                    ? (e.loopFix(),
                      (r = i
                        .children(
                          `.${t.slideClass}[data-swiper-slide-index="${s}"]:not(.${t.slideDuplicateClass})`,
                        )
                        .eq(0)
                        .index()),
                      Nl(() => {
                        e.slideTo(r);
                      }))
                    : e.slideTo(r)
                  : r > e.slides.length - n
                    ? (e.loopFix(),
                      (r = i
                        .children(
                          `.${t.slideClass}[data-swiper-slide-index="${s}"]:not(.${t.slideDuplicateClass})`,
                        )
                        .eq(0)
                        .index()),
                      Nl(() => {
                        e.slideTo(r);
                      }))
                    : e.slideTo(r));
            } else e.slideTo(r);
          },
        },
        ic = {
          loopCreate: function () {
            const e = this,
              t = kl(),
              { params: i, $wrapperEl: n } = e,
              s = n.children().length > 0 ? $l(n.children()[0].parentNode) : n;
            s.children(`.${i.slideClass}.${i.slideDuplicateClass}`).remove();
            let r = s.children(`.${i.slideClass}`);
            if (i.loopFillGroupWithBlank) {
              const e = i.slidesPerGroup - (r.length % i.slidesPerGroup);
              if (e !== i.slidesPerGroup) {
                for (let n = 0; n < e; n += 1) {
                  const e = $l(t.createElement("div")).addClass(
                    `${i.slideClass} ${i.slideBlankClass}`,
                  );
                  s.append(e);
                }
                r = s.children(`.${i.slideClass}`);
              }
            }
            ("auto" !== i.slidesPerView ||
              i.loopedSlides ||
              (i.loopedSlides = r.length),
              (e.loopedSlides = Math.ceil(
                parseFloat(i.loopedSlides || i.slidesPerView, 10),
              )),
              (e.loopedSlides += i.loopAdditionalSlides),
              e.loopedSlides > r.length &&
                e.params.loopedSlidesLimit &&
                (e.loopedSlides = r.length));
            const o = [],
              a = [];
            r.each((e, t) => {
              $l(e).attr("data-swiper-slide-index", t);
            });
            for (let t = 0; t < e.loopedSlides; t += 1) {
              const e = t - Math.floor(t / r.length) * r.length;
              (a.push(r.eq(e)[0]), o.unshift(r.eq(r.length - e - 1)[0]));
            }
            for (let e = 0; e < a.length; e += 1)
              s.append($l(a[e].cloneNode(!0)).addClass(i.slideDuplicateClass));
            for (let e = o.length - 1; e >= 0; e -= 1)
              s.prepend($l(o[e].cloneNode(!0)).addClass(i.slideDuplicateClass));
          },
          loopFix: function () {
            const e = this;
            e.emit("beforeLoopFix");
            const {
              activeIndex: t,
              slides: i,
              loopedSlides: n,
              allowSlidePrev: s,
              allowSlideNext: r,
              snapGrid: o,
              rtlTranslate: a,
            } = e;
            let l;
            ((e.allowSlidePrev = !0), (e.allowSlideNext = !0));
            const c = -o[t] - e.getTranslate();
            (t < n
              ? ((l = i.length - 3 * n + t),
                (l += n),
                e.slideTo(l, 0, !1, !0) &&
                  0 !== c &&
                  e.setTranslate((a ? -e.translate : e.translate) - c))
              : t >= i.length - n &&
                ((l = -i.length + t + n),
                (l += n),
                e.slideTo(l, 0, !1, !0) &&
                  0 !== c &&
                  e.setTranslate((a ? -e.translate : e.translate) - c)),
              (e.allowSlidePrev = s),
              (e.allowSlideNext = r),
              e.emit("loopFix"));
          },
          loopDestroy: function () {
            const { $wrapperEl: e, params: t, slides: i } = this;
            (e
              .children(
                `.${t.slideClass}.${t.slideDuplicateClass},.${t.slideClass}.${t.slideBlankClass}`,
              )
              .remove(),
              i.removeAttr("data-swiper-slide-index"));
          },
        };
      function nc(e) {
        const t = this,
          i = kl(),
          n = Ll(),
          s = t.touchEventsData,
          { params: r, touches: o, enabled: a } = t;
        if (!a) return;
        if (t.animating && r.preventInteractionOnTransition) return;
        !t.animating && r.cssMode && r.loop && t.loopFix();
        let l = e;
        l.originalEvent && (l = l.originalEvent);
        let c = $l(l.target);
        if ("wrapper" === r.touchEventsTarget && !c.closest(t.wrapperEl).length)
          return;
        if (
          ((s.isTouchEvent = "touchstart" === l.type),
          !s.isTouchEvent && "which" in l && 3 === l.which)
        )
          return;
        if (!s.isTouchEvent && "button" in l && l.button > 0) return;
        if (s.isTouched && s.isMoved) return;
        const u = !!r.noSwipingClass && "" !== r.noSwipingClass,
          d = e.composedPath ? e.composedPath() : e.path;
        u && l.target && l.target.shadowRoot && d && (c = $l(d[0]));
        const h = r.noSwipingSelector
            ? r.noSwipingSelector
            : `.${r.noSwipingClass}`,
          p = !(!l.target || !l.target.shadowRoot);
        if (
          r.noSwiping &&
          (p
            ? (function (e, t = this) {
                return (function t(i) {
                  if (!i || i === kl() || i === Ll()) return null;
                  i.assignedSlot && (i = i.assignedSlot);
                  const n = i.closest(e);
                  return n || i.getRootNode
                    ? n || t(i.getRootNode().host)
                    : null;
                })(t);
              })(h, c[0])
            : c.closest(h)[0])
        )
          return void (t.allowClick = !0);
        if (r.swipeHandler && !c.closest(r.swipeHandler)[0]) return;
        ((o.currentX =
          "touchstart" === l.type ? l.targetTouches[0].pageX : l.pageX),
          (o.currentY =
            "touchstart" === l.type ? l.targetTouches[0].pageY : l.pageY));
        const f = o.currentX,
          m = o.currentY,
          g = r.edgeSwipeDetection || r.iOSEdgeSwipeDetection,
          v = r.edgeSwipeThreshold || r.iOSEdgeSwipeThreshold;
        if (g && (f <= v || f >= n.innerWidth - v)) {
          if ("prevent" !== g) return;
          e.preventDefault();
        }
        if (
          (Object.assign(s, {
            isTouched: !0,
            isMoved: !1,
            allowTouchCallbacks: !0,
            isScrolling: void 0,
            startMoving: void 0,
          }),
          (o.startX = f),
          (o.startY = m),
          (s.touchStartTime = Hl()),
          (t.allowClick = !0),
          t.updateSize(),
          (t.swipeDirection = void 0),
          r.threshold > 0 && (s.allowThresholdMove = !1),
          "touchstart" !== l.type)
        ) {
          let e = !0;
          (c.is(s.focusableElements) &&
            ((e = !1), "SELECT" === c[0].nodeName && (s.isTouched = !1)),
            i.activeElement &&
              $l(i.activeElement).is(s.focusableElements) &&
              i.activeElement !== c[0] &&
              i.activeElement.blur());
          const n = e && t.allowTouchMove && r.touchStartPreventDefault;
          (!r.touchStartForcePreventDefault && !n) ||
            c[0].isContentEditable ||
            l.preventDefault();
        }
        (t.params.freeMode &&
          t.params.freeMode.enabled &&
          t.freeMode &&
          t.animating &&
          !r.cssMode &&
          t.freeMode.onTouchStart(),
          t.emit("touchStart", l));
      }
      function sc(e) {
        const t = kl(),
          i = this,
          n = i.touchEventsData,
          { params: s, touches: r, rtlTranslate: o, enabled: a } = i;
        if (!a) return;
        let l = e;
        if ((l.originalEvent && (l = l.originalEvent), !n.isTouched))
          return void (
            n.startMoving &&
            n.isScrolling &&
            i.emit("touchMoveOpposite", l)
          );
        if (n.isTouchEvent && "touchmove" !== l.type) return;
        const c =
            "touchmove" === l.type &&
            l.targetTouches &&
            (l.targetTouches[0] || l.changedTouches[0]),
          u = "touchmove" === l.type ? c.pageX : l.pageX,
          d = "touchmove" === l.type ? c.pageY : l.pageY;
        if (l.preventedByNestedSwiper)
          return ((r.startX = u), void (r.startY = d));
        if (!i.allowTouchMove)
          return (
            $l(l.target).is(n.focusableElements) || (i.allowClick = !1),
            void (
              n.isTouched &&
              (Object.assign(r, {
                startX: u,
                startY: d,
                currentX: u,
                currentY: d,
              }),
              (n.touchStartTime = Hl()))
            )
          );
        if (n.isTouchEvent && s.touchReleaseOnEdges && !s.loop)
          if (i.isVertical()) {
            if (
              (d < r.startY && i.translate <= i.maxTranslate()) ||
              (d > r.startY && i.translate >= i.minTranslate())
            )
              return ((n.isTouched = !1), void (n.isMoved = !1));
          } else if (
            (u < r.startX && i.translate <= i.maxTranslate()) ||
            (u > r.startX && i.translate >= i.minTranslate())
          )
            return;
        if (
          n.isTouchEvent &&
          t.activeElement &&
          l.target === t.activeElement &&
          $l(l.target).is(n.focusableElements)
        )
          return ((n.isMoved = !0), void (i.allowClick = !1));
        if (
          (n.allowTouchCallbacks && i.emit("touchMove", l),
          l.targetTouches && l.targetTouches.length > 1)
        )
          return;
        ((r.currentX = u), (r.currentY = d));
        const h = r.currentX - r.startX,
          p = r.currentY - r.startY;
        if (
          i.params.threshold &&
          Math.sqrt(h ** 2 + p ** 2) < i.params.threshold
        )
          return;
        if (void 0 === n.isScrolling) {
          let e;
          (i.isHorizontal() && r.currentY === r.startY) ||
          (i.isVertical() && r.currentX === r.startX)
            ? (n.isScrolling = !1)
            : h * h + p * p >= 25 &&
              ((e = (180 * Math.atan2(Math.abs(p), Math.abs(h))) / Math.PI),
              (n.isScrolling = i.isHorizontal()
                ? e > s.touchAngle
                : 90 - e > s.touchAngle));
        }
        if (
          (n.isScrolling && i.emit("touchMoveOpposite", l),
          void 0 === n.startMoving &&
            ((r.currentX === r.startX && r.currentY === r.startY) ||
              (n.startMoving = !0)),
          n.isScrolling)
        )
          return void (n.isTouched = !1);
        if (!n.startMoving) return;
        ((i.allowClick = !1),
          !s.cssMode && l.cancelable && l.preventDefault(),
          s.touchMoveStopPropagation && !s.nested && l.stopPropagation(),
          n.isMoved ||
            (s.loop && !s.cssMode && i.loopFix(),
            (n.startTranslate = i.getTranslate()),
            i.setTransition(0),
            i.animating &&
              i.$wrapperEl.trigger("webkitTransitionEnd transitionend"),
            (n.allowMomentumBounce = !1),
            !s.grabCursor ||
              (!0 !== i.allowSlideNext && !0 !== i.allowSlidePrev) ||
              i.setGrabCursor(!0),
            i.emit("sliderFirstMove", l)),
          i.emit("sliderMove", l),
          (n.isMoved = !0));
        let f = i.isHorizontal() ? h : p;
        ((r.diff = f),
          (f *= s.touchRatio),
          o && (f = -f),
          (i.swipeDirection = f > 0 ? "prev" : "next"),
          (n.currentTranslate = f + n.startTranslate));
        let m = !0,
          g = s.resistanceRatio;
        if (
          (s.touchReleaseOnEdges && (g = 0),
          f > 0 && n.currentTranslate > i.minTranslate()
            ? ((m = !1),
              s.resistance &&
                (n.currentTranslate =
                  i.minTranslate() -
                  1 +
                  (-i.minTranslate() + n.startTranslate + f) ** g))
            : f < 0 &&
              n.currentTranslate < i.maxTranslate() &&
              ((m = !1),
              s.resistance &&
                (n.currentTranslate =
                  i.maxTranslate() +
                  1 -
                  (i.maxTranslate() - n.startTranslate - f) ** g)),
          m && (l.preventedByNestedSwiper = !0),
          !i.allowSlideNext &&
            "next" === i.swipeDirection &&
            n.currentTranslate < n.startTranslate &&
            (n.currentTranslate = n.startTranslate),
          !i.allowSlidePrev &&
            "prev" === i.swipeDirection &&
            n.currentTranslate > n.startTranslate &&
            (n.currentTranslate = n.startTranslate),
          i.allowSlidePrev ||
            i.allowSlideNext ||
            (n.currentTranslate = n.startTranslate),
          s.threshold > 0)
        ) {
          if (!(Math.abs(f) > s.threshold || n.allowThresholdMove))
            return void (n.currentTranslate = n.startTranslate);
          if (!n.allowThresholdMove)
            return (
              (n.allowThresholdMove = !0),
              (r.startX = r.currentX),
              (r.startY = r.currentY),
              (n.currentTranslate = n.startTranslate),
              void (r.diff = i.isHorizontal()
                ? r.currentX - r.startX
                : r.currentY - r.startY)
            );
        }
        s.followFinger &&
          !s.cssMode &&
          (((s.freeMode && s.freeMode.enabled && i.freeMode) ||
            s.watchSlidesProgress) &&
            (i.updateActiveIndex(), i.updateSlidesClasses()),
          i.params.freeMode &&
            s.freeMode.enabled &&
            i.freeMode &&
            i.freeMode.onTouchMove(),
          i.updateProgress(n.currentTranslate),
          i.setTranslate(n.currentTranslate));
      }
      function rc(e) {
        const t = this,
          i = t.touchEventsData,
          {
            params: n,
            touches: s,
            rtlTranslate: r,
            slidesGrid: o,
            enabled: a,
          } = t;
        if (!a) return;
        let l = e;
        if (
          (l.originalEvent && (l = l.originalEvent),
          i.allowTouchCallbacks && t.emit("touchEnd", l),
          (i.allowTouchCallbacks = !1),
          !i.isTouched)
        )
          return (
            i.isMoved && n.grabCursor && t.setGrabCursor(!1),
            (i.isMoved = !1),
            void (i.startMoving = !1)
          );
        n.grabCursor &&
          i.isMoved &&
          i.isTouched &&
          (!0 === t.allowSlideNext || !0 === t.allowSlidePrev) &&
          t.setGrabCursor(!1);
        const c = Hl(),
          u = c - i.touchStartTime;
        if (t.allowClick) {
          const e = l.path || (l.composedPath && l.composedPath());
          (t.updateClickedSlide((e && e[0]) || l.target),
            t.emit("tap click", l),
            u < 300 &&
              c - i.lastClickTime < 300 &&
              t.emit("doubleTap doubleClick", l));
        }
        if (
          ((i.lastClickTime = Hl()),
          Nl(() => {
            t.destroyed || (t.allowClick = !0);
          }),
          !i.isTouched ||
            !i.isMoved ||
            !t.swipeDirection ||
            0 === s.diff ||
            i.currentTranslate === i.startTranslate)
        )
          return (
            (i.isTouched = !1),
            (i.isMoved = !1),
            void (i.startMoving = !1)
          );
        let d;
        if (
          ((i.isTouched = !1),
          (i.isMoved = !1),
          (i.startMoving = !1),
          (d = n.followFinger
            ? r
              ? t.translate
              : -t.translate
            : -i.currentTranslate),
          n.cssMode)
        )
          return;
        if (t.params.freeMode && n.freeMode.enabled)
          return void t.freeMode.onTouchEnd({ currentPos: d });
        let h = 0,
          p = t.slidesSizesGrid[0];
        for (
          let e = 0;
          e < o.length;
          e += e < n.slidesPerGroupSkip ? 1 : n.slidesPerGroup
        ) {
          const t = e < n.slidesPerGroupSkip - 1 ? 1 : n.slidesPerGroup;
          void 0 !== o[e + t]
            ? d >= o[e] && d < o[e + t] && ((h = e), (p = o[e + t] - o[e]))
            : d >= o[e] && ((h = e), (p = o[o.length - 1] - o[o.length - 2]));
        }
        let f = null,
          m = null;
        n.rewind &&
          (t.isBeginning
            ? (m =
                t.params.virtual && t.params.virtual.enabled && t.virtual
                  ? t.virtual.slides.length - 1
                  : t.slides.length - 1)
            : t.isEnd && (f = 0));
        const g = (d - o[h]) / p,
          v = h < n.slidesPerGroupSkip - 1 ? 1 : n.slidesPerGroup;
        if (u > n.longSwipesMs) {
          if (!n.longSwipes) return void t.slideTo(t.activeIndex);
          ("next" === t.swipeDirection &&
            (g >= n.longSwipesRatio
              ? t.slideTo(n.rewind && t.isEnd ? f : h + v)
              : t.slideTo(h)),
            "prev" === t.swipeDirection &&
              (g > 1 - n.longSwipesRatio
                ? t.slideTo(h + v)
                : null !== m && g < 0 && Math.abs(g) > n.longSwipesRatio
                  ? t.slideTo(m)
                  : t.slideTo(h)));
        } else {
          if (!n.shortSwipes) return void t.slideTo(t.activeIndex);
          !t.navigation ||
          (l.target !== t.navigation.nextEl && l.target !== t.navigation.prevEl)
            ? ("next" === t.swipeDirection && t.slideTo(null !== f ? f : h + v),
              "prev" === t.swipeDirection && t.slideTo(null !== m ? m : h))
            : l.target === t.navigation.nextEl
              ? t.slideTo(h + v)
              : t.slideTo(h);
        }
      }
      function oc() {
        const e = this,
          { params: t, el: i } = e;
        if (i && 0 === i.offsetWidth) return;
        t.breakpoints && e.setBreakpoint();
        const { allowSlideNext: n, allowSlidePrev: s, snapGrid: r } = e;
        ((e.allowSlideNext = !0),
          (e.allowSlidePrev = !0),
          e.updateSize(),
          e.updateSlides(),
          e.updateSlidesClasses(),
          ("auto" === t.slidesPerView || t.slidesPerView > 1) &&
          e.isEnd &&
          !e.isBeginning &&
          !e.params.centeredSlides
            ? e.slideTo(e.slides.length - 1, 0, !1, !0)
            : e.slideTo(e.activeIndex, 0, !1, !0),
          e.autoplay &&
            e.autoplay.running &&
            e.autoplay.paused &&
            e.autoplay.run(),
          (e.allowSlidePrev = s),
          (e.allowSlideNext = n),
          e.params.watchOverflow && r !== e.snapGrid && e.checkOverflow());
      }
      function ac(e) {
        const t = this;
        t.enabled &&
          (t.allowClick ||
            (t.params.preventClicks && e.preventDefault(),
            t.params.preventClicksPropagation &&
              t.animating &&
              (e.stopPropagation(), e.stopImmediatePropagation())));
      }
      function lc() {
        const e = this,
          { wrapperEl: t, rtlTranslate: i, enabled: n } = e;
        if (!n) return;
        let s;
        ((e.previousTranslate = e.translate),
          e.isHorizontal()
            ? (e.translate = -t.scrollLeft)
            : (e.translate = -t.scrollTop),
          0 === e.translate && (e.translate = 0),
          e.updateActiveIndex(),
          e.updateSlidesClasses());
        const r = e.maxTranslate() - e.minTranslate();
        ((s = 0 === r ? 0 : (e.translate - e.minTranslate()) / r),
          s !== e.progress && e.updateProgress(i ? -e.translate : e.translate),
          e.emit("setTranslate", e.translate, !1));
      }
      let cc = !1;
      function uc() {}
      const dc = (e, t) => {
        const i = kl(),
          {
            params: n,
            touchEvents: s,
            el: r,
            wrapperEl: o,
            device: a,
            support: l,
          } = e,
          c = !!n.nested,
          u = "on" === t ? "addEventListener" : "removeEventListener",
          d = t;
        if (l.touch) {
          const t = !(
            "touchstart" !== s.start ||
            !l.passiveListener ||
            !n.passiveListeners
          ) && { passive: !0, capture: !1 };
          (r[u](s.start, e.onTouchStart, t),
            r[u](
              s.move,
              e.onTouchMove,
              l.passiveListener ? { passive: !1, capture: c } : c,
            ),
            r[u](s.end, e.onTouchEnd, t),
            s.cancel && r[u](s.cancel, e.onTouchEnd, t));
        } else
          (r[u](s.start, e.onTouchStart, !1),
            i[u](s.move, e.onTouchMove, c),
            i[u](s.end, e.onTouchEnd, !1));
        ((n.preventClicks || n.preventClicksPropagation) &&
          r[u]("click", e.onClick, !0),
          n.cssMode && o[u]("scroll", e.onScroll),
          n.updateOnWindowResize
            ? e[d](
                a.ios || a.android
                  ? "resize orientationchange observerUpdate"
                  : "resize observerUpdate",
                oc,
                !0,
              )
            : e[d]("observerUpdate", oc, !0));
      };
      var hc = {
        attachEvents: function () {
          const e = this,
            t = kl(),
            { params: i, support: n } = e;
          ((e.onTouchStart = nc.bind(e)),
            (e.onTouchMove = sc.bind(e)),
            (e.onTouchEnd = rc.bind(e)),
            i.cssMode && (e.onScroll = lc.bind(e)),
            (e.onClick = ac.bind(e)),
            n.touch && !cc && (t.addEventListener("touchstart", uc), (cc = !0)),
            dc(e, "on"));
        },
        detachEvents: function () {
          dc(this, "off");
        },
      };
      const pc = (e, t) => e.grid && t.grid && t.grid.rows > 1;
      var fc = {
          setBreakpoint: function () {
            const e = this,
              {
                activeIndex: t,
                initialized: i,
                loopedSlides: n = 0,
                params: s,
                $el: r,
              } = e,
              o = s.breakpoints;
            if (!o || (o && 0 === Object.keys(o).length)) return;
            const a = e.getBreakpoint(o, e.params.breakpointsBase, e.el);
            if (!a || e.currentBreakpoint === a) return;
            const l = (a in o ? o[a] : void 0) || e.originalParams,
              c = pc(e, s),
              u = pc(e, l),
              d = s.enabled;
            (c && !u
              ? (r.removeClass(
                  `${s.containerModifierClass}grid ${s.containerModifierClass}grid-column`,
                ),
                e.emitContainerClasses())
              : !c &&
                u &&
                (r.addClass(`${s.containerModifierClass}grid`),
                ((l.grid.fill && "column" === l.grid.fill) ||
                  (!l.grid.fill && "column" === s.grid.fill)) &&
                  r.addClass(`${s.containerModifierClass}grid-column`),
                e.emitContainerClasses()),
              ["navigation", "pagination", "scrollbar"].forEach((t) => {
                const i = s[t] && s[t].enabled,
                  n = l[t] && l[t].enabled;
                (i && !n && e[t].disable(), !i && n && e[t].enable());
              }));
            const h = l.direction && l.direction !== s.direction,
              p = s.loop && (l.slidesPerView !== s.slidesPerView || h);
            (h && i && e.changeDirection(), Wl(e.params, l));
            const f = e.params.enabled;
            (Object.assign(e, {
              allowTouchMove: e.params.allowTouchMove,
              allowSlideNext: e.params.allowSlideNext,
              allowSlidePrev: e.params.allowSlidePrev,
            }),
              d && !f ? e.disable() : !d && f && e.enable(),
              (e.currentBreakpoint = a),
              e.emit("_beforeBreakpoint", l),
              p &&
                i &&
                (e.loopDestroy(),
                e.loopCreate(),
                e.updateSlides(),
                e.slideTo(t - n + e.loopedSlides, 0, !1)),
              e.emit("breakpoint", l));
          },
          getBreakpoint: function (e, t = "window", i) {
            if (!e || ("container" === t && !i)) return;
            let n = !1;
            const s = Ll(),
              r = "window" === t ? s.innerHeight : i.clientHeight,
              o = Object.keys(e).map((e) => {
                if ("string" == typeof e && 0 === e.indexOf("@")) {
                  const t = parseFloat(e.substr(1));
                  return { value: r * t, point: e };
                }
                return { value: e, point: e };
              });
            o.sort((e, t) => parseInt(e.value, 10) - parseInt(t.value, 10));
            for (let e = 0; e < o.length; e += 1) {
              const { point: r, value: a } = o[e];
              "window" === t
                ? s.matchMedia(`(min-width: ${a}px)`).matches && (n = r)
                : a <= i.clientWidth && (n = r);
            }
            return n || "max";
          },
        },
        mc = {
          addClasses: function () {
            const e = this,
              {
                classNames: t,
                params: i,
                rtl: n,
                $el: s,
                device: r,
                support: o,
              } = e,
              a = (function (e, t) {
                const i = [];
                return (
                  e.forEach((e) => {
                    "object" == typeof e
                      ? Object.keys(e).forEach((n) => {
                          e[n] && i.push(t + n);
                        })
                      : "string" == typeof e && i.push(t + e);
                  }),
                  i
                );
              })(
                [
                  "initialized",
                  i.direction,
                  { "pointer-events": !o.touch },
                  { "free-mode": e.params.freeMode && i.freeMode.enabled },
                  { autoheight: i.autoHeight },
                  { rtl: n },
                  { grid: i.grid && i.grid.rows > 1 },
                  {
                    "grid-column":
                      i.grid && i.grid.rows > 1 && "column" === i.grid.fill,
                  },
                  { android: r.android },
                  { ios: r.ios },
                  { "css-mode": i.cssMode },
                  { centered: i.cssMode && i.centeredSlides },
                  { "watch-progress": i.watchSlidesProgress },
                ],
                i.containerModifierClass,
              );
            (t.push(...a),
              s.addClass([...t].join(" ")),
              e.emitContainerClasses());
          },
          removeClasses: function () {
            const { $el: e, classNames: t } = this;
            (e.removeClass(t.join(" ")), this.emitContainerClasses());
          },
        },
        gc = {
          loadImage: function (e, t, i, n, s, r) {
            const o = Ll();
            let a;
            function l() {
              r && r();
            }
            $l(e).parent("picture")[0] || (e.complete && s)
              ? l()
              : t
                ? ((a = new o.Image()),
                  (a.onload = l),
                  (a.onerror = l),
                  n && (a.sizes = n),
                  i && (a.srcset = i),
                  t && (a.src = t))
                : l();
          },
          preloadImages: function () {
            const e = this;
            function t() {
              null != e &&
                e &&
                !e.destroyed &&
                (void 0 !== e.imagesLoaded && (e.imagesLoaded += 1),
                e.imagesLoaded === e.imagesToLoad.length &&
                  (e.params.updateOnImagesReady && e.update(),
                  e.emit("imagesReady")));
            }
            e.imagesToLoad = e.$el.find("img");
            for (let i = 0; i < e.imagesToLoad.length; i += 1) {
              const n = e.imagesToLoad[i];
              e.loadImage(
                n,
                n.currentSrc || n.getAttribute("src"),
                n.srcset || n.getAttribute("srcset"),
                n.sizes || n.getAttribute("sizes"),
                !0,
                t,
              );
            }
          },
        },
        vc = {
          init: !0,
          direction: "horizontal",
          touchEventsTarget: "wrapper",
          initialSlide: 0,
          speed: 300,
          cssMode: !1,
          updateOnWindowResize: !0,
          resizeObserver: !0,
          nested: !1,
          createElements: !1,
          enabled: !0,
          focusableElements:
            "input, select, option, textarea, button, video, label",
          width: null,
          height: null,
          preventInteractionOnTransition: !1,
          userAgent: null,
          url: null,
          edgeSwipeDetection: !1,
          edgeSwipeThreshold: 20,
          autoHeight: !1,
          setWrapperSize: !1,
          virtualTranslate: !1,
          effect: "slide",
          breakpoints: void 0,
          breakpointsBase: "window",
          spaceBetween: 0,
          slidesPerView: 1,
          slidesPerGroup: 1,
          slidesPerGroupSkip: 0,
          slidesPerGroupAuto: !1,
          centeredSlides: !1,
          centeredSlidesBounds: !1,
          slidesOffsetBefore: 0,
          slidesOffsetAfter: 0,
          normalizeSlideIndex: !0,
          centerInsufficientSlides: !1,
          watchOverflow: !0,
          roundLengths: !1,
          touchRatio: 1,
          touchAngle: 45,
          simulateTouch: !0,
          shortSwipes: !0,
          longSwipes: !0,
          longSwipesRatio: 0.5,
          longSwipesMs: 300,
          followFinger: !0,
          allowTouchMove: !0,
          threshold: 0,
          touchMoveStopPropagation: !1,
          touchStartPreventDefault: !0,
          touchStartForcePreventDefault: !1,
          touchReleaseOnEdges: !1,
          uniqueNavElements: !0,
          resistance: !0,
          resistanceRatio: 0.85,
          watchSlidesProgress: !1,
          grabCursor: !1,
          preventClicks: !0,
          preventClicksPropagation: !0,
          slideToClickedSlide: !1,
          preloadImages: !0,
          updateOnImagesReady: !0,
          loop: !1,
          loopAdditionalSlides: 0,
          loopedSlides: null,
          loopedSlidesLimit: !0,
          loopFillGroupWithBlank: !1,
          loopPreventsSlide: !0,
          rewind: !1,
          allowSlidePrev: !0,
          allowSlideNext: !0,
          swipeHandler: null,
          noSwiping: !0,
          noSwipingClass: "swiper-no-swiping",
          noSwipingSelector: null,
          passiveListeners: !0,
          maxBackfaceHiddenSlides: 10,
          containerModifierClass: "swiper-",
          slideClass: "swiper-slide",
          slideBlankClass: "swiper-slide-invisible-blank",
          slideActiveClass: "swiper-slide-active",
          slideDuplicateActiveClass: "swiper-slide-duplicate-active",
          slideVisibleClass: "swiper-slide-visible",
          slideDuplicateClass: "swiper-slide-duplicate",
          slideNextClass: "swiper-slide-next",
          slideDuplicateNextClass: "swiper-slide-duplicate-next",
          slidePrevClass: "swiper-slide-prev",
          slideDuplicatePrevClass: "swiper-slide-duplicate-prev",
          wrapperClass: "swiper-wrapper",
          runCallbacksOnInit: !0,
          _emitClasses: !1,
        };
      function bc(e, t) {
        return function (i = {}) {
          const n = Object.keys(i)[0],
            s = i[n];
          "object" == typeof s && null !== s
            ? (["navigation", "pagination", "scrollbar"].indexOf(n) >= 0 &&
                !0 === e[n] &&
                (e[n] = { auto: !0 }),
              n in e && "enabled" in s
                ? (!0 === e[n] && (e[n] = { enabled: !0 }),
                  "object" != typeof e[n] ||
                    "enabled" in e[n] ||
                    (e[n].enabled = !0),
                  e[n] || (e[n] = { enabled: !1 }),
                  Wl(t, i))
                : Wl(t, i))
            : Wl(t, i);
        };
      }
      const yc = {
          eventsEmitter: Kl,
          update: Jl,
          translate: Ql,
          transition: {
            setTransition: function (e, t) {
              const i = this;
              (i.params.cssMode || i.$wrapperEl.transition(e),
                i.emit("setTransition", e, t));
            },
            transitionStart: function (e = !0, t) {
              const i = this,
                { params: n } = i;
              n.cssMode ||
                (n.autoHeight && i.updateAutoHeight(),
                ec({
                  swiper: i,
                  runCallbacks: e,
                  direction: t,
                  step: "Start",
                }));
            },
            transitionEnd: function (e = !0, t) {
              const i = this,
                { params: n } = i;
              ((i.animating = !1),
                n.cssMode ||
                  (i.setTransition(0),
                  ec({
                    swiper: i,
                    runCallbacks: e,
                    direction: t,
                    step: "End",
                  })));
            },
          },
          slide: tc,
          loop: ic,
          grabCursor: {
            setGrabCursor: function (e) {
              const t = this;
              if (
                t.support.touch ||
                !t.params.simulateTouch ||
                (t.params.watchOverflow && t.isLocked) ||
                t.params.cssMode
              )
                return;
              const i =
                "container" === t.params.touchEventsTarget ? t.el : t.wrapperEl;
              ((i.style.cursor = "move"),
                (i.style.cursor = e ? "grabbing" : "grab"));
            },
            unsetGrabCursor: function () {
              const e = this;
              e.support.touch ||
                (e.params.watchOverflow && e.isLocked) ||
                e.params.cssMode ||
                (e[
                  "container" === e.params.touchEventsTarget
                    ? "el"
                    : "wrapperEl"
                ].style.cursor = "");
            },
          },
          events: hc,
          breakpoints: fc,
          checkOverflow: {
            checkOverflow: function () {
              const e = this,
                { isLocked: t, params: i } = e,
                { slidesOffsetBefore: n } = i;
              if (n) {
                const t = e.slides.length - 1,
                  i = e.slidesGrid[t] + e.slidesSizesGrid[t] + 2 * n;
                e.isLocked = e.size > i;
              } else e.isLocked = 1 === e.snapGrid.length;
              (!0 === i.allowSlideNext && (e.allowSlideNext = !e.isLocked),
                !0 === i.allowSlidePrev && (e.allowSlidePrev = !e.isLocked),
                t && t !== e.isLocked && (e.isEnd = !1),
                t !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock"));
            },
          },
          classes: mc,
          images: gc,
        },
        wc = {};
      class xc {
        constructor(...e) {
          let t, i;
          if (
            (1 === e.length &&
            e[0].constructor &&
            "Object" === Object.prototype.toString.call(e[0]).slice(8, -1)
              ? (i = e[0])
              : ([t, i] = e),
            i || (i = {}),
            (i = Wl({}, i)),
            t && !i.el && (i.el = t),
            i.el && $l(i.el).length > 1)
          ) {
            const e = [];
            return (
              $l(i.el).each((t) => {
                const n = Wl({}, i, { el: t });
                e.push(new xc(n));
              }),
              e
            );
          }
          const n = this;
          ((n.__swiper__ = !0),
            (n.support = Zl()),
            (n.device = (function (e = {}) {
              return (
                Gl ||
                  (Gl = (function ({ userAgent: e } = {}) {
                    const t = Zl(),
                      i = Ll(),
                      n = i.navigator.platform,
                      s = e || i.navigator.userAgent,
                      r = { ios: !1, android: !1 },
                      o = i.screen.width,
                      a = i.screen.height,
                      l = s.match(/(Android);?[\s\/]+([\d.]+)?/);
                    let c = s.match(/(iPad).*OS\s([\d_]+)/);
                    const u = s.match(/(iPod)(.*OS\s([\d_]+))?/),
                      d = !c && s.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
                      h = "Win32" === n;
                    let p = "MacIntel" === n;
                    return (
                      !c &&
                        p &&
                        t.touch &&
                        [
                          "1024x1366",
                          "1366x1024",
                          "834x1194",
                          "1194x834",
                          "834x1112",
                          "1112x834",
                          "768x1024",
                          "1024x768",
                          "820x1180",
                          "1180x820",
                          "810x1080",
                          "1080x810",
                        ].indexOf(`${o}x${a}`) >= 0 &&
                        ((c = s.match(/(Version)\/([\d.]+)/)),
                        c || (c = [0, 1, "13_0_0"]),
                        (p = !1)),
                      l && !h && ((r.os = "android"), (r.android = !0)),
                      (c || d || u) && ((r.os = "ios"), (r.ios = !0)),
                      r
                    );
                  })(e)),
                Gl
              );
            })({ userAgent: i.userAgent })),
            (n.browser =
              (Ul ||
                (Ul = (function () {
                  const e = Ll();
                  return {
                    isSafari: (function () {
                      const t = e.navigator.userAgent.toLowerCase();
                      return (
                        t.indexOf("safari") >= 0 &&
                        t.indexOf("chrome") < 0 &&
                        t.indexOf("android") < 0
                      );
                    })(),
                    isWebView:
                      /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
                        e.navigator.userAgent,
                      ),
                  };
                })()),
              Ul)),
            (n.eventsListeners = {}),
            (n.eventsAnyListeners = []),
            (n.modules = [...n.__modules__]),
            i.modules &&
              Array.isArray(i.modules) &&
              n.modules.push(...i.modules));
          const s = {};
          n.modules.forEach((e) => {
            e({
              swiper: n,
              extendParams: bc(i, s),
              on: n.on.bind(n),
              once: n.once.bind(n),
              off: n.off.bind(n),
              emit: n.emit.bind(n),
            });
          });
          const r = Wl({}, vc, s);
          return (
            (n.params = Wl({}, r, wc, i)),
            (n.originalParams = Wl({}, n.params)),
            (n.passedParams = Wl({}, i)),
            n.params &&
              n.params.on &&
              Object.keys(n.params.on).forEach((e) => {
                n.on(e, n.params.on[e]);
              }),
            n.params && n.params.onAny && n.onAny(n.params.onAny),
            (n.$ = $l),
            Object.assign(n, {
              enabled: n.params.enabled,
              el: t,
              classNames: [],
              slides: $l(),
              slidesGrid: [],
              snapGrid: [],
              slidesSizesGrid: [],
              isHorizontal() {
                return "horizontal" === n.params.direction;
              },
              isVertical() {
                return "vertical" === n.params.direction;
              },
              activeIndex: 0,
              realIndex: 0,
              isBeginning: !0,
              isEnd: !1,
              translate: 0,
              previousTranslate: 0,
              progress: 0,
              velocity: 0,
              animating: !1,
              allowSlideNext: n.params.allowSlideNext,
              allowSlidePrev: n.params.allowSlidePrev,
              touchEvents: (function () {
                const e = [
                    "touchstart",
                    "touchmove",
                    "touchend",
                    "touchcancel",
                  ],
                  t = ["pointerdown", "pointermove", "pointerup"];
                return (
                  (n.touchEventsTouch = {
                    start: e[0],
                    move: e[1],
                    end: e[2],
                    cancel: e[3],
                  }),
                  (n.touchEventsDesktop = {
                    start: t[0],
                    move: t[1],
                    end: t[2],
                  }),
                  n.support.touch || !n.params.simulateTouch
                    ? n.touchEventsTouch
                    : n.touchEventsDesktop
                );
              })(),
              touchEventsData: {
                isTouched: void 0,
                isMoved: void 0,
                allowTouchCallbacks: void 0,
                touchStartTime: void 0,
                isScrolling: void 0,
                currentTranslate: void 0,
                startTranslate: void 0,
                allowThresholdMove: void 0,
                focusableElements: n.params.focusableElements,
                lastClickTime: Hl(),
                clickTimeout: void 0,
                velocities: [],
                allowMomentumBounce: void 0,
                isTouchEvent: void 0,
                startMoving: void 0,
              },
              allowClick: !0,
              allowTouchMove: n.params.allowTouchMove,
              touches: {
                startX: 0,
                startY: 0,
                currentX: 0,
                currentY: 0,
                diff: 0,
              },
              imagesToLoad: [],
              imagesLoaded: 0,
            }),
            n.emit("_swiper"),
            n.params.init && n.init(),
            n
          );
        }
        enable() {
          const e = this;
          e.enabled ||
            ((e.enabled = !0),
            e.params.grabCursor && e.setGrabCursor(),
            e.emit("enable"));
        }
        disable() {
          const e = this;
          e.enabled &&
            ((e.enabled = !1),
            e.params.grabCursor && e.unsetGrabCursor(),
            e.emit("disable"));
        }
        setProgress(e, t) {
          const i = this;
          e = Math.min(Math.max(e, 0), 1);
          const n = i.minTranslate(),
            s = (i.maxTranslate() - n) * e + n;
          (i.translateTo(s, void 0 === t ? 0 : t),
            i.updateActiveIndex(),
            i.updateSlidesClasses());
        }
        emitContainerClasses() {
          const e = this;
          if (!e.params._emitClasses || !e.el) return;
          const t = e.el.className
            .split(" ")
            .filter(
              (t) =>
                0 === t.indexOf("swiper") ||
                0 === t.indexOf(e.params.containerModifierClass),
            );
          e.emit("_containerClasses", t.join(" "));
        }
        getSlideClasses(e) {
          const t = this;
          return t.destroyed
            ? ""
            : e.className
                .split(" ")
                .filter(
                  (e) =>
                    0 === e.indexOf("swiper-slide") ||
                    0 === e.indexOf(t.params.slideClass),
                )
                .join(" ");
        }
        emitSlidesClasses() {
          const e = this;
          if (!e.params._emitClasses || !e.el) return;
          const t = [];
          (e.slides.each((i) => {
            const n = e.getSlideClasses(i);
            (t.push({ slideEl: i, classNames: n }),
              e.emit("_slideClass", i, n));
          }),
            e.emit("_slideClasses", t));
        }
        slidesPerViewDynamic(e = "current", t = !1) {
          const {
            params: i,
            slides: n,
            slidesGrid: s,
            slidesSizesGrid: r,
            size: o,
            activeIndex: a,
          } = this;
          let l = 1;
          if (i.centeredSlides) {
            let e,
              t = n[a].swiperSlideSize;
            for (let i = a + 1; i < n.length; i += 1)
              n[i] &&
                !e &&
                ((t += n[i].swiperSlideSize), (l += 1), t > o && (e = !0));
            for (let i = a - 1; i >= 0; i -= 1)
              n[i] &&
                !e &&
                ((t += n[i].swiperSlideSize), (l += 1), t > o && (e = !0));
          } else if ("current" === e)
            for (let e = a + 1; e < n.length; e += 1)
              (t ? s[e] + r[e] - s[a] < o : s[e] - s[a] < o) && (l += 1);
          else for (let e = a - 1; e >= 0; e -= 1) s[a] - s[e] < o && (l += 1);
          return l;
        }
        update() {
          const e = this;
          if (!e || e.destroyed) return;
          const { snapGrid: t, params: i } = e;
          function n() {
            const t = e.rtlTranslate ? -1 * e.translate : e.translate,
              i = Math.min(Math.max(t, e.maxTranslate()), e.minTranslate());
            (e.setTranslate(i), e.updateActiveIndex(), e.updateSlidesClasses());
          }
          let s;
          (i.breakpoints && e.setBreakpoint(),
            e.updateSize(),
            e.updateSlides(),
            e.updateProgress(),
            e.updateSlidesClasses(),
            e.params.freeMode && e.params.freeMode.enabled
              ? (n(), e.params.autoHeight && e.updateAutoHeight())
              : ((s =
                  ("auto" === e.params.slidesPerView ||
                    e.params.slidesPerView > 1) &&
                  e.isEnd &&
                  !e.params.centeredSlides
                    ? e.slideTo(e.slides.length - 1, 0, !1, !0)
                    : e.slideTo(e.activeIndex, 0, !1, !0)),
                s || n()),
            i.watchOverflow && t !== e.snapGrid && e.checkOverflow(),
            e.emit("update"));
        }
        changeDirection(e, t = !0) {
          const i = this,
            n = i.params.direction;
          return (
            e || (e = "horizontal" === n ? "vertical" : "horizontal"),
            e === n ||
              ("horizontal" !== e && "vertical" !== e) ||
              (i.$el
                .removeClass(`${i.params.containerModifierClass}${n}`)
                .addClass(`${i.params.containerModifierClass}${e}`),
              i.emitContainerClasses(),
              (i.params.direction = e),
              i.slides.each((t) => {
                "vertical" === e ? (t.style.width = "") : (t.style.height = "");
              }),
              i.emit("changeDirection"),
              t && i.update()),
            i
          );
        }
        changeLanguageDirection(e) {
          const t = this;
          (t.rtl && "rtl" === e) ||
            (!t.rtl && "ltr" === e) ||
            ((t.rtl = "rtl" === e),
            (t.rtlTranslate = "horizontal" === t.params.direction && t.rtl),
            t.rtl
              ? (t.$el.addClass(`${t.params.containerModifierClass}rtl`),
                (t.el.dir = "rtl"))
              : (t.$el.removeClass(`${t.params.containerModifierClass}rtl`),
                (t.el.dir = "ltr")),
            t.update());
        }
        mount(e) {
          const t = this;
          if (t.mounted) return !0;
          const i = $l(e || t.params.el);
          if (!(e = i[0])) return !1;
          e.swiper = t;
          const n = () =>
            `.${(t.params.wrapperClass || "").trim().split(" ").join(".")}`;
          let s = (() => {
            if (e && e.shadowRoot && e.shadowRoot.querySelector) {
              const t = $l(e.shadowRoot.querySelector(n()));
              return ((t.children = (e) => i.children(e)), t);
            }
            return i.children ? i.children(n()) : $l(i).children(n());
          })();
          if (0 === s.length && t.params.createElements) {
            const e = kl().createElement("div");
            ((s = $l(e)),
              (e.className = t.params.wrapperClass),
              i.append(e),
              i.children(`.${t.params.slideClass}`).each((e) => {
                s.append(e);
              }));
          }
          return (
            Object.assign(t, {
              $el: i,
              el: e,
              $wrapperEl: s,
              wrapperEl: s[0],
              mounted: !0,
              rtl:
                "rtl" === e.dir.toLowerCase() || "rtl" === i.css("direction"),
              rtlTranslate:
                "horizontal" === t.params.direction &&
                ("rtl" === e.dir.toLowerCase() || "rtl" === i.css("direction")),
              wrongRTL: "-webkit-box" === s.css("display"),
            }),
            !0
          );
        }
        init(e) {
          const t = this;
          return (
            t.initialized ||
              !1 === t.mount(e) ||
              (t.emit("beforeInit"),
              t.params.breakpoints && t.setBreakpoint(),
              t.addClasses(),
              t.params.loop && t.loopCreate(),
              t.updateSize(),
              t.updateSlides(),
              t.params.watchOverflow && t.checkOverflow(),
              t.params.grabCursor && t.enabled && t.setGrabCursor(),
              t.params.preloadImages && t.preloadImages(),
              t.params.loop
                ? t.slideTo(
                    t.params.initialSlide + t.loopedSlides,
                    0,
                    t.params.runCallbacksOnInit,
                    !1,
                    !0,
                  )
                : t.slideTo(
                    t.params.initialSlide,
                    0,
                    t.params.runCallbacksOnInit,
                    !1,
                    !0,
                  ),
              t.attachEvents(),
              (t.initialized = !0),
              t.emit("init"),
              t.emit("afterInit")),
            t
          );
        }
        destroy(e = !0, t = !0) {
          const i = this,
            { params: n, $el: s, $wrapperEl: r, slides: o } = i;
          return (
            void 0 === i.params ||
              i.destroyed ||
              (i.emit("beforeDestroy"),
              (i.initialized = !1),
              i.detachEvents(),
              n.loop && i.loopDestroy(),
              t &&
                (i.removeClasses(),
                s.removeAttr("style"),
                r.removeAttr("style"),
                o &&
                  o.length &&
                  o
                    .removeClass(
                      [
                        n.slideVisibleClass,
                        n.slideActiveClass,
                        n.slideNextClass,
                        n.slidePrevClass,
                      ].join(" "),
                    )
                    .removeAttr("style")
                    .removeAttr("data-swiper-slide-index")),
              i.emit("destroy"),
              Object.keys(i.eventsListeners).forEach((e) => {
                i.off(e);
              }),
              !1 !== e &&
                ((i.$el[0].swiper = null),
                (function (e) {
                  const t = e;
                  Object.keys(t).forEach((e) => {
                    try {
                      t[e] = null;
                    } catch (e) {}
                    try {
                      delete t[e];
                    } catch (e) {}
                  });
                })(i)),
              (i.destroyed = !0)),
            null
          );
        }
        static extendDefaults(e) {
          Wl(wc, e);
        }
        static get extendedDefaults() {
          return wc;
        }
        static get defaults() {
          return vc;
        }
        static installModule(e) {
          xc.prototype.__modules__ || (xc.prototype.__modules__ = []);
          const t = xc.prototype.__modules__;
          "function" == typeof e && t.indexOf(e) < 0 && t.push(e);
        }
        static use(e) {
          return Array.isArray(e)
            ? (e.forEach((e) => xc.installModule(e)), xc)
            : (xc.installModule(e), xc);
        }
      }
      (Object.keys(yc).forEach((e) => {
        Object.keys(yc[e]).forEach((t) => {
          xc.prototype[t] = yc[e][t];
        });
      }),
        xc.use([
          function ({ swiper: e, on: t, emit: i }) {
            const n = Ll();
            let s = null,
              r = null;
            const o = () => {
                e &&
                  !e.destroyed &&
                  e.initialized &&
                  (i("beforeResize"), i("resize"));
              },
              a = () => {
                e && !e.destroyed && e.initialized && i("orientationchange");
              };
            (t("init", () => {
              e.params.resizeObserver && void 0 !== n.ResizeObserver
                ? e &&
                  !e.destroyed &&
                  e.initialized &&
                  ((s = new ResizeObserver((t) => {
                    r = n.requestAnimationFrame(() => {
                      const { width: i, height: n } = e;
                      let s = i,
                        r = n;
                      (t.forEach(
                        ({ contentBoxSize: t, contentRect: i, target: n }) => {
                          (n && n !== e.el) ||
                            ((s = i ? i.width : (t[0] || t).inlineSize),
                            (r = i ? i.height : (t[0] || t).blockSize));
                        },
                      ),
                        (s === i && r === n) || o());
                    });
                  })),
                  s.observe(e.el))
                : (n.addEventListener("resize", o),
                  n.addEventListener("orientationchange", a));
            }),
              t("destroy", () => {
                (r && n.cancelAnimationFrame(r),
                  s && s.unobserve && e.el && (s.unobserve(e.el), (s = null)),
                  n.removeEventListener("resize", o),
                  n.removeEventListener("orientationchange", a));
              }));
          },
          function ({ swiper: e, extendParams: t, on: i, emit: n }) {
            const s = [],
              r = Ll(),
              o = (e, t = {}) => {
                const i = new (r.MutationObserver || r.WebkitMutationObserver)(
                  (e) => {
                    if (1 === e.length) return void n("observerUpdate", e[0]);
                    const t = function () {
                      n("observerUpdate", e[0]);
                    };
                    r.requestAnimationFrame
                      ? r.requestAnimationFrame(t)
                      : r.setTimeout(t, 0);
                  },
                );
                (i.observe(e, {
                  attributes: void 0 === t.attributes || t.attributes,
                  childList: void 0 === t.childList || t.childList,
                  characterData: void 0 === t.characterData || t.characterData,
                }),
                  s.push(i));
              };
            (t({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
              i("init", () => {
                if (e.params.observer) {
                  if (e.params.observeParents) {
                    const t = e.$el.parents();
                    for (let e = 0; e < t.length; e += 1) o(t[e]);
                  }
                  (o(e.$el[0], { childList: e.params.observeSlideChildren }),
                    o(e.$wrapperEl[0], { attributes: !1 }));
                }
              }),
              i("destroy", () => {
                (s.forEach((e) => {
                  e.disconnect();
                }),
                  s.splice(0, s.length));
              }));
          },
        ]));
      var Sc = xc;
      function _c(e, t, i, n) {
        const s = kl();
        return (
          e.params.createElements &&
            Object.keys(n).forEach((r) => {
              if (!i[r] && !0 === i.auto) {
                let o = e.$el.children(`.${n[r]}`)[0];
                (o ||
                  ((o = s.createElement("div")),
                  (o.className = n[r]),
                  e.$el.append(o)),
                  (i[r] = o),
                  (t[r] = o));
              }
            }),
          i
        );
      }
      function Tc({ swiper: e, extendParams: t, on: i, emit: n }) {
        function s(t) {
          let i;
          return (
            t &&
              ((i = $l(t)),
              e.params.uniqueNavElements &&
                "string" == typeof t &&
                i.length > 1 &&
                1 === e.$el.find(t).length &&
                (i = e.$el.find(t))),
            i
          );
        }
        function r(t, i) {
          const n = e.params.navigation;
          t &&
            t.length > 0 &&
            (t[i ? "addClass" : "removeClass"](n.disabledClass),
            t[0] && "BUTTON" === t[0].tagName && (t[0].disabled = i),
            e.params.watchOverflow &&
              e.enabled &&
              t[e.isLocked ? "addClass" : "removeClass"](n.lockClass));
        }
        function o() {
          if (e.params.loop) return;
          const { $nextEl: t, $prevEl: i } = e.navigation;
          (r(i, e.isBeginning && !e.params.rewind),
            r(t, e.isEnd && !e.params.rewind));
        }
        function a(t) {
          (t.preventDefault(),
            (!e.isBeginning || e.params.loop || e.params.rewind) &&
              (e.slidePrev(), n("navigationPrev")));
        }
        function l(t) {
          (t.preventDefault(),
            (!e.isEnd || e.params.loop || e.params.rewind) &&
              (e.slideNext(), n("navigationNext")));
        }
        function c() {
          const t = e.params.navigation;
          if (
            ((e.params.navigation = _c(
              e,
              e.originalParams.navigation,
              e.params.navigation,
              { nextEl: "swiper-button-next", prevEl: "swiper-button-prev" },
            )),
            !t.nextEl && !t.prevEl)
          )
            return;
          const i = s(t.nextEl),
            n = s(t.prevEl);
          (i && i.length > 0 && i.on("click", l),
            n && n.length > 0 && n.on("click", a),
            Object.assign(e.navigation, {
              $nextEl: i,
              nextEl: i && i[0],
              $prevEl: n,
              prevEl: n && n[0],
            }),
            e.enabled ||
              (i && i.addClass(t.lockClass), n && n.addClass(t.lockClass)));
        }
        function u() {
          const { $nextEl: t, $prevEl: i } = e.navigation;
          (t &&
            t.length &&
            (t.off("click", l),
            t.removeClass(e.params.navigation.disabledClass)),
            i &&
              i.length &&
              (i.off("click", a),
              i.removeClass(e.params.navigation.disabledClass)));
        }
        (t({
          navigation: {
            nextEl: null,
            prevEl: null,
            hideOnClick: !1,
            disabledClass: "swiper-button-disabled",
            hiddenClass: "swiper-button-hidden",
            lockClass: "swiper-button-lock",
            navigationDisabledClass: "swiper-navigation-disabled",
          },
        }),
          (e.navigation = {
            nextEl: null,
            $nextEl: null,
            prevEl: null,
            $prevEl: null,
          }),
          i("init", () => {
            !1 === e.params.navigation.enabled ? d() : (c(), o());
          }),
          i("toEdge fromEdge lock unlock", () => {
            o();
          }),
          i("destroy", () => {
            u();
          }),
          i("enable disable", () => {
            const { $nextEl: t, $prevEl: i } = e.navigation;
            (t &&
              t[e.enabled ? "removeClass" : "addClass"](
                e.params.navigation.lockClass,
              ),
              i &&
                i[e.enabled ? "removeClass" : "addClass"](
                  e.params.navigation.lockClass,
                ));
          }),
          i("click", (t, i) => {
            const { $nextEl: s, $prevEl: r } = e.navigation,
              o = i.target;
            if (
              e.params.navigation.hideOnClick &&
              !$l(o).is(r) &&
              !$l(o).is(s)
            ) {
              if (
                e.pagination &&
                e.params.pagination &&
                e.params.pagination.clickable &&
                (e.pagination.el === o || e.pagination.el.contains(o))
              )
                return;
              let t;
              (s
                ? (t = s.hasClass(e.params.navigation.hiddenClass))
                : r && (t = r.hasClass(e.params.navigation.hiddenClass)),
                n(!0 === t ? "navigationShow" : "navigationHide"),
                s && s.toggleClass(e.params.navigation.hiddenClass),
                r && r.toggleClass(e.params.navigation.hiddenClass));
            }
          }));
        const d = () => {
          (e.$el.addClass(e.params.navigation.navigationDisabledClass), u());
        };
        Object.assign(e.navigation, {
          enable: () => {
            (e.$el.removeClass(e.params.navigation.navigationDisabledClass),
              c(),
              o());
          },
          disable: d,
          update: o,
          init: c,
          destroy: u,
        });
      }
      function Ec(e = "") {
        return `.${e
          .trim()
          .replace(/([\.:!\/])/g, "\\$1")
          .replace(/ /g, ".")}`;
      }
      function Cc({ swiper: e, extendParams: t, on: i, emit: n }) {
        const s = "swiper-pagination";
        let r;
        (t({
          pagination: {
            el: null,
            bulletElement: "span",
            clickable: !1,
            hideOnClick: !1,
            renderBullet: null,
            renderProgressbar: null,
            renderFraction: null,
            renderCustom: null,
            progressbarOpposite: !1,
            type: "bullets",
            dynamicBullets: !1,
            dynamicMainBullets: 1,
            formatFractionCurrent: (e) => e,
            formatFractionTotal: (e) => e,
            bulletClass: `${s}-bullet`,
            bulletActiveClass: `${s}-bullet-active`,
            modifierClass: `${s}-`,
            currentClass: `${s}-current`,
            totalClass: `${s}-total`,
            hiddenClass: `${s}-hidden`,
            progressbarFillClass: `${s}-progressbar-fill`,
            progressbarOppositeClass: `${s}-progressbar-opposite`,
            clickableClass: `${s}-clickable`,
            lockClass: `${s}-lock`,
            horizontalClass: `${s}-horizontal`,
            verticalClass: `${s}-vertical`,
            paginationDisabledClass: `${s}-disabled`,
          },
        }),
          (e.pagination = { el: null, $el: null, bullets: [] }));
        let o = 0;
        function a() {
          return (
            !e.params.pagination.el ||
            !e.pagination.el ||
            !e.pagination.$el ||
            0 === e.pagination.$el.length
          );
        }
        function l(t, i) {
          const { bulletActiveClass: n } = e.params.pagination;
          t[i]().addClass(`${n}-${i}`)[i]().addClass(`${n}-${i}-${i}`);
        }
        function c() {
          const t = e.rtl,
            i = e.params.pagination;
          if (a()) return;
          const s =
              e.virtual && e.params.virtual.enabled
                ? e.virtual.slides.length
                : e.slides.length,
            c = e.pagination.$el;
          let u;
          const d = e.params.loop
            ? Math.ceil((s - 2 * e.loopedSlides) / e.params.slidesPerGroup)
            : e.snapGrid.length;
          if (
            (e.params.loop
              ? ((u = Math.ceil(
                  (e.activeIndex - e.loopedSlides) / e.params.slidesPerGroup,
                )),
                u > s - 1 - 2 * e.loopedSlides && (u -= s - 2 * e.loopedSlides),
                u > d - 1 && (u -= d),
                u < 0 && "bullets" !== e.params.paginationType && (u = d + u))
              : (u = void 0 !== e.snapIndex ? e.snapIndex : e.activeIndex || 0),
            "bullets" === i.type &&
              e.pagination.bullets &&
              e.pagination.bullets.length > 0)
          ) {
            const n = e.pagination.bullets;
            let s, a, d;
            if (
              (i.dynamicBullets &&
                ((r = n
                  .eq(0)
                  [e.isHorizontal() ? "outerWidth" : "outerHeight"](!0)),
                c.css(
                  e.isHorizontal() ? "width" : "height",
                  r * (i.dynamicMainBullets + 4) + "px",
                ),
                i.dynamicMainBullets > 1 &&
                  void 0 !== e.previousIndex &&
                  ((o += u - (e.previousIndex - e.loopedSlides || 0)),
                  o > i.dynamicMainBullets - 1
                    ? (o = i.dynamicMainBullets - 1)
                    : o < 0 && (o = 0)),
                (s = Math.max(u - o, 0)),
                (a = s + (Math.min(n.length, i.dynamicMainBullets) - 1)),
                (d = (a + s) / 2)),
              n.removeClass(
                ["", "-next", "-next-next", "-prev", "-prev-prev", "-main"]
                  .map((e) => `${i.bulletActiveClass}${e}`)
                  .join(" "),
              ),
              c.length > 1)
            )
              n.each((e) => {
                const t = $l(e),
                  n = t.index();
                (n === u && t.addClass(i.bulletActiveClass),
                  i.dynamicBullets &&
                    (n >= s &&
                      n <= a &&
                      t.addClass(`${i.bulletActiveClass}-main`),
                    n === s && l(t, "prev"),
                    n === a && l(t, "next")));
              });
            else {
              const t = n.eq(u),
                r = t.index();
              if ((t.addClass(i.bulletActiveClass), i.dynamicBullets)) {
                const t = n.eq(s),
                  o = n.eq(a);
                for (let e = s; e <= a; e += 1)
                  n.eq(e).addClass(`${i.bulletActiveClass}-main`);
                if (e.params.loop)
                  if (r >= n.length) {
                    for (let e = i.dynamicMainBullets; e >= 0; e -= 1)
                      n.eq(n.length - e).addClass(
                        `${i.bulletActiveClass}-main`,
                      );
                    n.eq(n.length - i.dynamicMainBullets - 1).addClass(
                      `${i.bulletActiveClass}-prev`,
                    );
                  } else (l(t, "prev"), l(o, "next"));
                else (l(t, "prev"), l(o, "next"));
              }
            }
            if (i.dynamicBullets) {
              const s = Math.min(n.length, i.dynamicMainBullets + 4),
                o = (r * s - r) / 2 - d * r,
                a = t ? "right" : "left";
              n.css(e.isHorizontal() ? a : "top", `${o}px`);
            }
          }
          if (
            ("fraction" === i.type &&
              (c.find(Ec(i.currentClass)).text(i.formatFractionCurrent(u + 1)),
              c.find(Ec(i.totalClass)).text(i.formatFractionTotal(d))),
            "progressbar" === i.type)
          ) {
            let t;
            t = i.progressbarOpposite
              ? e.isHorizontal()
                ? "vertical"
                : "horizontal"
              : e.isHorizontal()
                ? "horizontal"
                : "vertical";
            const n = (u + 1) / d;
            let s = 1,
              r = 1;
            ("horizontal" === t ? (s = n) : (r = n),
              c
                .find(Ec(i.progressbarFillClass))
                .transform(`translate3d(0,0,0) scaleX(${s}) scaleY(${r})`)
                .transition(e.params.speed));
          }
          ("custom" === i.type && i.renderCustom
            ? (c.html(i.renderCustom(e, u + 1, d)), n("paginationRender", c[0]))
            : n("paginationUpdate", c[0]),
            e.params.watchOverflow &&
              e.enabled &&
              c[e.isLocked ? "addClass" : "removeClass"](i.lockClass));
        }
        function u() {
          const t = e.params.pagination;
          if (a()) return;
          const i =
              e.virtual && e.params.virtual.enabled
                ? e.virtual.slides.length
                : e.slides.length,
            s = e.pagination.$el;
          let r = "";
          if ("bullets" === t.type) {
            let n = e.params.loop
              ? Math.ceil((i - 2 * e.loopedSlides) / e.params.slidesPerGroup)
              : e.snapGrid.length;
            e.params.freeMode &&
              e.params.freeMode.enabled &&
              !e.params.loop &&
              n > i &&
              (n = i);
            for (let i = 0; i < n; i += 1)
              t.renderBullet
                ? (r += t.renderBullet.call(e, i, t.bulletClass))
                : (r += `<${t.bulletElement} class="${t.bulletClass}"></${t.bulletElement}>`);
            (s.html(r), (e.pagination.bullets = s.find(Ec(t.bulletClass))));
          }
          ("fraction" === t.type &&
            ((r = t.renderFraction
              ? t.renderFraction.call(e, t.currentClass, t.totalClass)
              : `<span class="${t.currentClass}"></span> / <span class="${t.totalClass}"></span>`),
            s.html(r)),
            "progressbar" === t.type &&
              ((r = t.renderProgressbar
                ? t.renderProgressbar.call(e, t.progressbarFillClass)
                : `<span class="${t.progressbarFillClass}"></span>`),
              s.html(r)),
            "custom" !== t.type && n("paginationRender", e.pagination.$el[0]));
        }
        function d() {
          e.params.pagination = _c(
            e,
            e.originalParams.pagination,
            e.params.pagination,
            { el: "swiper-pagination" },
          );
          const t = e.params.pagination;
          if (!t.el) return;
          let i = $l(t.el);
          0 !== i.length &&
            (e.params.uniqueNavElements &&
              "string" == typeof t.el &&
              i.length > 1 &&
              ((i = e.$el.find(t.el)),
              i.length > 1 &&
                (i = i.filter((t) => $l(t).parents(".swiper")[0] === e.el))),
            "bullets" === t.type && t.clickable && i.addClass(t.clickableClass),
            i.addClass(t.modifierClass + t.type),
            i.addClass(e.isHorizontal() ? t.horizontalClass : t.verticalClass),
            "bullets" === t.type &&
              t.dynamicBullets &&
              (i.addClass(`${t.modifierClass}${t.type}-dynamic`),
              (o = 0),
              t.dynamicMainBullets < 1 && (t.dynamicMainBullets = 1)),
            "progressbar" === t.type &&
              t.progressbarOpposite &&
              i.addClass(t.progressbarOppositeClass),
            t.clickable &&
              i.on("click", Ec(t.bulletClass), function (t) {
                t.preventDefault();
                let i = $l(this).index() * e.params.slidesPerGroup;
                (e.params.loop && (i += e.loopedSlides), e.slideTo(i));
              }),
            Object.assign(e.pagination, { $el: i, el: i[0] }),
            e.enabled || i.addClass(t.lockClass));
        }
        function h() {
          const t = e.params.pagination;
          if (a()) return;
          const i = e.pagination.$el;
          (i.removeClass(t.hiddenClass),
            i.removeClass(t.modifierClass + t.type),
            i.removeClass(
              e.isHorizontal() ? t.horizontalClass : t.verticalClass,
            ),
            e.pagination.bullets &&
              e.pagination.bullets.removeClass &&
              e.pagination.bullets.removeClass(t.bulletActiveClass),
            t.clickable && i.off("click", Ec(t.bulletClass)));
        }
        (i("init", () => {
          !1 === e.params.pagination.enabled ? p() : (d(), u(), c());
        }),
          i("activeIndexChange", () => {
            (e.params.loop || void 0 === e.snapIndex) && c();
          }),
          i("snapIndexChange", () => {
            e.params.loop || c();
          }),
          i("slidesLengthChange", () => {
            e.params.loop && (u(), c());
          }),
          i("snapGridLengthChange", () => {
            e.params.loop || (u(), c());
          }),
          i("destroy", () => {
            h();
          }),
          i("enable disable", () => {
            const { $el: t } = e.pagination;
            t &&
              t[e.enabled ? "removeClass" : "addClass"](
                e.params.pagination.lockClass,
              );
          }),
          i("lock unlock", () => {
            c();
          }),
          i("click", (t, i) => {
            const s = i.target,
              { $el: r } = e.pagination;
            if (
              e.params.pagination.el &&
              e.params.pagination.hideOnClick &&
              r &&
              r.length > 0 &&
              !$l(s).hasClass(e.params.pagination.bulletClass)
            ) {
              if (
                e.navigation &&
                ((e.navigation.nextEl && s === e.navigation.nextEl) ||
                  (e.navigation.prevEl && s === e.navigation.prevEl))
              )
                return;
              const t = r.hasClass(e.params.pagination.hiddenClass);
              (n(!0 === t ? "paginationShow" : "paginationHide"),
                r.toggleClass(e.params.pagination.hiddenClass));
            }
          }));
        const p = () => {
          (e.$el.addClass(e.params.pagination.paginationDisabledClass),
            e.pagination.$el &&
              e.pagination.$el.addClass(
                e.params.pagination.paginationDisabledClass,
              ),
            h());
        };
        Object.assign(e.pagination, {
          enable: () => {
            (e.$el.removeClass(e.params.pagination.paginationDisabledClass),
              e.pagination.$el &&
                e.pagination.$el.removeClass(
                  e.params.pagination.paginationDisabledClass,
                ),
              d(),
              u(),
              c());
          },
          disable: p,
          render: u,
          update: c,
          init: d,
          destroy: h,
        });
      }
      function Pc({ swiper: e, extendParams: t, on: i }) {
        t({
          thumbs: {
            swiper: null,
            multipleActiveThumbs: !0,
            autoScrollOffset: 0,
            slideThumbActiveClass: "swiper-slide-thumb-active",
            thumbsContainerClass: "swiper-thumbs",
          },
        });
        let n = !1,
          s = !1;
        function r() {
          const t = e.thumbs.swiper;
          if (!t || t.destroyed) return;
          const i = t.clickedIndex,
            n = t.clickedSlide;
          if (n && $l(n).hasClass(e.params.thumbs.slideThumbActiveClass))
            return;
          if (null == i) return;
          let s;
          if (
            ((s = t.params.loop
              ? parseInt($l(t.clickedSlide).attr("data-swiper-slide-index"), 10)
              : i),
            e.params.loop)
          ) {
            let t = e.activeIndex;
            e.slides.eq(t).hasClass(e.params.slideDuplicateClass) &&
              (e.loopFix(),
              (e._clientLeft = e.$wrapperEl[0].clientLeft),
              (t = e.activeIndex));
            const i = e.slides
                .eq(t)
                .prevAll(`[data-swiper-slide-index="${s}"]`)
                .eq(0)
                .index(),
              n = e.slides
                .eq(t)
                .nextAll(`[data-swiper-slide-index="${s}"]`)
                .eq(0)
                .index();
            s = void 0 === i ? n : void 0 === n ? i : n - t < t - i ? n : i;
          }
          e.slideTo(s);
        }
        function o() {
          const { thumbs: t } = e.params;
          if (n) return !1;
          n = !0;
          const i = e.constructor;
          if (t.swiper instanceof i)
            ((e.thumbs.swiper = t.swiper),
              Object.assign(e.thumbs.swiper.originalParams, {
                watchSlidesProgress: !0,
                slideToClickedSlide: !1,
              }),
              Object.assign(e.thumbs.swiper.params, {
                watchSlidesProgress: !0,
                slideToClickedSlide: !1,
              }));
          else if (ql(t.swiper)) {
            const n = Object.assign({}, t.swiper);
            (Object.assign(n, {
              watchSlidesProgress: !0,
              slideToClickedSlide: !1,
            }),
              (e.thumbs.swiper = new i(n)),
              (s = !0));
          }
          return (
            e.thumbs.swiper.$el.addClass(e.params.thumbs.thumbsContainerClass),
            e.thumbs.swiper.on("tap", r),
            !0
          );
        }
        function a(t) {
          const i = e.thumbs.swiper;
          if (!i || i.destroyed) return;
          const n =
            "auto" === i.params.slidesPerView
              ? i.slidesPerViewDynamic()
              : i.params.slidesPerView;
          let s = 1;
          const r = e.params.thumbs.slideThumbActiveClass;
          if (
            (e.params.slidesPerView > 1 &&
              !e.params.centeredSlides &&
              (s = e.params.slidesPerView),
            e.params.thumbs.multipleActiveThumbs || (s = 1),
            (s = Math.floor(s)),
            i.slides.removeClass(r),
            i.params.loop || (i.params.virtual && i.params.virtual.enabled))
          )
            for (let t = 0; t < s; t += 1)
              i.$wrapperEl
                .children(`[data-swiper-slide-index="${e.realIndex + t}"]`)
                .addClass(r);
          else
            for (let t = 0; t < s; t += 1)
              i.slides.eq(e.realIndex + t).addClass(r);
          const o = e.params.thumbs.autoScrollOffset,
            a = o && !i.params.loop;
          if (e.realIndex !== i.realIndex || a) {
            let s,
              r,
              l = i.activeIndex;
            if (i.params.loop) {
              i.slides.eq(l).hasClass(i.params.slideDuplicateClass) &&
                (i.loopFix(),
                (i._clientLeft = i.$wrapperEl[0].clientLeft),
                (l = i.activeIndex));
              const t = i.slides
                  .eq(l)
                  .prevAll(`[data-swiper-slide-index="${e.realIndex}"]`)
                  .eq(0)
                  .index(),
                n = i.slides
                  .eq(l)
                  .nextAll(`[data-swiper-slide-index="${e.realIndex}"]`)
                  .eq(0)
                  .index();
              ((s =
                void 0 === t
                  ? n
                  : void 0 === n
                    ? t
                    : n - l == l - t
                      ? i.params.slidesPerGroup > 1
                        ? n
                        : l
                      : n - l < l - t
                        ? n
                        : t),
                (r = e.activeIndex > e.previousIndex ? "next" : "prev"));
            } else
              ((s = e.realIndex), (r = s > e.previousIndex ? "next" : "prev"));
            (a && (s += "next" === r ? o : -1 * o),
              i.visibleSlidesIndexes &&
                i.visibleSlidesIndexes.indexOf(s) < 0 &&
                (i.params.centeredSlides
                  ? (s =
                      s > l
                        ? s - Math.floor(n / 2) + 1
                        : s + Math.floor(n / 2) - 1)
                  : s > l && i.params.slidesPerGroup,
                i.slideTo(s, t ? 0 : void 0)));
          }
        }
        ((e.thumbs = { swiper: null }),
          i("beforeInit", () => {
            const { thumbs: t } = e.params;
            t && t.swiper && (o(), a(!0));
          }),
          i("slideChange update resize observerUpdate", () => {
            a();
          }),
          i("setTransition", (t, i) => {
            const n = e.thumbs.swiper;
            n && !n.destroyed && n.setTransition(i);
          }),
          i("beforeDestroy", () => {
            const t = e.thumbs.swiper;
            t && !t.destroyed && s && t.destroy();
          }),
          Object.assign(e.thumbs, { init: o, update: a }));
      }
      (document.addEventListener("DOMContentLoaded", function () {
        document.querySelectorAll("[data-slider]").forEach(function (e) {
          !(function (e) {
            var t = Sc,
              i = !1,
              n = window.matchMedia("(min-width: 768px)"),
              s = window.matchMedia("(min-width: 0px) and (max-width: 768px)"),
              r = e.querySelectorAll(".swiper-slide").length > 3,
              o = e.querySelector(".swiper-wrapper"),
              a = parseInt(e.getAttribute("data-slider-slides"), 10),
              l = parseInt(e.getAttribute("data-slider-slides-tab"), 10),
              c = parseInt(e.getAttribute("data-slider-slides-mob"), 10),
              u = e.querySelector("[data-slider-pagination]") || null,
              d = !!e.hasAttribute("data-slider-desktop"),
              h = !!e.hasAttribute("data-slider-mobile");
            function p(e) {
              h && s.matches
                ? i || ((i = !0), (t = f(e)))
                : h && n.matches
                  ? i &&
                    (t.destroy(),
                    (t = void 0),
                    o.removeAttribute("style"),
                    (i = !1))
                  : !d || (d && n.matches)
                    ? i || ((i = !0), (t = f(e)))
                    : d &&
                      s.matches &&
                      i &&
                      (t.destroy(),
                      (t = void 0),
                      o.removeAttribute("style"),
                      (i = !1));
            }
            function f(e) {
              return new Sc(e.querySelector(".swiper"), {
                modules: [Tc, Cc],
                slidesPerView: a,
                spaceBetween: 30,
                slideVisibleClass: "slider__slide--visible",
                watchSlidesProgress: !0,
                loop: r,
                dragging: !0,
                autoHeight: !1,
                pagination: {
                  el: u,
                  clickable: !0,
                  type: "bullets",
                  bulletClass: "bullet",
                  bulletActiveClass: "bullet--active",
                },
                navigation: {
                  nextEl: e.querySelector("[data-slider-next]"),
                  prevEl: e.querySelector("[data-slider-prev]"),
                },
                breakpoints: {
                  1200: { slidesPerView: a, spaceBetween: 20 },
                  768: { slidesPerView: l || 2, spaceBetween: 20 },
                  320: { slidesPerView: c || 1, spaceBetween: 15 },
                },
              });
            }
            (p(e),
              window.addEventListener("resize", function () {
                p(e);
              }));
          })(e);
        });
      }),
        document.addEventListener("DOMContentLoaded", function () {
          !(function () {
            for (
              var e = document.querySelectorAll("[data-slider-top]"),
                t = document.querySelectorAll("[data-slider-bottom]"),
                i = 0;
              i < e.length;
              i++
            ) {
              var n = new Sc(t[i], {
                modules: [Tc, Pc],
                slidesPerView: 4,
                simulateTouch: !0,
                spaceBetween: 30,
                freeMode: !0,
                multipleActiveThumbs: !1,
                observer: !0,
                loop: !0,
                autoScrollOffset: !0,
                observeParents: !0,
                breakpoints: {
                  1440: { slidesPerView: 4 },
                  1024: { slidesPerView: 3 },
                },
              });
              new Sc(e[i], {
                modules: [Tc, Cc, Pc],
                slidesPerView: 1,
                simulateTouch: !0,
                observer: !0,
                observeParents: !0,
                loop: !0,
                thumbs: {
                  swiper: n,
                  slideThumbActiveClass: "swiper-slide-thumb-active",
                },
                pagination: {
                  el: e[i].querySelector("[data-slider-pagination]"),
                  clickable: !0,
                  type: "bullets",
                  bulletClass: "bullet",
                  bulletActiveClass: "bullet--active",
                },
                navigation: {
                  nextEl: e[i].querySelector("[data-slider-next]"),
                  prevEl: e[i].querySelector("[data-slider-prev]"),
                },
              });
            }
          })();
        }),
        i(383),
        i(349),
        i(955),
        i(483));
    })());
})();
