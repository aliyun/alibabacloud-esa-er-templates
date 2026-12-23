import vikeReact from 'vike-react/config';
import type { Config } from 'vike/types';

export default {
  extends: [vikeReact],
  title: 'ESA Vike Hybrid Rendering Template',
  stream: false,
  prerender: {
    partial: true,
    enable: false,
  },
} satisfies Config;
