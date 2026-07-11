// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: 'https://05bfa3126a1a9353b8c16204379d9465@o4511451641937920.ingest.de.sentry.io/4511451725496400',
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});
