import { f as React } from "../chunks/wiki-WVORrlCD.js";

const h = React.createElement;

function drawer(title, hint, content) {
  return h("details", { className: "clip-drawer" },
    h("summary", null, h("strong", null, title), hint && h("small", null, hint)),
    h("div", { className: "clip-drawer-body" }, content)
  );
}

function sourceName(url) {
  try { return new URL(url).hostname; }
  catch { return ""; }
}

export function ClipView(p) {
  const site = sourceName(p.page?.url);
  const highlightCount = p.page?.highlights?.length || 0;
  const { titleField, bodyField, captureButton } = p;
  return h("div", { className: "clip-shell" },
    h("header", { className: "clip-brand" },
      h("img", { src: "/logo.png", width: 32, height: 32, alt: "" }),
      h("span", { className: "clip-wordmark" }, "拾页"),
      h("span", { className: "clip-edition" }, "编导剪报本"),
      h("button", { type: "button", className: "clip-settings", onClick: () => chrome.runtime.openOptionsPage() }, "设置")
    ),
    h("main", { className: "clip-main" },
      h("div", { className: "clip-heading" },
        h("div", { className: "clip-source" },
          site && h("span", { title: p.page.url }, site),
          h("span", null, p.count)
        ),
        React.cloneElement(titleField, { "aria-label": "剪报标题" })
      ),
      h("section", { className: "clip-editor", "aria-label": "正文编辑" },
        h("div", { className: "clip-editor-head" },
          h("label", { htmlFor: "clip-text" }, "剪藏正文"),
          React.cloneElement(captureButton, null, p.capturing ? "正在抓取…" : "抓取全文")
        ),
        p.sourceToggle, p.captureHint,
        React.cloneElement(bodyField, { id: "clip-text" })
      ),
      h("div", { className: "clip-tools" },
        p.highlightTools && drawer("网页高亮", highlightCount ? highlightCount + " 条" : "划词与标记", p.highlightTools),
        drawer("文章信息", "出处、作者、日期", p.propertyFields),
        drawer("保存选项", "位置、图片、文件名", h(React.Fragment, null,
          p.profileSelector, p.imageSettings, p.feishuImageHint, p.destinations, p.diagnose))
      )
    ),
    h("footer", { className: "clip-footer" },
      h("div", { role: "status", className: "clip-feedback" }, p.sizeWarning, p.existsWarning, p.saveStatus),
      h("div", { className: "zc-save-actions" }, p.saveFeishu, p.saveObsidian),
      p.openSavedNote
    )
  );
}
