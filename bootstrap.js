"use strict";

const attached = new Map();
let timer;
let editorScript;

function dispose(instance) {
  const record = attached.get(instance);
  attached.delete(instance);
  try {
    record.remove?.();
  } catch (error) {
    if (!Components.utils.isDeadWrapper(record.view)) Zotero.logError(error);
  }
}

// Notes can be mounted in the library, a reader, a tab or a separate window.
// Check editor identities only. A note is parsed on document changes in editor.js.
function syncEditors() {
  const instances = new Set(Zotero.Notes._editorInstances || []);
  for (const instance of attached.keys()) {
    if (!instances.has(instance)) dispose(instance);
  }
  for (const instance of instances) {
    try {
      const win = instance._iframeWindow;
      if (!win || Components.utils.isDeadWrapper(win) ||
          win.document.documentURI !== "resource://zotero/note-editor/editor.html") continue;
      const target = win.wrappedJSObject;
      const view = target._currentEditorInstance?._editorCore?.view;
      if (!view?.dom?.isConnected || attached.get(instance)?.view === view) continue;
      if (attached.has(instance)) dispose(instance);
      const record = { view };
      attached.set(instance, record);
      record.remove = Services.scriptloader.loadSubScriptWithOptions(editorScript, {
        target, ignoreCache: true, wantReturnValue: true
      });
    } catch (error) {
      Zotero.logError(error);
    }
  }
}

function startup({ rootURI }) {
  editorScript = rootURI + "editor.js";
  syncEditors();
  timer = setInterval(syncEditors, 800);
}
function shutdown() {
  clearInterval(timer);
  for (const instance of attached.keys()) dispose(instance);
}
function install() {}
function uninstall() {}
function onMainWindowLoad() {}
function onMainWindowUnload() {}
