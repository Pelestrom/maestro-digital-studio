import { c as createServerRpc } from "./createServerRpc-B3syptra.mjs";
import { b as createServerFn } from "./server-mj7_r2Hk.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware--qtBPlxn.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const ADMIN_EMAIL = "pelestrom@gmail.com";
const ADMIN_PASSWORD = "pelestrom";
const bootstrapAdmin_createServerFn_handler = createServerRpc({
  id: "8b5e87060261a59e92bcd5e92ce4cf6afa0ee8e3737aa66e7c16f0be951897c6",
  name: "bootstrapAdmin",
  filename: "src/lib/admin.functions.ts"
}, (opts) => bootstrapAdmin.__executeServer(opts));
const bootstrapAdmin = createServerFn({
  method: "POST"
}).handler(bootstrapAdmin_createServerFn_handler, async () => {
  const {
    supabaseAdmin
  } = await import("./client.server-D5ro3rAQ.mjs");
  const {
    data: list,
    error: listErr
  } = await supabaseAdmin.auth.admin.listUsers({
    page: 1,
    perPage: 200
  });
  if (listErr) throw listErr;
  let userId = list.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL)?.id;
  if (!userId) {
    const {
      data: created,
      error: createErr
    } = await supabaseAdmin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true
    });
    if (createErr) throw createErr;
    userId = created.user.id;
  }
  const {
    error: roleErr
  } = await supabaseAdmin.from("user_roles").upsert({
    user_id: userId,
    role: "admin"
  }, {
    onConflict: "user_id,role"
  });
  if (roleErr) throw roleErr;
  return {
    ok: true
  };
});
const isCurrentUserAdmin_createServerFn_handler = createServerRpc({
  id: "a45e00ad593665a6a088648f7fc61e2ccc9c10c96e673c43a1b3b060a647427c",
  name: "isCurrentUserAdmin",
  filename: "src/lib/admin.functions.ts"
}, (opts) => isCurrentUserAdmin.__executeServer(opts));
const isCurrentUserAdmin = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(isCurrentUserAdmin_createServerFn_handler, async ({
  context
}) => {
  const {
    data,
    error
  } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin"
  });
  if (error) throw error;
  return {
    isAdmin: !!data
  };
});
const adminListMessages_createServerFn_handler = createServerRpc({
  id: "a93dcca664db7845b2d7a9b6c8f0b0f7cb52a62972f962422ce68f8dd2e3fd1e",
  name: "adminListMessages",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminListMessages.__executeServer(opts));
const adminListMessages = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(adminListMessages_createServerFn_handler, async ({
  context
}) => {
  const {
    data: isAdmin
  } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin"
  });
  if (!isAdmin) throw new Error("Forbidden");
  const {
    data,
    error
  } = await context.supabase.from("messages").select("*").order("created_at", {
    ascending: false
  });
  if (error) {
    console.error("adminListMessages supabase error:", error);
    throw error;
  }
  return data ?? [];
});
const adminListProjects_createServerFn_handler = createServerRpc({
  id: "c1e1fa87bcc42b5c2652d7c620939713b1375d749ab51c57539827bb68302f93",
  name: "adminListProjects",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminListProjects.__executeServer(opts));
const adminListProjects = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(adminListProjects_createServerFn_handler, async ({
  context
}) => {
  const {
    data: isAdmin
  } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin"
  });
  if (!isAdmin) throw new Error("Forbidden");
  const {
    data,
    error
  } = await context.supabase.from("projects").select("*").order("sort_order", {
    ascending: true
  });
  if (error) {
    console.error("adminListProjects supabase error:", error);
    throw error;
  }
  return data ?? [];
});
const adminMarkMessageRead_createServerFn_handler = createServerRpc({
  id: "50c3f987dda75dc536ed58f6d0c7e2f238cf546b9a6aea849246d061a3dce4df",
  name: "adminMarkMessageRead",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminMarkMessageRead.__executeServer(opts));
const adminMarkMessageRead = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator((data) => data).handler(adminMarkMessageRead_createServerFn_handler, async ({
  context,
  data
}) => {
  const {
    data: isAdmin
  } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin"
  });
  if (!isAdmin) throw new Error("Forbidden");
  const {
    error
  } = await context.supabase.from("messages").update({
    is_read: data.isRead,
    status: data.isRead ? "read" : "new"
  }).eq("id", data.id);
  if (error) {
    console.error("adminMarkMessageRead supabase error:", error);
    throw error;
  }
  return {
    ok: true
  };
});
const adminSetMessageStatus_createServerFn_handler = createServerRpc({
  id: "112ed03c035eed5a23b6440a3e2be2cd3a8e4340206a2b04526ca2ce135527ae",
  name: "adminSetMessageStatus",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminSetMessageStatus.__executeServer(opts));
const adminSetMessageStatus = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator((data) => data).handler(adminSetMessageStatus_createServerFn_handler, async ({
  context,
  data
}) => {
  const {
    data: isAdmin
  } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin"
  });
  if (!isAdmin) throw new Error("Forbidden");
  const {
    error
  } = await context.supabase.from("messages").update({
    status: data.status,
    is_read: data.status !== "new"
  }).eq("id", data.id);
  if (error) {
    console.error("adminSetMessageStatus supabase error:", error);
    throw error;
  }
  return {
    ok: true
  };
});
const adminDeleteMessage_createServerFn_handler = createServerRpc({
  id: "8eec2cf3796c533b3105ae32ffff41f9d081738ea9252d35057f78d72160727a",
  name: "adminDeleteMessage",
  filename: "src/lib/admin.functions.ts"
}, (opts) => adminDeleteMessage.__executeServer(opts));
const adminDeleteMessage = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator((data) => data).handler(adminDeleteMessage_createServerFn_handler, async ({
  context,
  data
}) => {
  const {
    data: isAdmin
  } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin"
  });
  if (!isAdmin) throw new Error("Forbidden");
  const {
    error
  } = await context.supabase.from("messages").delete().eq("id", data.id);
  if (error) {
    console.error("adminDeleteMessage supabase error:", error);
    throw error;
  }
  return {
    ok: true
  };
});
export {
  adminDeleteMessage_createServerFn_handler,
  adminListMessages_createServerFn_handler,
  adminListProjects_createServerFn_handler,
  adminMarkMessageRead_createServerFn_handler,
  adminSetMessageStatus_createServerFn_handler,
  bootstrapAdmin_createServerFn_handler,
  isCurrentUserAdmin_createServerFn_handler
};
