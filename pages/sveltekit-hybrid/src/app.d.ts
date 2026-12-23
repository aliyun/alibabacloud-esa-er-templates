declare global {
  namespace App {
    interface Platform {
      req?: import('node:http').IncomingMessage;
      esa?: {
        context?: {
          siteId?: string | number;
          hostname?: string;
          protocol?: string;
          clientAddress?: string;
          traceId?: string;
        };
        waitUntil?: (promise: Promise<unknown>) => void;
      };
    }
  }
}

export {};
