import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
  console.log(`
====================================
🚀 Cadence Backend Started
====================================

Server : http://localhost:${env.PORT}

Environment : ${env.NODE_ENV}

====================================
`);
});