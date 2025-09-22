// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        // Enable Jest-like globals (describe, it, expect)
        globals: true,
        // Set the test environment, e.g., 'jsdom' for browser environments
        environment: 'node',
        // Optional: Configure coverage reporting
        coverage: {
            provider: 'v8', // or 'istanbul'
            reporter: ['text', 'json', 'html'],
        },
    },
});