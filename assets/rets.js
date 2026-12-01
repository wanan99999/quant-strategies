// 首页卡片：近一周 / 近一月 / 近一年收益率。数据由信号监控站本机每晚按策略规则复算（signal-monitor engine/lib_returns.py）
(function () {
  const URL_ = "https://wanan99999.github.io/signal-monitor/data/lib_returns.json";
  const pc = v => v == null ? "—" : (v > 0 ? "+" : "") + (v * 100).toFixed(1) + "%";
  const cls = v => v == null ? "" : v > 0 ? "up" : v < 0 ? "dn" : "";
  const fill = (el, x, asof, note) => {
    const k = [["近一周", "w"], ["近一月", "m"], ["近一年", "y"]];
    el.innerHTML = k.map(([n, f]) => `<span>${n} <b class="${x ? cls(x[f]) : ""}">${x ? pc(x[f]) : "—"}</b></span>`).join("");
    el.title = x ? `本机按策略规则复算，截至 ${asof}${note ? "（" + note + "）" : ""}` : "这个策略没有固定规则，无法每天复算";
  };
  fetch(URL_ + "?t=" + Date.now()).then(r => r.ok ? r.json() : null).catch(() => null).then(d => {
    const u = document.getElementById("upd");
    if (u && d && d.asof) { u.textContent = "更新于 " + d.asof; u.title = "收益率按 " + d.asof + " 收盘计算" + (d.ran ? "，" + d.ran + " 算完" : ""); }
    document.querySelectorAll("[data-ret]").forEach(el => {
      const s = el.dataset.ret;
      fill(el, d && d.items && d.items[s], d && d.asof, d && d.note && d.note[s]);
    });
  });
})();
