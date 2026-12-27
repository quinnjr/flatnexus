import { defineEnvVars } from '@sveltejs/kit/env';

// Both are optional: the modules that read them fall back to the local development addresses.
const optional = (value: string | undefined): string | undefined => value;

export const variables = defineEnvVars({
  PUBLIC_API_URL: {
    public: true,
    static: true,
    schema: optional,
    description: 'Base URL of the FlatNexus backend'
  },
  PUBLIC_SITE_URL: {
    public: true,
    static: true,
    schema: optional,
    description: 'Public origin of this frontend'
  }
});
