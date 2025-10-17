declare global {
  interface Window {
    VANTA: {
      CLOUDS2: (options: any) => {
        resize: () => void;
        destroy: () => void;
      };
    };
  }
}

export {};
