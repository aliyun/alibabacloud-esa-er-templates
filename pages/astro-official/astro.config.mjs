// @ts-check
import { defineConfig } from 'astro/config';
import esa from '@alicloud-esa/astro';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: esa(),
});
